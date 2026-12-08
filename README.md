# Lofi Girl — app fictive

Application mobile **fictive** inspirée de l’univers Lofi Girl, faite en HTML / CSS / JavaScript pur
(aucune installation, aucun framework). Projet pédagogique, non affilié à Lofi Girl.
Les images et la musique viennent des serveurs publics de Lofi Girl : **une connexion Internet est nécessaire**.

## Structure

```
lofi-app/
├── index.html            ← TOUS les écrans, en HTML (une <section> par écran)
├── css/style.css         ← tout le design + la navigation entre écrans (:target)
├── js/app.js             ← un peu de JS : lives & radio, Pomodoro, chat, générateur…
├── manifest.webmanifest  ← permet d'« installer » l'app sur l'écran d'accueil
├── sw.js                 ← service worker (ouverture rapide, mode app)
├── assets/icons/         ← icônes de l'app
├── captures/             ← captures d'écran au format téléphone
└── _ancienne-version/    ← la version précédente (tout en JS), gardée au cas où
```

Écrans (onglets) : `#accueil` · `#bureau` (Bureau Lofi) · `#boutique` · `#plus` · `#profil` (tout à droite).
Chaque fichier est commenté pour expliquer comment il fonctionne.

## Ce qui fonctionne vraiment

- **Navigation** entre les écrans sans JavaScript (liens `#` + CSS `:target`).
- **Accueil** : les **6 radios préférées** (les plus écoutées, créées par le JS depuis la liste des lives :
  un appui lance la radio et ouvre le Bureau Lofi), puis les **objectifs du jour** (au-dessus de « Nos lives ») uniquement
  (réviser 50 min, 2 Pomodoro, garder sa série, écouter 30 min) avec leur barre et un compteur « 1 / 4 ✓ » ;
  le lien « Toutes mes stats… » mène au Profil avec les **objectifs hebdo déjà déroulés**. Ils se mettent à jour **en direct** : chaque minute de
  Pomodoro ou d'écoute, chaque Pomodoro terminé, et à chaque retour sur l'Accueil / le Profil.
  On peut **ajouter ses propres objectifs** (6 max) : ils reviennent chaque jour, on les coche en
  touchant leur rond, la croix les supprime.
- **Bureau Lofi** : les **22 lives** de la chaîne. Le décor du live (la vraie vidéo YouTube) est en fond,
  au format téléphone (taille fixe, calculée sur la largeur de l'écran), et se prolonge (même image,
  floutée) jusqu'en bas de « Choisir un live ». Ouvrir la liste ne zoome plus le décor. Posés dessus :
  - le **chat** (démo), transparent, en haut à droite : on y écrit avec le pseudo de son compte
    (onglet Profil) ; sans compte, un bouton « Se connecter » remplace le champ ;
    les membres simulés piochent dans une soixantaine de phrases sans se répéter ;
    un **glissé vers la droite** cache le chat ; la languette 💬 au bord le fait revenir (choix retenu) ;
  - les **compteurs** sur le live / en Pomodoro : chaque live a son public, d'après les chiffres relevés
    sur YouTube (≈ 11 000 pour lofi hip hop, ≈ 1 500 pour synthwave, ≈ 30 pour chill guitar…) ;
  - le lecteur **En cours de lecture**, qui regroupe tout : la radio (MP3 avec le titre en cours,
    ou le son de la vidéo pour les 4 lives sans radio), le **Pomodoro** en version fine
    (25/5 ou 50/10 min, 8 sessions) et le menu déroulant **Choisir un live**. Choisir un live change
    le décor, son cadrage et la musique, puis le menu se referme. Le dernier live est mémorisé ;
    lien direct possible : `index.html?live=synthwave#bureau`.
  - Pendant le Pomodoro, une lumière s'allume dans le décor : une fenêtre des immeubles (lofi hip hop,
    synthwave, christmas, halloween), l'applique murale de relaxing jazz ou le lampadaire de dark ambient.
    Chaque lumière est placée au centre d'une VRAIE fenêtre (ou lampe), repérée sur des captures
    zoomées, et a la taille des fenêtres de son décor. On ne garde que des fenêtres de la zone qui
    n'est jamais recouverte (à gauche du chat, sous le titre, au-dessus des compteurs) ; le JS vérifie
    en plus qu'elle est libre avant de l'allumer.
  - En dessous : le **mode concentration** (téléphone retourné).
- **Boutique** (même thème sombre que le reste) : 29 vrais produits de la boutique Lofi Girl (leurs
  images), filtres (Vinyles, Vêtements, Peluches, Accessoires) et favoris en CSS pur. Le bouton 🛒 (ou la
  barre du total) ouvre la **modale du panier** : un panneau qui glisse du bas, avec chaque article,
  sa quantité (− / +, la corbeille le retire), le total et « Commander » (démo). Le panier n'apparaît
  que sur cet écran. Le bouton ♥ ouvre la **modale « Mes favoris »** (cœurs cochés, retenus sur le
  téléphone) : « Ajouter » met le produit au panier, le ♥ le retire des favoris.
- **Mon profil** (démo) : créer un compte (pseudo, e-mail, mot de passe) ou se connecter « avec Google /
  Facebook » (simulé : rien n'est envoyé, le mot de passe n'est jamais enregistré). Le compte reste
  dans le téléphone jusqu'au bouton **Se déconnecter**. Connecté, on voit sa carte de profil, ses stats de
  **révision** (aujourd'hui, semaine, total, sessions, série) et de **visionnage** (temps d'écoute des
  lives, lives écoutés). **Mes stations** détaille, par live, le temps d'écoute et les Pomodoro
  terminés dessus (ex. « 9 h 58 d'écoute · 14 Pomodoro »), avec une barre ; la somme des Pomodoro
  par station est égale au total « Pomodoro » de Révision.
  Le pseudo et le personnage se changent **uniquement** via le bouton **Modifier mon profil**, qui ouvre
  une modale à l'ambiance « chambre la nuit » (ciel étoilé, lumière de lampe, étiquette crème façon
  cassette ; aperçu en direct ; « Annuler » ne change rien). Après « Enregistrer », un overlay
  **« Profil modifié »** confirme pendant 2 secondes.
  Sous la carte de profil, les blocs (Objectifs hebdo, Révision, Visionnage, Mes stations)
  sont des **menus déroulants** `<details>` avec un « + », comme dans Plus, pour gagner de la place.
  En complément, le Profil a des **objectifs hebdo** (5 h de révision, 12 Pomodoro, 5 jours sur 7,
  découvrir 10 stations), recalculés sur les 7 derniers jours à partir des mêmes stats.
  Sur le **graphique en barres** (Profil), toucher une barre affiche une bulle avec les
  **sessions Pomodoro** du jour et le temps de révision ; la somme des jours = le total Pomodoro.
  La bulle du profil est la **tête d'un personnage des lives** (11 au choix : Lofi Girl, le gamer
  synthwave, la pianiste…). En « Auto », c'est le personnage du live le plus écouté. Aucune image n'est
  copiée : le CSS zoome sur la miniature YouTube du live (background-size / background-position).
  Connecté, l'onglet **Profil** de la barre du bas affiche cette tête en mini-bulle à la place de 👤.
  **Données de démonstration** : au 1er lancement, 4 semaines d'historique crédible (révision, série
  de 6 jours, écoute sur 8 lives) sont ajoutées une seule fois, pour voir tout de suite les stats ;
  les vraies minutes s'ajoutent par-dessus.
- **Plus** : d'abord **Mon carnet** (menu déroulant) : une page de cahier ligné pour noter ses choses
  à faire (cocher, supprimer, « Effacer les tâches faites »), gardée sur le téléphone. Puis le bloc **Créer** avec 2 liens : le **Générateur** officiel de lofigirl.com (leurs
  dessins sont protégés et leur site refuse de s'afficher dans une autre page) et le **Studio Lofi**.
  Puis **Droits d'auteur** (musique / Content ID, dessins, à propos) et **Parlons-en !**
  (formulaire de contact) sont des menus déroulants `<details>` : on ne voit que le titre, un toucher
  déroule la suite, sans JS. En dessous, les **réseaux** (le logo remplit la pastille pendant l'appui).
- **Formulaire de contact** vérifié par le navigateur (`required`, `type="email"`).

## Lancer l’app dans VS Code

1. Ouvrez le dossier `lofi-app` dans VS Code (*Fichier → Ouvrir le dossier*).
2. Installez l’extension **Live Server** (de Ritwick Dey).
3. Faites un clic droit sur `index.html` → **Open with Live Server**.
4. Dans Chrome, appuyez sur `F12` puis sur l’icône téléphone (`Ctrl+Maj+M`) pour voir l’app au format mobile.

> Ouvrir `index.html` en double-cliquant marche aussi, mais sans le mode « app installable ».

## L’utiliser sur votre téléphone

**Option A : même Wi-Fi (rapide, pour tester)**
1. Lancez Live Server comme ci-dessus.
2. Sur le PC, trouvez son adresse IP : dans un terminal, tapez `ipconfig` et regardez la ligne « Adresse IPv4 » (ex. `192.168.1.24`).
3. Sur le téléphone, connecté au **même Wi-Fi**, ouvrez `http://192.168.1.24:5500`.
   Si la page ne s’ouvre pas, autorisez VS Code dans le pare-feu Windows.

**Option B : en ligne et installable comme une vraie app (recommandé pour une présentation)**
1. Allez sur https://app.netlify.com/drop et glissez-déposez le dossier `lofi-app` (ou utilisez GitHub Pages).
2. Ouvrez le lien obtenu (en `https://…`) sur le téléphone.
3. Installez l’app sur l’écran d’accueil :
   - **iPhone (Safari)** : bouton Partager → *Sur l’écran d’accueil*.
   - **Android (Chrome)** : menu ⋮ → *Installer l’application* / *Ajouter à l’écran d’accueil*.

L’app s’ouvre alors en plein écran, avec sa propre icône, comme une application native.

## Bon à savoir

- Sur iPhone, le son ne démarre qu’après un appui sur ▶ (règle d’iOS).
- Pour remettre l’app à zéro (panier, connexion, notes) : dans le navigateur, effacez les données du site.
- Après avoir modifié le code, si le téléphone affiche encore l’ancienne version, fermez l’app et rouvrez-la.
