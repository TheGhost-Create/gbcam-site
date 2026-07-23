# GBCAM SARL — Site vitrine

Site vitrine premium en HTML5 / CSS3 / JavaScript vanilla pour **GBCAM SARL (Group Bakéta Cameroun)**.

## Structure du projet

```
/gbcam-site
  index.html              → Accueil
  a-propos.html           → À propos (historique, mission, vision, valeurs, engagements)
  activites.html          → Nos activités (11 activités + produits + vidéos)
  infrastructures.html    → Infrastructures (plantations, entrepôts, flotte, équipements)
  galerie.html            → Galerie filtrable (photos + vidéos) avec lightbox
  contact.html            → Formulaire de contact + coordonnées
  robots.txt / sitemap.xml
  /assets
    /css      → variables.css (tokens), style.css (mise en page), animations.css
    /js       → main.js, scroll-animations.js, gallery.js, form-validation.js
    /images   → emplacements PHOTO_XX_NOM (voir ci-dessous)
    /videos   → emplacements VIDEO_XX_NOM (voir ci-dessous)
  /favicon    → favicon.ico + déclinaisons (générées à partir du logo fourni)
```

## Lancer le site en local

Aucune installation n'est nécessaire. Deux options :

1. **Ouverture directe** : double-cliquer sur `index.html` (fonctionne, mais certains navigateurs restreignent le chargement de fichiers locaux — préférer l'option 2 si des éléments ne s'affichent pas).
2. **Serveur local simple** (recommandé) :
   ```bash
   cd gbcam-site
   python3 -m http.server 8000
   ```
   Puis ouvrir `http://localhost:8000` dans le navigateur.

## Où en est le contenu média

Tous les emplacements photos (`PHOTO_01` à `PHOTO_19`) sont désormais remplis avec de vrais fichiers :
- **Logo officiel** → `assets/images/PHOTO_19_LOGO_OFFICIEL.jpg`
- **Photo du Directeur Général** → `assets/images/PHOTO_18_DIRECTEUR_GENERAL.jpg`
- **PHOTO_01 à PHOTO_17** → photos fournies par GBCAM SARL, intégrées dans l'ordre indiqué en section 9.2 du cahier des charges.
- **Vidéo de démonstration du conditionnement** → `assets/videos/VIDEO_08_CONDITIONNEMENT.mp4` (fermeture mécanisée des sacs de cacao, intégrée dans la page Activités).

Il ne reste que les **7 emplacements vidéo d'origine** (`VIDEO_01` à `VIDEO_07`) en placeholders visuels — aucune vidéo réelle n'a encore été fournie pour ces usages (plantation en fond de hero, récolte, séchage, tri, logistique, transport, export).

### ⚠️ Points de vigilance sur les photos intégrées

- **PHOTO_03_CABOSSES / PHOTO_04_SECHAGE_BACHES / PHOTO_05_SECHAGE_FOUR / PHOTO_10_CAFE_ROBUSTA** : certaines de ces images portent un identifiant de banque d'images visible en incrustation (coin de l'image) ou une zone floutée, signe qu'il pourrait s'agir de visuels de prévisualisation (non achetés) plutôt que de versions sous licence complète. À vérifier avant mise en ligne définitive pour s'assurer des droits d'usage commercial.
- **PHOTO_13_CAMION_GBCAM** : la photo montre un camion réel portant la livrée d'une autre entreprise de transport (marque « Comelli » visible sur la calandre). Comme il ne s'agit pas d'un véhicule GBCAM SARL, il est recommandé de la remplacer par une photo de votre propre flotte dès que possible, pour éviter toute confusion avec une marque tierce.

Aucune autre modification du code n'est nécessaire pour remplacer un fichier : il suffit de renommer le nouveau fichier exactement comme l'existant et de le déposer au même endroit dans `/assets/images/` ou `/assets/videos/`.

## Workflow de remplacement d'un média

Pour intégrer une photo ou une vidéo réelle : renommez votre fichier **exactement** selon le nom de l'emplacement indiqué dans le tableau ci-dessous, et placez-le dans le dossier correspondant, en remplaçant le fichier existant.

- Photos → `/assets/images/NOM_EXACT.jpg` (ou `.png` / `.webp`)
- Vidéos → `/assets/videos/NOM_EXACT.mp4`

Aucune autre modification du code n'est nécessaire — les pages référencent déjà ces noms de fichiers.

### Emplacements photos

| Nom exact | Usage |
|---|---|
| PHOTO_01_PLANTATION_CACAO | Hero accueil, Activités, Infrastructures |
| PHOTO_02_RECOLTE_CACAO | Présentation accueil, Activités |
| PHOTO_03_CABOSSES | Activités |
| PHOTO_04_SECHAGE_BACHES | Activités |
| PHOTO_05_SECHAGE_FOUR | Activités, Infrastructures |
| PHOTO_06_TRI_MANUEL | Activités |
| PHOTO_07_TRI_MECANIQUE | Activités, Infrastructures |
| PHOTO_08_SACS_CACAO | Activités, Produits |
| PHOTO_09_CAFE_ARABICA | Produits |
| PHOTO_10_CAFE_ROBUSTA | Produits |
| PHOTO_11_CAFE_VERT | Produits |
| PHOTO_12_ENTREPOT | Activités, Infrastructures |
| PHOTO_13_CAMION_GBCAM | Activités, Infrastructures |
| PHOTO_14_CHARGEMENT | Activités |
| PHOTO_15_EXPORT | Hero accueil, Activités |
| PHOTO_16_EQUIPE | À propos, Galerie |
| PHOTO_17_BUREAUX | Accueil, Contact |
| PHOTO_18_DIRECTEUR_GENERAL | Mot du Directeur Général |
| PHOTO_19_LOGO_OFFICIEL | Header, footer, favicon *(déjà intégré)* |

### Emplacements vidéos

| Nom exact | Usage |
|---|---|
| VIDEO_01_PLANTATION | Hero accueil, Infrastructures |
| VIDEO_02_RECOLTE | Activités |
| VIDEO_03_SECHAGE | Activités |
| VIDEO_04_TRI | Activités |
| VIDEO_05_LOGISTIQUE | Infrastructures |
| VIDEO_06_TRANSPORT | Infrastructures |
| VIDEO_07_EXPORT | Galerie (onglet Vidéos) |

Une image de remplacement (poster) au même nom + `_POSTER.svg`/`.jpg` peut aussi être fournie pour chaque vidéo (affichée avant lecture).

## Branchement du formulaire de contact

Le formulaire (page `contact.html`) fonctionne aujourd'hui en **simulation** : la validation JS est active, mais aucune donnée n'est transmise à un serveur. Les instructions de branchement (service tiers type Formspree, ou lien `mailto:`) sont documentées en tête du fichier `assets/js/form-validation.js`.

## Textes à compléter

Certains contenus sont volontairement marqués comme provisoires ou à définir (repérables par `[À DÉFINIR]` / `[...A_COMPLETER]` dans les pages et par un badge doré à l'écran) :
- Chiffres clés de l'accueil (année de création, zones d'export, pays partenaires, 4ᵉ chiffre)
- Historique détaillé, mission, vision (page À propos)
- Texte du Directeur Général (un texte provisoire crédible a déjà été rédigé)
- Nom des partenaires logistiques (page Infrastructures), si GBCAM SARL souhaite les citer

## Compatibilité et performance

- Responsive testé aux paliers 375px / 768px / 1024px / 1440px / 1920px.
- Respecte `prefers-reduced-motion`.
- Images en `loading="lazy"` hors zone visible immédiate.
- Structure sémantique HTML5, un seul `<h1>` par page, attributs `alt` descriptifs.
