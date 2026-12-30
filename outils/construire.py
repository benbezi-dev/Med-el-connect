"""source/ -> index.html

C'est la commande à lancer après chaque édition du source :
    python3 outils/construire.py && node outils/verifier.mjs

source/app.html      gabarit de la page et ossature du composant
source/vues/*.js     morceaux du composant, un par sujet (//@inclure)
source/logique/*.js  règles de calcul pures, typées et testées (//@logique)
source/donnees/*.json données MED-EL et leurs sources (//@donnees, //@arbre)
source/images/       visuels, embarqués comme les polices (//@images)

L'application reste un fichier unique, utilisable hors ligne.
"""

import hashlib
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import bundle
import convertir_arbre

SRC = bundle.RACINE / "source"
IMAGES = SRC / "images"
TYPES = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png",
         ".webp": "image/webp", ".svg": "image/svg+xml"}

def identifiant(nom):
    """Identifiant stable dérivé du nom, au format des autres ressources."""
    h = hashlib.sha256(("medel-image:" + nom).encode()).hexdigest()
    return f"{h[:8]}-{h[8:12]}-{h[12:16]}-{h[16:20]}-{h[20:32]}"


def recenser_images():
    if not IMAGES.is_dir():
        return {}
    trouvees = {}
    for f in sorted(IMAGES.iterdir()):
        mime = TYPES.get(f.suffix.lower())
        if f.is_file() and mime:
            trouvees[f.stem] = (f, mime, identifiant(f.name))
    return trouvees


def donnees():
    """Valeurs des fichiers de données. Notes et registre des sources restent dans le dépôt."""
    hors = {"arbre-diagnostic", "sources", "sources-diagnostic"}
    return {f.stem: json.loads(f.read_text(encoding="utf-8"))["valeurs"]
            for f in sorted((SRC / "donnees").glob("*.json")) if f.stem not in hors}


def logique():
    corps, noms = [], []
    for f in sorted((SRC / "logique").glob("*.js")):
        code = f.read_text(encoding="utf-8")
        noms += re.findall(r"^export (?:function|const) (\w+)", code, re.M)
        corps.append(re.sub(r"^export ", "", code, flags=re.M))
    return ("const Logique = (()=>{\n" + "\n".join(corps)
            + "\nreturn {" + ", ".join(noms) + "};\n})();\n")


def assembler(images):
    app = bundle.SOURCE.read_text(encoding="utf-8")
    app = re.sub(r"^ *//@inclure (\S+)\n",
                 lambda m: (SRC / m.group(1)).read_text(encoding="utf-8"), app, flags=re.M)
    table = {cle: uid for cle, (_, _, uid) in images.items()}
    blocs = {
        "donnees": "const DONNEES = " + json.dumps(donnees(), ensure_ascii=False) + ";\n",
        "logique": logique(),
        "images": "  IMAGES = " + json.dumps(table) + ";\n",
        "arbre": convertir_arbre.convertir(),
    }
    for nom, bloc in blocs.items():
        app, n = re.subn(r"^ *//@" + nom + r"\n", lambda m: bloc, app, flags=re.M)
        if n != 1:
            raise SystemExit(f"//@{nom} attendu une fois, trouvé {n}")
    if re.search(r"^ *//@", app, re.M):
        raise SystemExit("marqueur //@ inconnu dans source/")
    return app


def main():
    images = recenser_images()
    template = assembler(images)
    if "--verifier" in sys.argv:
        if bundle.lire_template(bundle.lire_index()) != template:
            raise SystemExit("index.html ne correspond plus à source/ : relancer outils/construire.py")
        return
    index = json.loads(bundle.MANIFESTE.read_text(encoding="utf-8"))

    manifeste = {}
    for uid, infos in index.items():
        brut = (bundle.RESSOURCES / infos["fichier"]).read_bytes()
        manifeste[uid] = bundle.encoder(brut, infos["mime"])
    for cle, (chemin, mime, uid) in images.items():
        manifeste[uid] = bundle.encoder(chemin.read_bytes(), mime)

    bundle.ecrire_index(bundle.lire_index(), manifeste=manifeste, template=template)

    taille = bundle.INDEX.stat().st_size
    print(f"index.html : {taille // 1024} Ko, {len(manifeste)} ressources "
          f"dont {len(images)} images")


if __name__ == "__main__":
    sys.exit(main())
