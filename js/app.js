/* ==========================================================================
   LOFI GIRL — APP FICTIVE : UN PEU DE JAVASCRIPT
   ==========================================================================
   Le HTML contient déjà tous les écrans, et le CSS gère la navigation.
   Ce fichier ajoute seulement ce que HTML et CSS ne savent pas faire :

     1. Petits outils
     2. Les lives et la radio (décor vidéo, lumières, son)
     3. Le minuteur Pomodoro
     4. Le panier de la boutique
     5. Le formulaire de contact
     6. Ma progression (heures, série de jours, graphique — écran Profil)
     7. Les compteurs (sur le live / en Pomodoro)
     8. Le mode concentration (téléphone retourné)
     9. Le chat de la communauté
    10. Le mode "application installable" (service worker)
    11. Mon profil (compte, écoute, personnages, modale)
    12. Les objectifs (du jour sur l'Accueil, de la semaine dans le Profil)
    13. Mon carnet (les choses à faire, onglet Plus)

   PRINCIPE GÉNÉRAL : le JS trouve les éléments grâce à des attributs
   data-quelquechose dans le HTML (ex : data-station="jazz-lofi").
   C'est plus clair qu'utiliser des classes, qui servent au design.
   ========================================================================== */


/* ==========================================================================
   1. PETITS OUTILS
   ========================================================================== */

// $$('sélecteur') renvoie TOUS les éléments qui correspondent, sous forme de tableau.
const $$ = (selecteur) => [...document.querySelectorAll(selecteur)];

// Affiche un petit message en haut de l'écran pendant 2,5 secondes.
let minuteurToast;
function toast(message) {
  const bulle = document.querySelector('[data-toast]');
  bulle.textContent = message;
  bulle.classList.add('visible');                 // le CSS fait glisser la bulle
  clearTimeout(minuteurToast);                     // annule un éventuel toast précédent
  minuteurToast = setTimeout(() => bulle.classList.remove('visible'), 2500);
}

// Sur iPhone, le style CSS :active (pastille "appuyée", ex. les réseaux sociaux)
// ne s'affiche que si la page écoute les appuis : cet écouteur vide suffit.
document.addEventListener('touchstart', () => {}, { passive: true });

// Écrit du texte dans tous les éléments qui ont un certain attribut.
// Ex : ecrire('data-np-titre', 'Ma chanson') met à jour le lecteur ET le mini-lecteur.
function ecrire(attribut, texte) {
  $$(`[${attribut}]`).forEach((el) => (el.textContent = texte));
}


/* ==========================================================================
   2. LES LIVES ET LA RADIO
   --------------------------------------------------------------------------
   Chaque live de Lofi Girl = une vidéo YouTube (le décor animé)
                            + une radio MP3 sur radio.lofigirl.com (le son).
   Le tableau LIVES ci-dessous décrit TOUS les lives. Pour chacun :
     id       : le nom de la radio sur radio.lofigirl.com (sert aussi d'identifiant)
     nom      : le nom affiché
     video    : l'identifiant de la vidéo YouTube (ce qui suit "v=" dans l'adresse)
     radio    : true  → le son vient de la radio MP3
                false → ce live n'a pas de radio : on active le son de la vidéo
     cadre    : de combien on décale la vidéo vers la gauche (en %), pour que
                le personnage et la fenêtre restent bien visibles sur un téléphone
     spectateurs : le public habituel de ce live sur YouTube (voir partie 7)
     fenetre  : la taille [largeur, hauteur] (en % de l'image) des fenêtres de ce décor :
                la lumière fait exactement la taille d'une fenêtre.
     lumieres : les lumières [x, y] = le CENTRE d'une fenêtre (en % de l'image), qui
                peuvent s'allumer pendant le Pomodoro. Un 3e élément optionnel donne le type :
                  (rien)         → une fenêtre d'immeuble (petit rectangle doré)
                  'lampe'        → une lampe du décor (grand halo chaud)
                  'lampe-froide' → un lampadaire (halo bleuté, plus fort)
                Décors avec des immeubles : lofi hip hop, synthwave, christmas,
                halloween. Avec des lampes : relaxing jazz, dark ambient.
                Pour les autres lives : [] = aucune lumière.
                On ne choisit QUE des fenêtres qui ne peuvent jamais être cachées :
                dans la zone libre du décor (à gauche du chat, sous le titre,
                au-dessus des compteurs), loin des personnages.
   Pour ajouter un live, il suffit d'ajouter une ligne : le JS construit tout le reste.
   ========================================================================== */

const LIVES = [
  { id: 'lofi', nom: 'lofi hip hop radio 📚', sous: 'beats to relax/study to', video: 'rFZHOHl-L8A', radio: true, cadre: 51, spectateurs: 11000,
    fenetre: [0.6, 1.4], lumieres: [[33.12, 37.49], [36.19, 40.34], [40.2, 38.01], [38.98, 43.3], [41.42, 40.46], [37.38, 30.66]] },
  { id: 'synthwave', nom: 'synthwave radio 🌌', sous: 'beats to chill/game to', video: '4xDzrJKXOOY', radio: true, cadre: 57, spectateurs: 1500,
    fenetre: [0.55, 1.3], lumieres: [[52.03, 50.83], [53.31, 50.83], [54.5, 50.83]] },
  { id: 'jazz-lofi', nom: 'jazz lofi radio 🎷', sous: 'beats to chill/study to', video: 'E2vONfzoyRI', radio: true, cadre: 33, spectateurs: 890,
    lumieres: [] },
  { id: 'lofi-sleep', nom: 'lofi sleep radio 💤', sous: 'beats to sleep/chill to', video: 'JD-kMIpDfnY', radio: true, cadre: 62, spectateurs: 2700,
    lumieres: [] },
  { id: 'synth-ambient', nom: 'synth ambient radio 🌃', sous: 'music to relax/sleep to', video: 'GSfT7H87zq4', radio: true, cadre: 52, spectateurs: 292,
    lumieres: [] },
  { id: 'sleep-ambient', nom: 'sleep ambient radio 🌙', sous: 'music to sleep to', video: 'xORCbIptqcc', radio: true, cadre: 45, spectateurs: 884,
    lumieres: [] },
  { id: 'peaceful-piano', nom: 'peaceful piano radio 🎹', sous: 'music to focus/study to', video: 'N0snMcR6aaA', radio: true, cadre: 42, spectateurs: 159,
    lumieres: [] },
  { id: 'chill-guitar', nom: 'chill guitar radio 🎸', sous: 'music to study/relax to', video: 'E_XmwjgRLz8', radio: true, cadre: 52, spectateurs: 30,
    lumieres: [] },
  { id: 'sad-lofi', nom: 'sad lofi radio ☔', sous: 'beats for rainy days', video: 'CwPCy1GLS38', radio: true, cadre: 62, spectateurs: 102,
    lumieres: [] },
  { id: 'bossa-lofi', nom: 'summer lofi radio 🌴', sous: 'bossa & sunny beats', video: '0muHFBSiybw', radio: true, cadre: 45, spectateurs: 101,
    lumieres: [] },
  { id: 'medieval', nom: 'medieval lofi radio 🏰', sous: 'beats to scribe manuscripts to', video: 'IxPANmjPaek', radio: true, cadre: 55, spectateurs: 219,
    lumieres: [] },
  { id: 'dark-ambient', nom: 'dark ambient radio 🌑', sous: 'music to escape/dream to', video: 'S_MOd40zlYU', radio: true, cadre: 66, spectateurs: 311,
    lumieres: [[54.94, 37.89, 'lampe-froide']] },
  { id: 'asian-lofi', nom: 'asian lofi radio ⛩️', sous: 'beats to travel/relax to', video: '1Tl2FtV06qo', radio: true, cadre: 47, spectateurs: 493,
    lumieres: [] },
  { id: 'relaxing-jazz', nom: 'relaxing jazz radio 🍷', sous: 'music to unwind to', video: 'A8jDx9TLMQc', radio: true, cadre: 62, spectateurs: 146,
    lumieres: [[47, 35, 'lampe']] },
  { id: 'classical-lofi', nom: 'classical music radio 🎻', sous: 'music to read/study to', video: 'jXAEIWcGXwE', radio: true, cadre: 68, spectateurs: 37,
    lumieres: [] },
  { id: 'lofi-house', nom: 'lofi house radio 🪩', sous: 'beats to dance/chill to', video: '3PFJ9SETS4M', radio: true, cadre: 48, spectateurs: 487,
    lumieres: [] },
  { id: 'christmas-lofi', nom: 'christmas lofi radio 🎄', sous: 'cozy beats for the holidays', video: '4t4AQ15yj1M', radio: true, cadre: 52, spectateurs: 5300,
    fenetre: [0.48, 1.05], lumieres: [[33.25, 37.44], [36.13, 35.44], [34.69, 40.17], [40.3, 37.44], [37.42, 30.77], [38.84, 28.77], [41.58, 40.46]] },
  { id: 'halloween-lofi', nom: 'halloween lofi radio 🎃', sous: 'spooky beats to chill to', video: '0sfDth4lMLc', radio: true, cadre: 55, spectateurs: 113,
    fenetre: [0.6, 1.3], lumieres: [[32.72, 37.32], [34.17, 37.32], [38.59, 40.46], [43.62, 37.78], [35.77, 40.17], [39.78, 43.59]] },
  // Ces 4 lives n'ont pas de radio : on écoute directement le son de la vidéo
  { id: 'sleep-live', nom: 'sleep lofi live 🌌', sous: 'beats to sleep to', video: 'VAlMDl00mYY', radio: false, cadre: 55, spectateurs: 1400,
    lumieres: [] },
  { id: 'study-with-me', nom: 'study with me 📖', sous: 'pomodoro & lofi', video: 'qGohtGC5Rtk', radio: false, cadre: 63, spectateurs: 289,
    lumieres: [] },
  { id: 'fireplace', nom: 'cozy fireplace 🔥', sous: 'crackling fire ambience', video: 'q_4KI-ChIIs', radio: false, cadre: 50, spectateurs: 53,
    lumieres: [] },
  { id: 'gentle-rain', nom: 'gentle rain 🌧️', sous: 'rain on the window', video: '-OekvEFm1lo', radio: false, cadre: 40, spectateurs: 226,
    lumieres: [] },
];

const RADIO = 'https://radio.lofigirl.com';
const audio = new Audio();
audio.volume = 0.7;

let live = LIVES[0];        // le live choisi (un objet du tableau LIVES)
let sonVideo = false;       // true quand le son vient de la vidéo (lives sans radio)

const scene = document.querySelector('.scene');
const bureauHaut = document.querySelector('.bureau-haut');      // le bloc posé sur le décor
const menuLives = document.querySelector('[data-choix-live]');   // le menu déroulant "Choisir un live"

// Applique le décor du live au CSS :
//   --cadre = le cadrage (lu par .scene ET par le décor flouté en dessous)
//   --fond  = la grande miniature du live, floutée sous la vidéo (CSS partie 7)
function appliquerDecor() {
  bureauHaut.style.setProperty('--cadre', live.cadre);
  bureauHaut.style.setProperty('--fond', `url("https://i.ytimg.com/vi/${live.video}/maxresdefault.jpg")`);
}
const iframe = scene.querySelector('iframe');

// Image miniature d'une vidéo YouTube (YouTube la fournit à une adresse fixe)
const miniature = (video) => `https://i.ytimg.com/vi/${video}/mqdefault.jpg`;

// Adresse du lecteur YouTube. enablejsapi=1 permet de lui envoyer des ordres
// (couper / remettre le son) avec postMessage, voir commanderVideo().
const adresseVideo = (video) =>
  `https://www.youtube-nocookie.com/embed/${video}?autoplay=1&mute=1&controls=0&playsinline=1&rel=0&disablekb=1&enablejsapi=1`;

// Envoie un ordre au lecteur YouTube qui est dans l'iframe.
// postMessage = la façon autorisée de parler à une page d'un autre site.
function commanderVideo(ordre, valeur) {
  iframe.contentWindow?.postMessage(
    JSON.stringify({ event: 'command', func: ordre, args: valeur === undefined ? [] : [valeur] }), '*');
}

// La musique joue-t-elle ? (radio OU son de la vidéo)
const enLecture = () => !audio.paused || sonVideo;

// ---- CONSTRUIRE LA LISTE DES LIVES -------------------------------------
// Une carte (miniature + nom) par live, créée à partir du tableau LIVES.
const listeLives = document.querySelector('[data-liste-lives]');
LIVES.forEach((l) => {
  const carte = document.createElement('button');
  carte.className = 'carte-station';
  carte.dataset.station = l.id;
  carte.innerHTML = `<img src="${miniature(l.video)}" alt="" loading="lazy"><strong></strong><small></small>`;
  carte.querySelector('strong').textContent = l.nom;
  carte.querySelector('small').textContent = l.radio ? l.sous : 'son du live';
  listeLives.append(carte);
});

// ---- LES 6 RADIOS PRÉFÉRÉES (Accueil) ------------------------------------
// On trie les lives qui ont une radio par public (du plus écouté au moins écouté)
// et on garde les 6 premiers. slice() fait une copie : LIVES garde son ordre.
const favorites = LIVES.filter((l) => l.radio)
  .slice()
  .sort((a, b) => b.spectateurs - a.spectateurs)
  .slice(0, 6);

favorites.forEach((l) => {
  const carte = document.createElement('button');
  carte.className = 'carte-favorite';
  carte.dataset.station = l.id;                 // lance la radio (même code que les autres cartes)…
  carte.dataset.versBureau = '';                // …puis ouvre le Bureau Lofi
  carte.innerHTML = `<span class="favorite-image"><img src="${miniature(l.video)}" alt="" loading="lazy"><span class="favorite-play" aria-hidden="true">▶</span></span><strong></strong><small></small>`;
  // le personnage du live au centre de la vignette carrée (même réglage que le décor)
  carte.querySelector('img').style.objectPosition = `${l.cadre}% 50%`;
  carte.querySelector('strong').textContent = l.nom;
  carte.querySelector('small').textContent = `${l.spectateurs.toLocaleString('fr-FR')} à l'écoute`;
  document.querySelector('[data-favorites]').append(carte);
});

// ---- LES LUMIÈRES DU DÉCOR ---------------------------------------------
// On enlève les anciennes lumières et on crée celles du nouveau décor.
// Chacune reçoit sa position dans les variables CSS --x et --y.
let fenetres = [];
function placerLumieres() {
  fenetres.forEach((f) => f.remove());
  fenetres = live.lumieres.map(([x, y, type]) => {
    const lumiere = document.createElement('span');
    lumiere.className = 'fenetre-allumee' + (type ? ' ' + type : '');   // ex. "fenetre-allumee lampe"
    lumiere.style.setProperty('--x', x + '%');
    lumiere.style.setProperty('--y', y + '%');
    if (live.fenetre) {                                  // taille des fenêtres de ce décor
      lumiere.style.setProperty('--l', live.fenetre[0] + '%');
      lumiere.style.setProperty('--h', live.fenetre[1] + '%');
    }
    scene.append(lumiere);
    return lumiere;
  });
}

// ---- CHANGER DE LIVE ---------------------------------------------------
// Change le décor (vidéo + cadrage + lumières) PUIS lance la musique.
function choisirLive(id) {
  const nouveau = LIVES.find((l) => l.id === id) || LIVES[0];

  // Même live qui joue déjà → simple pause
  if (nouveau === live && enLecture()) { pauseMusique(); return; }

  if (nouveau !== live) {
    pauseMusique();
    live = nouveau;
    iframe.src = adresseVideo(live.video);              // la nouvelle vidéo se charge
    iframe.title = `${live.nom} — live officiel Lofi Girl`;
    appliquerDecor();                                    // nouveau cadrage + décor flouté (voir CSS partie 7)
    placerLumieres();
    if (pomo.intervalle) allumerAuHasard();              // Pomodoro en cours → une lumière du nouveau décor s'allume
    localStorage.setItem('lofi-live', live.id);          // on retient le live pour la prochaine ouverture
    nouveauPublic();                                     // les compteurs prennent le public de ce live (partie 7)
    ecrire('data-np-titre', live.nom);
    ecrire('data-np-artiste', live.radio ? 'Connexion…' : 'Son du live YouTube');
    $$('[data-np-image]').forEach((img) => (img.src = miniature(live.video)));
    ecrire('data-live-nom', live.nom);
  }
  jouerMusique();
  marquerLiveActif();
  // Le live est choisi : on referme le menu, il s'affiche dans "En cours de lecture"
  if (menuLives.open) setTimeout(() => { menuLives.open = false; }, 350);
}

// Lance le son du live choisi
function jouerMusique() {
  document.body.classList.add('radio-lancee');          // le CSS affiche le mini-lecteur
  if (live.radio) {
    const flux = `${RADIO}/listen/${live.id}/radio.mp3`;
    if (audio.src !== flux) audio.src = flux;
    document.body.classList.add('chargement');          // le CSS affiche "…" sur le bouton
    // play() renvoie une "promesse" : .catch() s'exécute si ça échoue (pas d'Internet…)
    audio.play().catch((erreur) => {
      // AbortError = on a changé de live avant la fin du chargement : ce n'est pas une panne
      if (erreur.name === 'AbortError') return;
      document.body.classList.remove('chargement');
      toast('Impossible de lancer la radio 😕');
    });
    chercherTitre();
  } else {
    // Pas de radio : on remet le son de la vidéo YouTube
    sonVideo = true;
    commanderVideo('unMute');
    commanderVideo('setVolume', Math.round(audio.volume * 100));
    commanderVideo('playVideo');
    document.body.classList.add('en-lecture');
  }
}

// Met la musique en pause (radio ET son de la vidéo)
function pauseMusique() {
  audio.pause();
  if (sonVideo) {
    sonVideo = false;
    commanderVideo('mute');
    document.body.classList.remove('en-lecture');
  }
}

// Quand une nouvelle vidéo a fini de charger, on lui redonne le son si besoin
// (l'ordre "unMute" envoyé avant la fin du chargement serait perdu).
iframe.addEventListener('load', () => {
  if (sonVideo) setTimeout(() => {
    commanderVideo('unMute');
    commanderVideo('setVolume', Math.round(audio.volume * 100));
  }, 800);
});

// Met la classe "active" sur la carte du live en cours (le CSS l'entoure)
function marquerLiveActif(defiler = true) {
  $$('.carte-station').forEach((carte) => {
    const active = carte.dataset.station === live.id;
    carte.classList.toggle('active', active);
    // Fait défiler la LISTE (et seulement elle) pour centrer la carte choisie.
    // offsetLeft = distance entre la carte et le bord gauche de la liste.
    if (active && defiler) {
      listeLives.scrollTo({ left: carte.offsetLeft - (listeLives.clientWidth - carte.offsetWidth) / 2, behavior: 'smooth' });
    }
  });
}

// Les événements de l'audio : on synchronise les classes du <body>.
// Le CSS s'en sert pour l'icône ▶/❚❚ et l'égaliseur animé.
audio.addEventListener('playing', () => {
  document.body.classList.remove('chargement');
  document.body.classList.add('en-lecture');
});
audio.addEventListener('pause', () => {
  if (!sonVideo) document.body.classList.remove('en-lecture', 'chargement');
});

// Va chercher le titre en cours sur l'API de la radio.
// async / await : on "attend" la réponse du serveur sans bloquer la page.
async function chercherTitre() {
  if (!live.radio) return;
  const station = live.id;
  try {
    const reponse = await fetch(`${RADIO}/api/nowplaying/${station}`);
    const donnees = await reponse.json();
    if (station !== live.id) return;           // on a changé de live entre-temps
    const chanson = donnees.now_playing.song;
    ecrire('data-np-titre', chanson.title);
    ecrire('data-np-artiste', chanson.artist);
    if (chanson.art) $$('[data-np-image]').forEach((img) => (img.src = chanson.art));
  } catch (erreur) {
    // Pas grave : on garde simplement le nom du live affiché.
  }
}
// Toutes les 20 secondes, si la radio joue, on rafraîchit le titre.
setInterval(() => { if (!audio.paused) chercherTitre(); }, 20000);

// DÉLÉGATION D'ÉVÉNEMENTS : au lieu de mettre un écouteur sur chaque bouton,
// on en met UN seul sur toute la page, puis on regarde ce qui a été cliqué.
// closest() remonte jusqu'à l'élément qui possède l'attribut cherché.
document.addEventListener('click', (evenement) => {
  const boutonStation = evenement.target.closest('[data-station]');
  if (boutonStation) {
    const id = boutonStation.dataset.station;
    if (boutonStation.hasAttribute('data-vers-bureau')) {
      // Carte des radios préférées : on lance la radio (sauf si elle joue déjà :
      // choisirLive la mettrait en pause) puis on va sur le Bureau Lofi
      if (!(live.id === id && enLecture())) choisirLive(id);
      location.hash = '#bureau';
    } else {
      choisirLive(id);
    }
  }

  const boutonPlay = evenement.target.closest('[data-play]');
  if (boutonPlay) enLecture() ? pauseMusique() : jouerMusique();
});

// Le curseur de volume : "input" se déclenche à chaque mouvement du curseur.
document.querySelector('[data-volume]').addEventListener('input', (e) => {
  audio.volume = e.target.value / 100;
  if (sonVideo) commanderVideo('setVolume', Number(e.target.value));
});

// AU DÉMARRAGE : on reprend le dernier live choisi (mémorisé sur le téléphone).
// On peut aussi ouvrir un live précis avec l'adresse : index.html?live=synthwave#bureau
const liveDepart = new URLSearchParams(location.search).get('live') || localStorage.getItem('lofi-live');
live = LIVES.find((l) => l.id === liveDepart) || LIVES[0];
if (live !== LIVES[0]) {
  iframe.src = adresseVideo(live.video);
  ecrire('data-np-titre', live.nom);
  ecrire('data-live-nom', live.nom);
  $$('[data-np-image]').forEach((img) => (img.src = miniature(live.video)));
}
appliquerDecor();
placerLumieres();
marquerLiveActif();

// Hauteur du décor flouté, mesurée liste FERMÉE puis figée (--h-decor, CSS partie 7) :
// ouvrir "Choisir un live" allonge la page, mais le décor ne grandit plus.
function figerDecor() {
  if (!menuLives.open && bureauHaut.offsetHeight) {
    bureauHaut.style.setProperty('--h-decor', bureauHaut.offsetHeight + 'px');
  }
}
figerDecor();
window.addEventListener('resize', figerDecor);

// Une liste cachée ne peut pas défiler : quand on ARRIVE sur le Bureau
// (l'adresse change en #bureau), on recentre la carte du live en cours.
window.addEventListener('hashchange', () => {
  if (location.hash === '#bureau') { marquerLiveActif(); figerDecor(); setTimeout(verifierLumiere, 50); }
});
// Pareil quand on OUVRE le menu "Choisir un live" (événement "toggle" de <details>)
menuLives.addEventListener('toggle', () => {
  if (menuLives.open) marquerLiveActif();
  else figerDecor();
});
// Toucher le titre "En cours de lecture" ouvre / ferme aussi le menu
document.querySelector('[data-ouvrir-lives]').addEventListener('click', () => {
  menuLives.open = !menuLives.open;
});


/* ==========================================================================
   3. LE MINUTEUR POMODORO
   --------------------------------------------------------------------------
   Même fonctionnement que le Pomodoro du "Bureau Lofi" :
     - un temps de concentration, puis une pause, et on recommence ;
     - 8 sessions au total (les 8 points) ;
     - 4 boutons : lecture/pause, stop, passer, réinitialiser ;
     - un petit "ding" et une vibration à chaque fin d'étape ;
     - le temps restant s'affiche aussi dans l'onglet du navigateur.
   Bonus : tant que le minuteur tourne, <body> a la classe "pomo-actif",
   et le CSS allume une fenêtre de l'immeuble derrière la Lofi Girl.
   ========================================================================== */

const pomo = {
  travail: 25 * 60,   // durée de concentration, en secondes
  pause: 5 * 60,      // durée de la pause, en secondes
  enPause: false,     // false = concentration, true = pause
  restant: 25 * 60,   // secondes restantes dans l'étape en cours
  session: 1,         // session en cours (de 1 à 8)
  total: 8,           // nombre de sessions
  intervalle: null,   // l'identifiant du setInterval (null = arrêté)
};
const ecranFocus = document.querySelector('#bureau');
const titreOriginal = document.title;

// Transforme 1500 secondes en "25:00". padStart ajoute un 0 devant si besoin.
const formater = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

// Met à jour tout l'affichage à partir de l'objet "pomo".
function afficherPomo() {
  const total = pomo.enPause ? pomo.pause : pomo.travail;
  const enMarche = pomo.intervalle !== null;

  ecrire('data-pomo-temps', formater(pomo.restant));
  ecrire('data-pomo-phase', pomo.enPause ? 'Pause ☕' : 'Temps de concentration');
  ecrire('data-pomo-session', `${pomo.session} / ${pomo.total}`);

  // Les points : on ajoute la classe "fait" aux sessions terminées (+ celle en cours)
  $$('[data-pomo-points] i').forEach((point, i) => point.classList.toggle('fait', i < pomo.session));

  // On donne au CSS la progression de 0 (début) à 1 (fin)
  ecranFocus.style.setProperty('--progression', 1 - pomo.restant / total);
  ecranFocus.classList.toggle('pause', pomo.enPause);

  // LA LUMIÈRE : classList.toggle(nom, vrai/faux) ajoute ou retire la classe
  document.body.classList.toggle('pomo-actif', enMarche);

  // Le temps dans le titre de l'onglet, pratique quand on est sur une autre page
  document.title = enMarche ? `${formater(pomo.restant)} · ${pomo.enPause ? 'Pause' : 'Focus'}` : titreOriginal;
}

// LES LUMIÈRES DU DÉCOR
// "fenetres" = les lumières du live en cours (créées en partie 2).
// On en choisit une au hasard, différente de celle déjà allumée,
// et on lui donne la classe "allumee". Le CSS fait le reste (halo + clignotement).
// Une lumière est "libre" si on la voit en entier dans le décor ET qu'elle ne
// passe sous rien : ni le titre, ni le chat, ni les compteurs, ni le lecteur.
// getBoundingClientRect() = la position d'un élément à l'écran (left, top, right, bottom).
const OBSTACLES = ['.ecran-scene .entete > div', '.chat-flottant', '.compteurs', '.ecran-scene .lecteur'];
const seTouchent = (a, b, marge = 6) =>
  a.left < b.right + marge && a.right > b.left - marge && a.top < b.bottom + marge && a.bottom > b.top - marge;

function lumiereLibre(lumiere) {
  const r = lumiere.getBoundingClientRect();
  const cadre = document.querySelector('.scene-cadre').getBoundingClientRect();
  const dansLeDecor = r.left >= cadre.left + 4 && r.right <= cadre.right - 4 && r.top >= cadre.top;
  return dansLeDecor && OBSTACLES.every((sel) => !seTouchent(r, document.querySelector(sel).getBoundingClientRect()));
}

function allumerAuHasard() {
  const actuelle = fenetres.find((f) => f.classList.contains('allumee'));
  // Bureau affiché ? (sinon les positions valent 0 : on ne peut pas trier)
  const bureauVisible = ecranFocus.offsetParent !== null || ecranFocus.getClientRects().length > 0;
  const libres = bureauVisible ? fenetres.filter(lumiereLibre) : fenetres;
  // S'il ne reste qu'une seule lumière libre, on garde la même allumée
  const autres = libres.length > 1 ? libres.filter((f) => f !== actuelle) : libres;
  // Math.random() donne un nombre entre 0 et 1 → on le transforme en index du tableau
  const choisie = autres[Math.floor(Math.random() * autres.length)];
  fenetres.forEach((f) => f.classList.toggle('allumee', f === choisie));
}

// Si le décor a bougé (liste ouverte, retour sur le Bureau…) et que la lumière
// allumée passe maintenant sous quelque chose, on en allume une autre.
function verifierLumiere() {
  const actuelle = fenetres.find((f) => f.classList.contains('allumee'));
  if (pomo.intervalle && (!actuelle || !lumiereLibre(actuelle))) allumerAuHasard();
}

// Un petit "ding" fabriqué par le navigateur (pas besoin de fichier son).
// Web Audio : un oscillateur produit une note, un "gain" règle son volume.
function ding() {
  try {
    const ctx = new AudioContext();
    const note = ctx.createOscillator();
    const volume = ctx.createGain();
    note.frequency.value = 880;                                              // un La aigu
    volume.gain.setValueAtTime(0.25, ctx.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2); // s'éteint en 1,2 s
    note.connect(volume).connect(ctx.destination);
    note.start();
    note.stop(ctx.currentTime + 1.2);
  } catch (e) { /* navigateur sans Web Audio : tant pis pour le son */ }
}

// Passe à l'étape suivante (concentration → pause → concentration…)
function etapeSuivante() {
  if (pomo.enPause) {
    // Fin de pause : session suivante (sans dépasser 8)
    pomo.enPause = false;
    pomo.session = Math.min(pomo.total, pomo.session + 1);
    pomo.restant = pomo.travail;
    toast('C\'est reparti, concentration ! 📚');
  } else {
    // Fin de concentration : place à la pause
    pomo.enPause = true;
    pomo.restant = pomo.pause;
    toast('Session terminée, place à la pause ☕');
  }
  ding();
  navigator.vibrate?.([200, 100, 200]); // ?. = "seulement si le téléphone sait vibrer"
  allumerAuHasard();                    // nouvelle étape → une autre fenêtre s'allume
  afficherPomo();
}

// Appelée une fois par seconde quand le minuteur tourne.
function tic() {
  pomo.restant--;
  // Chaque seconde de CONCENTRATION est ajoutée aux statistiques (partie 6)
  if (!pomo.enPause) compterSeconde();
  if (pomo.restant <= 0) {
    if (!pomo.enPause) compterSession();   // une session complète de plus
    etapeSuivante();
  } else {
    afficherPomo();
  }
}

// ▶ / ❚❚ : démarrer ou mettre en pause
// avecMusique = true : on lance aussi la radio lofi si elle ne joue pas déjà
// (la radio du live choisi, ou le son de la vidéo s'il n'a pas de radio).
function basculerPomo(avecMusique = true) {
  if (pomo.intervalle) {
    clearInterval(pomo.intervalle);            // arrête le tic-tac
    pomo.intervalle = null;
  } else {
    pomo.intervalle = setInterval(tic, 1000);  // appelle tic() toutes les 1000 ms
    allumerAuHasard();                         // une fenêtre au hasard s'allume
    if (avecMusique && !enLecture()) jouerMusique();
  }
  afficherPomo();
}

// ■ : arrêter et revenir au début de la session en cours (on garde la progression)
function arreterPomo() {
  clearInterval(pomo.intervalle);
  pomo.intervalle = null;
  pomo.enPause = false;
  pomo.restant = pomo.travail;
  afficherPomo();
}

// ↺ : tout remettre à zéro (retour à la session 1)
function reinitialiserPomo() {
  arreterPomo();
  pomo.session = 1;
  afficherPomo();
}

// Chaque bouton appelle sa fonction
// () => basculerPomo() : on appelle la fonction SANS lui passer l'événement du clic
document.querySelector('[data-pomo-start]').addEventListener('click', () => basculerPomo());
document.querySelector('[data-pomo-stop]').addEventListener('click', arreterPomo);
document.querySelector('[data-pomo-skip]').addEventListener('click', etapeSuivante);
document.querySelector('[data-pomo-reset]').addEventListener('click', () => {
  reinitialiserPomo();
  toast('Progression remise à zéro');
});

// Changement de durées 25/5 ↔ 50/10 (les boutons radio name="mode")
$$('input[name="mode"]').forEach((choix) => {
  choix.addEventListener('change', () => {
    const minutes = Number(choix.value);   // "25" (texte) → 25 (nombre)
    pomo.travail = minutes * 60;
    pomo.pause = (minutes / 5) * 60;       // 25 → 5 min, 50 → 10 min
    arreterPomo();
  });
});

afficherPomo();


/* ==========================================================================
   4. LE PANIER (+ sa modale)
   Chaque produit a data-prix dans le HTML. Le panier garde, pour chaque
   produit, son nom, son prix, son image et la quantité choisie.
   ========================================================================== */

const panier = [];                       // [{ nom, prix, image, quantite }, …]
const modale = document.querySelector('[data-modale-panier]');
const listePanier = document.querySelector('[data-panier-liste]');
// toLocaleString affiche le prix "à la française" : 39,99 €
const euros = (n) => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });

// Réécrit TOUT ce qui parle du panier : pastilles, totaux, liste de la modale
function afficherPanier() {
  const nombre = panier.reduce((somme, a) => somme + a.quantite, 0);
  const total = panier.reduce((somme, a) => somme + a.prix * a.quantite, 0);
  ecrire('data-panier-compte', nombre);
  ecrire('data-panier-total', euros(total));

  // Panier vide ? le CSS montre le message à la place de la liste
  modale.classList.toggle('vide', panier.length === 0);

  listePanier.innerHTML = panier.map((a, i) => `
    <li class="article-panier">
      <img src="${a.image}" alt="">
      <div class="article-infos">
        <strong>${a.nom}</strong>
        <span>${euros(a.prix * a.quantite)}</span>
      </div>
      <div class="quantite" role="group" aria-label="Quantité : ${a.nom}">
        <button type="button" data-moins="${i}" aria-label="${a.quantite > 1 ? 'Retirer un' : 'Supprimer du panier'}">${a.quantite > 1 ? '−' : '🗑'}</button>
        <output>${a.quantite}</output>
        <button type="button" data-plus="${i}" aria-label="Ajouter un">+</button>
      </div>
    </li>`).join('');
}

$$('[data-ajout]').forEach((bouton) => {
  bouton.addEventListener('click', () => {
    const produit = bouton.closest('.produit');           // la carte qui contient ce bouton
    const nom = produit.querySelector('h3').textContent;
    const deja = panier.find((a) => a.nom === nom);
    if (deja) deja.quantite++;
    else panier.push({ nom, prix: Number(produit.dataset.prix), image: produit.querySelector('img').src, quantite: 1 });
    afficherPanier();

    // Retour visuel : le bouton devient vert une seconde
    bouton.textContent = '✓ Ajouté';
    bouton.classList.add('ajoute');
    setTimeout(() => {
      bouton.textContent = 'Ajouter';
      bouton.classList.remove('ajoute');
    }, 1000);
  });
});

// Les boutons − et + de la modale (un seul écouteur pour toute la liste)
listePanier.addEventListener('click', (e) => {
  const moins = e.target.closest('[data-moins]');
  const plus = e.target.closest('[data-plus]');
  if (plus) panier[plus.dataset.plus].quantite++;
  if (moins) {
    const article = panier[moins.dataset.moins];
    article.quantite--;
    if (article.quantite === 0) panier.splice(moins.dataset.moins, 1);   // retiré du panier
  }
  if (plus || moins) afficherPanier();
});

// Ouvrir / fermer la modale. On retient le bouton qui l'a ouverte pour lui
// rendre le focus à la fermeture (important au clavier).
let ouvertPar = null;
function ouvrirPanier(e) {
  ouvertPar = e.currentTarget;
  modale.classList.add('ouverte');
  modale.querySelector('.modale-feuille').focus({ preventScroll: true });
}
function fermerPanier() {
  if (!modale.classList.contains('ouverte')) return;
  modale.classList.remove('ouverte');
  if (ouvertPar) ouvertPar.focus({ preventScroll: true });
}
$$('[data-ouvrir-panier]').forEach((b) => b.addEventListener('click', ouvrirPanier));
$$('[data-fermer-panier]').forEach((b) => b.addEventListener('click', fermerPanier));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fermerPanier(); });
window.addEventListener('hashchange', fermerPanier);      // changer d'onglet ferme la modale

// "Commander" : c'est une démo, on vide le panier et on remercie
document.querySelector('[data-commander]').addEventListener('click', () => {
  panier.length = 0;
  afficherPanier();
  fermerPanier();
  toast('Commande enregistrée, merci ! 📦');
});

afficherPanier();

// ---- LES FAVORIS (+ leur modale) -----------------------------------------
// Le cœur de chaque produit est une case à cocher (CSS pur). Ici on retient
// les produits cochés (par leur nom) dans localStorage, et la modale les liste.
const CLE_FAVORIS = 'lofi-favoris';
const modaleFavoris = document.querySelector('[data-modale-favoris]');
const listeFavoris = document.querySelector('[data-favoris-liste]');
const produits = $$('.produit');
const nomProduit = (p) => p.querySelector('h3').textContent;
const coeur = (p) => p.querySelector('.favori input');

// Au démarrage : on recoche les cœurs retenus
const favorisRetenus = JSON.parse(localStorage.getItem(CLE_FAVORIS) || '[]');
produits.forEach((p) => { coeur(p).checked = favorisRetenus.includes(nomProduit(p)); });

function afficherFavoris() {
  const favoris = produits.filter((p) => coeur(p).checked);
  localStorage.setItem(CLE_FAVORIS, JSON.stringify(favoris.map(nomProduit)));
  ecrire('data-favoris-compte', favoris.length);
  modaleFavoris.classList.toggle('vide', favoris.length === 0);

  listeFavoris.innerHTML = favoris.map((p) => `
    <li class="article-panier">
      <img src="${p.querySelector('img').src}" alt="">
      <div class="article-infos">
        <strong>${nomProduit(p)}</strong>
        <span>${p.querySelector('.prix').textContent}</span>
      </div>
      <div class="favori-actions">
        <button type="button" class="bouton-ajout" data-favori-panier="${produits.indexOf(p)}">Ajouter</button>
        <button type="button" class="favori-retirer" data-favori-retirer="${produits.indexOf(p)}" aria-label="Retirer des favoris">♥</button>
      </div>
    </li>`).join('');
}

// Un cœur coché / décoché dans la grille → on met la liste à jour
produits.forEach((p) => coeur(p).addEventListener('change', afficherFavoris));

listeFavoris.addEventListener('click', (e) => {
  const ajout = e.target.closest('[data-favori-panier]');
  const retrait = e.target.closest('[data-favori-retirer]');
  if (ajout) {
    // On réutilise le bouton "Ajouter" du produit : même code que dans la grille
    produits[ajout.dataset.favoriPanier].querySelector('[data-ajout]').click();
    ajout.textContent = '✓ Ajouté';
    ajout.classList.add('ajoute');
    setTimeout(() => { ajout.textContent = 'Ajouter'; ajout.classList.remove('ajoute'); }, 1000);
  }
  if (retrait) {
    coeur(produits[retrait.dataset.favoriRetirer]).checked = false;   // le cœur de la grille se décoche aussi
    afficherFavoris();
  }
});

let favorisOuvertPar = null;
function ouvrirFavoris(e) {
  favorisOuvertPar = e.currentTarget;
  modaleFavoris.classList.add('ouverte');
  modaleFavoris.querySelector('.modale-feuille').focus({ preventScroll: true });
}
function fermerFavoris() {
  if (!modaleFavoris.classList.contains('ouverte')) return;
  modaleFavoris.classList.remove('ouverte');
  if (favorisOuvertPar) favorisOuvertPar.focus({ preventScroll: true });
}
$$('[data-ouvrir-favoris]').forEach((b) => b.addEventListener('click', ouvrirFavoris));
$$('[data-fermer-favoris]').forEach((b) => b.addEventListener('click', fermerFavoris));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fermerFavoris(); });
window.addEventListener('hashchange', fermerFavoris);

afficherFavoris();


/* ==========================================================================
   5. LE FORMULAIRE DE CONTACT
   Le navigateur vérifie déjà les champs (attributs required, type="email").
   L'événement "submit" n'arrive ici QUE si tout est valide.
   ========================================================================== */

document.querySelector('[data-formulaire]').addEventListener('submit', (e) => {
  e.preventDefault();  // empêche le rechargement de la page (pas de vrai serveur)
  const prenom = new FormData(e.target).get('prenom');  // lit la valeur du champ name="prenom"
  toast(`Merci ${prenom}, message envoyé ✉️`);
  e.target.reset();    // vide le formulaire
});



/* ==========================================================================
   6. MA PROGRESSION (heures de révision, série de jours, graphique)
   --------------------------------------------------------------------------
   Les chiffres sont gardés dans le localStorage : une petite mémoire du
   navigateur qui survit quand on ferme l'app. On y range un objet :
     { jours: { "2026-12-07": 1500, ... }, sessions: 4 }
   (secondes de concentration par jour + nombre de sessions finies).
   localStorage ne stocke que du texte : JSON.stringify transforme l'objet
   en texte, JSON.parse fait l'inverse.
   ========================================================================== */

const CLE_STATS = 'lofi-stats';
const stats = JSON.parse(localStorage.getItem(CLE_STATS) || '{"jours":{},"sessions":0}');
const SEUIL_SERIE = 5 * 60;   // un jour compte dans la série dès 5 minutes

// La date d'un jour sous forme "2026-12-07" (décalage = nombre de jours en arrière)
function cleJour(decalage = 0) {
  const d = new Date();
  d.setDate(d.getDate() - decalage);
  // On construit la date à la main pour rester sur l'heure locale du téléphone
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function sauverStats() {
  localStorage.setItem(CLE_STATS, JSON.stringify(stats));
}

// Appelée par tic() à chaque seconde de concentration
function compterSeconde() {
  const aujourdhui = cleJour();
  stats.jours[aujourdhui] = (stats.jours[aujourdhui] || 0) + 1;
  sauverStats();
  // On ne redessine qu'une fois par minute, inutile de le faire chaque seconde
  if (stats.jours[aujourdhui] % 60 === 0) afficherStats();
}

// Appelée par tic() quand une session de concentration se termine
function compterSession() {
  stats.sessions++;
  // …et 1 Pomodoro pour la station qui jouait (écran Profil, "Mes stations")
  stats.parLive = stats.parLive || {};
  stats.parLive[live.id] = (stats.parLive[live.id] || 0) + 1;
  // …et 1 session pour aujourd'hui (bulle du graphique en barres)
  stats.sessionsJours = stats.sessionsJours || {};
  stats.sessionsJours[cleJour()] = (stats.sessionsJours[cleJour()] || 0) + 1;
  sauverStats();
  afficherStats();
}

// Série : combien de jours d'affilée avec au moins 5 minutes ?
// On part d'aujourd'hui et on recule tant que les jours sont "validés".
// Si aujourd'hui n'est pas encore validé, la série d'hier compte toujours.
function calculerSerie() {
  let serie = 0;
  let decalage = (stats.jours[cleJour()] || 0) >= SEUIL_SERIE ? 0 : 1;
  while ((stats.jours[cleJour(decalage)] || 0) >= SEUIL_SERIE) {
    serie++;
    decalage++;
  }
  return serie;
}

// Transforme des secondes en texte lisible : "45 min" ou "2 h 05"
function duree(secondes) {
  const min = Math.floor(secondes / 60);
  if (min < 60) return `${min} min`;
  return `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}`;
}

function afficherStats() {
  // Object.values = toutes les valeurs de l'objet ; reduce les additionne
  const total = Object.values(stats.jours).reduce((somme, s) => somme + s, 0);
  const serie = calculerSerie();

  ecrire('data-stat-jour', duree(stats.jours[cleJour()] || 0));
  ecrire('data-stat-total', duree(total));
  // Cette semaine = les 7 derniers jours, aujourd'hui compris (écran Profil)
  const semaine = [0, 1, 2, 3, 4, 5, 6].reduce((somme, d) => somme + (stats.jours[cleJour(d)] || 0), 0);
  ecrire('data-stat-semaine', duree(semaine));
  ecrire('data-stat-serie', `${serie} jour${serie > 1 ? 's' : ''} 🔥`);
  ecrire('data-stat-sessions', stats.sessions);

  // Le graphique : 7 barres, du plus ancien (il y a 6 jours) à aujourd'hui
  const lettres = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];   // getDay() : 0 = dimanche
  const jours = [6, 5, 4, 3, 2, 1, 0].map((decalage) => {
    const d = new Date();
    d.setDate(d.getDate() - decalage);
    return {
      lettre: lettres[d.getDay()],
      secondes: stats.jours[cleJour(decalage)] || 0,
      sessions: (stats.sessionsJours || {})[cleJour(decalage)] || 0,
      aujourdhui: decalage === 0,
    };
  });
  const max = Math.max(...jours.map((j) => j.secondes), 1);  // le "1" évite de diviser par 0

  // On fabrique le HTML des barres. --h (0 à 1) est lue par le CSS pour la hauteur.
  // Chaque barre est un bouton : au clic, une bulle affiche les sessions du jour.
  // Le graphique existe 2 fois (Accueil et Profil) : on remplit les deux
  const barres = jours.map((j, i) => {
    const texte = `${j.sessions} session${j.sessions > 1 ? 's' : ''}`;
    return `
    <button type="button" class="barre${j.aujourdhui ? ' aujourdhui' : ''}${i === barreChoisie ? ' choisie' : ''}"
            data-barre="${i}" aria-label="${j.lettre} : ${texte}, ${duree(j.secondes)}">
      <i style="--h: ${j.secondes / max}"><b class="bulle-barre">🍅 ${texte}<small>${duree(j.secondes)}</small></b></i>
      <span>${j.lettre}</span>
    </button>`;
  }).join('');
  $$('[data-graphique]').forEach((g) => (g.innerHTML = barres));
  if (objectifsPrets) afficherObjectifs();
}

// La barre dont la bulle est ouverte (-1 = aucune). Gardée ici pour que la
// bulle reste ouverte quand le graphique est redessiné (toutes les minutes).
let barreChoisie = -1;
// Les objectifs (partie 12) utilisent aussi l'écoute, chargée plus bas :
// on ne les dessine qu'une fois tout chargé.
let objectifsPrets = false;
document.addEventListener('click', (e) => {
  const barre = e.target.closest('.graphique .barre');
  const avant = barreChoisie;
  // re-cliquer la même barre (ou cliquer ailleurs) referme la bulle
  barreChoisie = barre && Number(barre.dataset.barre) !== barreChoisie ? Number(barre.dataset.barre) : -1;
  if (barreChoisie === avant) return;
  $$('.graphique .barre').forEach((b) => b.classList.toggle('choisie', Number(b.dataset.barre) === barreChoisie));
});

afficherStats();


/* ==========================================================================
   7. LES COMPTEURS (sur le live / en Pomodoro)
   --------------------------------------------------------------------------
   Chaque live a son propre public : dans le tableau LIVES (partie 2),
   "spectateurs" = le nombre relevé sur YouTube (onglet "En direct" de la
   chaîne, décembre 2026). Ex. : lofi hip hop ≈ 11 000, christmas ≈ 5 300,
   synthwave ≈ 1 500… et seulement ≈ 30 sur chill guitar.
   Le vrai chiffre "en direct" demanderait une clé d'API YouTube : on part donc
   de ce relevé et on le fait varier un peu (± 4 % au maximum) pour faire vivant.
     - sur le live : le public du live choisi ;
     - en Pomodoro : environ 18 % de ce public, + 1 quand TU lances le tien.
   Le badge "démo" dans le HTML le signale.
   ========================================================================== */

// toLocaleString('fr-FR') ajoute les espaces des milliers : 12345 → "12 345"
const nombre = (n) => n.toLocaleString('fr-FR');

let surLeLive = live.spectateurs;
let partPomodoro = 0.18;

// Appelée quand on change de live (partie 2) : on repart du public de ce live
function nouveauPublic() {
  surLeLive = live.spectateurs;
  afficherCompteurs();
}

function afficherCompteurs() {
  const base = live.spectateurs;
  // "Marche aléatoire" : le chiffre monte ou descend un peu (± 0,6 % du public)
  surLeLive += Math.round((Math.random() - 0.5) * base * 0.012);
  // …sans s'éloigner de plus de 4 % du chiffre relevé
  surLeLive = Math.max(Math.round(base * 0.96), Math.min(Math.round(base * 1.04), surLeLive));
  partPomodoro += (Math.random() - 0.5) * 0.004;
  partPomodoro = Math.max(0.16, Math.min(0.2, partPomodoro));

  const enPomodoro = Math.round(surLeLive * partPomodoro) + (pomo.intervalle ? 1 : 0);
  ecrire('data-compteur-live', nombre(surLeLive));
  ecrire('data-compteur-pomo', nombre(enPomodoro));
}

afficherCompteurs();
setInterval(afficherCompteurs, 4000);   // petite variation toutes les 4 secondes


/* ==========================================================================
   8. LE MODE CONCENTRATION (téléphone retourné)
   --------------------------------------------------------------------------
   Le téléphone contient un capteur d'orientation (gyroscope). Le navigateur
   donne ses mesures avec l'événement "deviceorientation" :
     beta = inclinaison avant/arrière, de -180° à 180°
       → environ 0° quand le téléphone est posé à plat, écran vers le haut
       → environ ±180° quand il est posé écran contre la table
   Donc : |beta| > 150° = téléphone retourné.

   Une fois le mode activé :
     téléphone retourné → écran noir + musique + minuteur
     téléphone relevé   → tout se met en pause
   C'est le même principe que l'écran qui s'éteint pendant un appel.
   ========================================================================== */

const boutonConcentration = document.querySelector('[data-concentration]');
const boutonSimuler = document.querySelector('[data-concentration-simuler]');
let modeConcentration = false;
let retourne = false;
let verrouEcran = null;     // pour empêcher l'écran de se mettre en veille
let capteurRecu = false;    // passe à true au premier signal du capteur

function etatConcentration(texte) {
  ecrire('data-concentration-etat', texte);
}

// Appelée quand le téléphone change de face
function changerFace(estRetourne) {
  if (estRetourne === retourne) return;   // rien n'a changé
  retourne = estRetourne;
  document.body.classList.toggle('face-cachee', retourne);

  if (retourne) {
    // Face cachée : musique + minuteur
    if (!enLecture()) jouerMusique();
    if (!pomo.intervalle) basculerPomo(false);   // false = la musique est déjà gérée ici
    navigator.vibrate?.(80);
    etatConcentration('🎧 Concentration en cours…');
  } else {
    // Relevé : on met tout en pause
    if (enLecture()) pauseMusique();
    if (pomo.intervalle) basculerPomo(false);
    etatConcentration('⏸ En pause — retourne ton téléphone pour reprendre');
    toast('Pause : retourne ton téléphone pour reprendre 📵');
  }
}

// Le capteur envoie des mesures plusieurs fois par seconde
function surOrientation(e) {
  if (e.beta === null) return;            // pas de vraie mesure (ordinateur)
  capteurRecu = true;
  const inclinaison = Math.abs(e.beta);
  // Deux seuils différents (150° et 130°) : évite que ça "clignote"
  // quand le téléphone est pile entre les deux positions.
  if (!retourne && inclinaison > 150) changerFace(true);
  if (retourne && inclinaison < 130) changerFace(false);
}

// Wake Lock : demande au téléphone de ne pas éteindre l'écran.
// Sinon, écran éteint = plus de capteur ni de minuteur fiable.
async function garderEcranAllume() {
  try {
    verrouEcran = await navigator.wakeLock?.request('screen');
  } catch (e) { /* refusé (batterie faible…) : pas grave */ }
}
// Le verrou saute quand on quitte l'app : on le redemande en revenant
document.addEventListener('visibilitychange', () => {
  if (modeConcentration && document.visibilityState === 'visible') garderEcranAllume();
});

async function activerConcentration() {
  // Sur iPhone, il faut demander la permission d'utiliser le capteur,
  // et seulement après un clic de l'utilisateur (c'est le cas ici).
  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    try {
      const reponse = await DeviceOrientationEvent.requestPermission();
      if (reponse !== 'granted') {
        toast('Autorise le capteur pour utiliser ce mode');
        return;
      }
    } catch (e) {
      toast('Capteur indisponible');
      return;
    }
  }

  modeConcentration = true;
  document.body.classList.add('mode-concentration');
  boutonConcentration.textContent = 'Désactiver';
  etatConcentration('✅ Activé — pose ton téléphone face contre la table');
  window.addEventListener('deviceorientation', surOrientation);
  garderEcranAllume();

  // Si aucune mesure n'arrive au bout de 2 s : pas de capteur (ordinateur).
  // On propose alors le bouton de simulation, pratique pour une présentation.
  setTimeout(() => {
    if (modeConcentration && !capteurRecu) {
      boutonSimuler.hidden = false;
      etatConcentration('Pas de capteur détecté (ordinateur ?) — utilise la simulation');
    }
  }, 2000);
}

function desactiverConcentration() {
  modeConcentration = false;
  changerFace(false);
  document.body.classList.remove('mode-concentration', 'face-cachee');
  window.removeEventListener('deviceorientation', surOrientation);
  verrouEcran?.release();
  verrouEcran = null;
  boutonConcentration.textContent = 'Activer le mode concentration';
  boutonSimuler.hidden = true;
  etatConcentration('Désactivé');
}

boutonConcentration.addEventListener('click', () => {
  modeConcentration ? desactiverConcentration() : activerConcentration();
});
// Simulation : on fait comme si le téléphone venait d'être retourné…
boutonSimuler.addEventListener('click', () => changerFace(true));
// …et un appui sur l'écran noir = "relever le téléphone"
document.querySelector('[data-ecran-noir]').addEventListener('click', () => changerFace(false));


/* ==========================================================================
   9. LE CHAT DE LA COMMUNAUTÉ (version démo)
   --------------------------------------------------------------------------
   Un vrai chat a besoin d'un serveur pour faire passer les messages d'un
   téléphone à l'autre. Ici, pour la démo :
     - les autres membres sont simulés (messages au hasard) ;
     - tes messages et ton pseudo sont gardés dans le localStorage.
   ========================================================================== */

const CLE_CHAT = 'lofi-chat';
const listeChat = document.querySelector('[data-chat]');
const formChat = document.querySelector('[data-chat-form]');

const MEMBRES = ['Yoshi', 'Ruth', 'aNim3_GURL', 'mochi_fan', 'nightowl', 'X95', 'café_crème', 'Lina',
  'tomtom', 'Saki', 'pluie_douce', 'Noé', 'studybuddy', 'Inès', 'kiwi_lofi', 'Hugo', 'Maya', 'lunaire'];

// Beaucoup de phrases différentes, rangées par thème, pour que le chat ne se répète pas
const PHRASES = [
  // le travail
  'je lance mon pomodoro, qui me suit ? 🍅', 'bon courage à tous 📚', 'qui révise ce soir ?',
  'go pour une 2e session', 'partiels demain… 😵', '4e session finie, je suis fier de moi',
  'quelqu\'un bosse sur un mémoire ?', 'on se retrouve dans 25 min', 'j\'ai enfin fini mon exposé 🎉',
  'chapitre 3 terminé, plus que 2', 'révisions d\'anglais en cours 🇬🇧', 'je code un petit site ce soir 💻',
  'les maths à 23h c\'est un sport', 'objectif : 4 pomodoros avant de dormir', 'qui fait du dessin ici ? ✏️',
  'je relis mes fiches, courage moi-même', 'dernière ligne droite avant les vacances',
  // les pauses
  'pause café ☕', 'pause goûter 🍪', 'je reviens, je vais me faire un thé 🍵', 'étirements obligatoires 🙆',
  'pause de 5 min, je regarde la pluie', 'je bois de l\'eau, pensez-y aussi 💧',
  // l'ambiance
  'cette track est incroyable', 'la pluie + lofi = parfait', 'le chat dort encore haha 🐈',
  'cette ambiance me calme direct', 'quelqu\'un connaît le nom de ce morceau ?', 'le beat là 🔥',
  'j\'écoute ça depuis 3 ans', 'meilleure radio pour se concentrer', 'je mets toujours ce live le soir',
  'les lumières des fenêtres 😍', 'le décor est trop beau aujourd\'hui', 'ça me rappelle mes années lycée',
  'parfait avec une bougie allumée 🕯️', 'il neige chez vous ? ❄️', 'ici il pleut, ambiance validée ☔',
  // la communauté
  'bienvenue aux nouveaux 👋', 'salut tout le monde !', 'coucou depuis Lyon', 'hello from Montréal 🇨🇦',
  'bonsoir depuis Bruxelles', 'qui est encore debout ?', 'bonne nuit à ceux qui vont dormir 🌙',
  'on est combien à bosser là ?', 'merci pour la bonne énergie ici', 'vous êtes la meilleure team',
  'mode concentration activé 📵', 'téléphone retourné, à tout à l\'heure', 'je pose mon tel, bon courage',
];

// Phrases qui parlent du live en cours (le nom du live est ajouté au moment d'écrire)
const PHRASES_LIVE = [
  (nom) => `j'adore ${nom}`, (nom) => `${nom} c'est mon préféré`,
  (nom) => `qui d'autre écoute ${nom} en boucle ?`, (nom) => `${nom} pour finir la soirée 👌`,
];

// Réponses quand TU écris un message
const REPONSES = [
  'bienvenue ! 👋', 'courage, tu vas y arriver 💪', 'je te suis, on lance un pomodoro ?',
  'trop vrai', 'haha pareil', 'bonne session !', 'on est ensemble 🍅', 'force à toi',
  'tu bosses sur quoi ?', 'yes ! bonne soirée à toi', 'carrément', 'ça fait plaisir de te voir ici',
];

const auHasard = (tableau) => tableau[Math.floor(Math.random() * tableau.length)];

// Pour éviter les répétitions : on retient les 15 dernières phrases écrites
// et on en tire une autre tant qu'elle a été dite récemment.
const recentes = [];
function phraseNeuve(tableau) {
  let phrase;
  for (let essai = 0; essai < 20; essai++) {
    phrase = auHasard(tableau);
    if (!recentes.includes(phrase)) break;
  }
  recentes.push(phrase);
  if (recentes.length > 15) recentes.shift();   // shift() enlève la plus ancienne
  return phrase;
}

// Un message d'un membre au hasard : 1 fois sur 5, il parle du live en cours
function messageMembre() {
  const texte = Math.random() < 0.2 ? auHasard(PHRASES_LIVE)(live.nom) : phraseNeuve(PHRASES);
  return { h: heure(), p: auHasard(MEMBRES), m: texte };
}

// L'heure actuelle (ou il y a "minutesAvant" minutes) au format "19:42"
const heure = (minutesAvant = 0) => new Date(Date.now() - minutesAvant * 60000)
  .toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

// Messages déjà enregistrés, ou quelques messages de départ (datés de quelques minutes)
let messages = JSON.parse(localStorage.getItem(CLE_CHAT) || 'null') || [
  { h: heure(6), p: 'aNim3_GURL', m: 'moi en train d\'écrire mon livre ✍️' },
  { h: heure(5), p: 'Yoshi', m: 'je lance mon pomodoro, qui me suit ?' },
  { h: heure(5), p: 'Ruth', m: 'je te rejoins @Yoshi' },
  { h: heure(4), p: 'Yoshi', m: 'on se retrouve dans 25 min' },
];

// Ajoute un message dans la liste (sans innerHTML pour le texte :
// textContent empêche quelqu'un d'injecter du code HTML dans le chat)
function afficherMessage({ h, p, m, moi }) {
  const li = document.createElement('li');
  if (moi) li.classList.add('moi');
  const t = document.createElement('time'); t.textContent = h;
  const b = document.createElement('b'); b.textContent = p;
  const span = document.createElement('span'); span.textContent = m;
  li.append(t, b, span);
  listeChat.append(li);
  listeChat.scrollTop = listeChat.scrollHeight;   // fait défiler jusqu'en bas
}

function ajouterMessage(message) {
  messages.push(message);
  messages = messages.slice(-50);                  // on garde seulement les 50 derniers
  localStorage.setItem(CLE_CHAT, JSON.stringify(messages));
  afficherMessage(message);
}

messages.forEach(afficherMessage);

// Le chat reste collé en bas (dernier message visible), même quand la page
// finit de charger ses polices ou quand on revient sur le Bureau.
const chatEnBas = () => { listeChat.scrollTop = listeChat.scrollHeight; };
window.addEventListener('load', chatEnBas);
window.addEventListener('hashchange', () => setTimeout(chatEnBas, 50));

// ÉCRIRE DANS LE CHAT : il faut être connecté (onglet Profil, partie 11).
// Le pseudo est celui du compte : plus besoin de le taper ici.
// Pas connecté → le CSS cache le champ et montre "Connecte-toi pour écrire".
formChat.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!compte) return;
  const pseudo = compte.pseudo;
  const texte = formChat.message.value.trim();
  if (!texte) return;
  ajouterMessage({ h: heure(), p: pseudo, m: texte, moi: true });
  formChat.message.value = '';
  // Un membre "répond" 2 à 5 secondes plus tard
  setTimeout(() => {
    ajouterMessage({ h: heure(), p: auHasard(MEMBRES), m: `@${pseudo} ${phraseNeuve(REPONSES)}` });
  }, 2000 + Math.random() * 3000);
});

// Toutes les 12 secondes environ, un membre écrit quelque chose
setInterval(() => {
  if (Math.random() < 0.7) ajouterMessage(messageMembre());
}, 12000);

// ---- GLISSER LE CHAT VERS LA DROITE POUR LE CACHER ----------------------
// Les "pointer events" marchent au doigt ET à la souris.
// On note où le doigt s'est posé ; s'il part surtout vers la droite, le chat
// le suit (variable CSS --glisse). Relâché après 60 px → le chat est caché.
// Sinon il revient à sa place. La languette 💬 au bord le fait revenir.
// Le choix est retenu sur le téléphone (localStorage).
const chatFlottant = document.querySelector('.chat-flottant');
const CLE_CHAT_CACHE = 'lofi-chat-cache';
let depart = null;                        // { x, y } du doigt posé, ou null

function cacherChat(cache) {
  document.body.classList.toggle('chat-cache', cache);
  localStorage.setItem(CLE_CHAT_CACHE, cache ? '1' : '0');
  chatFlottant.style.removeProperty('--glisse');
}
cacherChat(localStorage.getItem(CLE_CHAT_CACHE) === '1');

chatFlottant.addEventListener('pointerdown', (e) => {
  if (e.target.closest('input, button, a')) return;   // on laisse écrire / cliquer normalement
  depart = { x: e.clientX, y: e.clientY };
});
chatFlottant.addEventListener('pointermove', (e) => {
  if (!depart) return;
  const dx = e.clientX - depart.x;
  const dy = e.clientY - depart.y;
  // Le doigt descend ou monte plutôt qu'il ne va à droite : c'est un défilement, on oublie
  if (!chatFlottant.classList.contains('glisse-en-cours') && Math.abs(dy) > Math.abs(dx)) {
    depart = null;
    return;
  }
  if (dx > 8) {
    chatFlottant.classList.add('glisse-en-cours');
    chatFlottant.setPointerCapture(e.pointerId);         // on garde le doigt même s'il sort du chat
    chatFlottant.style.setProperty('--glisse', dx + 'px');
  }
});
function finGlisse(e) {
  if (!depart) return;
  const dx = e.clientX - depart.x;
  depart = null;
  chatFlottant.classList.remove('glisse-en-cours');
  if (dx > 60) cacherChat(true);
  else chatFlottant.style.removeProperty('--glisse');   // pas assez loin : il revient
}
chatFlottant.addEventListener('pointerup', finGlisse);
chatFlottant.addEventListener('pointercancel', finGlisse);

document.querySelector('[data-montrer-chat]').addEventListener('click', () => {
  cacherChat(false);
  setTimeout(chatEnBas, 50);
});


/* ==========================================================================
   10. APPLICATION INSTALLABLE
   Le service worker (sw.js) garde l'app en mémoire pour qu'elle s'ouvre
   comme une app native. Il ne fonctionne qu'en http(s), pas en file://.
   ========================================================================== */

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js');
}


/* ==========================================================================
   11. MON PROFIL (compte en version démo)
   --------------------------------------------------------------------------
   Le compte est rangé dans le localStorage, sous la clé "lofi-compte" :
     { pseudo, email, fournisseur: 'email' | 'google' | 'facebook', depuis }
   Tant qu'il y est, on est connecté, même après avoir fermé l'app.
   "Se déconnecter" le retire.
   DÉMO : aucune donnée n'est envoyée à Google, Facebook ou un serveur.
   Le mot de passe est seulement vérifié par le navigateur (8 caractères),
   il n'est JAMAIS enregistré.
   ========================================================================== */

const CLE_COMPTE = 'lofi-compte';
let compte = JSON.parse(localStorage.getItem(CLE_COMPTE) || 'null');

const formCompte = document.querySelector('[data-form-compte]');
const NOMS_FOURNISSEURS = { email: 'par e-mail', google: 'avec Google', facebook: 'avec Facebook' };

// Met toute l'app à jour selon qu'on est connecté ou non
function afficherCompte() {
  // La classe "connecte" sur <body> : le CSS montre le bon état du Profil et du chat
  document.body.classList.toggle('connecte', Boolean(compte));
  if (!compte) return;

  const depuis = new Date(compte.depuis).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  ecrire('data-profil-pseudo', compte.pseudo);
  afficherPersonnages();
  ecrire('data-profil-detail', `Connecté ${NOMS_FOURNISSEURS[compte.fournisseur]} · membre depuis ${depuis}`);
  formChat.message.placeholder = `Écrire en tant que ${compte.pseudo}…`;
}

function seConnecter(nouveauCompte, message) {
  compte = nouveauCompte;
  localStorage.setItem(CLE_COMPTE, JSON.stringify(compte));
  afficherCompte();
  afficherEcoute();
  formCompte.reset();
  toast(message);
}

// Connexion "Google" / "Facebook" simulée : un pseudo est proposé,
// on peut le changer ensuite avec "Modifier mon profil".
$$('[data-connexion]').forEach((bouton) => {
  bouton.addEventListener('click', () => {
    const fournisseur = bouton.dataset.connexion;
    const pseudo = `lofi_fan_${Math.floor(100 + Math.random() * 900)}`;   // ex. lofi_fan_427
    seConnecter(
      { pseudo, email: '', fournisseur, depuis: Date.now() },
      `Connecté ${NOMS_FOURNISSEURS[fournisseur]} (démo) 🎧`
    );
  });
});

// Le formulaire sert à "Créer un compte" OU à "Se connecter".
// En mode connexion, on cache le champ Pseudo (disabled = il n'est plus vérifié).
let modeConnexion = false;
function changerMode() {
  modeConnexion = !modeConnexion;
  const champPseudo = formCompte.querySelector('[data-champ-pseudo]');
  champPseudo.hidden = formCompte.pseudo.disabled = modeConnexion;
  formCompte.motdepasse.autocomplete = modeConnexion ? 'current-password' : 'new-password';
  document.querySelector('[data-bouton-compte]').textContent = modeConnexion ? 'Se connecter' : 'Créer mon compte';
  document.querySelector('[data-changer-mode]').innerHTML = modeConnexion
    ? 'Pas encore de compte ? <b>Créer un compte</b>'
    : 'Déjà un compte ? <b>Se connecter</b>';
}
document.querySelector('[data-changer-mode]').addEventListener('click', changerMode);

// "submit" n'arrive ici que si le navigateur a validé les champs
formCompte.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = formCompte.email.value.trim();
  // En connexion, le pseudo = le début de l'adresse e-mail (avant le @)
  const pseudo = modeConnexion ? email.split('@')[0].slice(0, 16) : formCompte.pseudo.value.trim();
  seConnecter(
    { pseudo, email, fournisseur: 'email', depuis: Date.now() },
    modeConnexion ? `Content de te revoir, ${pseudo} 👋` : `Bienvenue ${pseudo} ! Compte créé 🎉`
  );
  if (modeConnexion) changerMode();     // le formulaire revient en "Créer un compte"
});

document.querySelector('[data-deconnexion]').addEventListener('click', () => {
  compte = null;
  localStorage.removeItem(CLE_COMPTE);
  afficherCompte();
  toast('Tu es déconnecté. À bientôt 👋');
});

// ---- LES STATS DE VISIONNAGE -------------------------------------------
// Chaque seconde où un live joue (radio ou son de la vidéo), on compte
// 1 seconde pour aujourd'hui et 1 seconde pour ce live.
//   { jours: { "2026-12-07": 1800 }, lives: { "lofi": 1500, "synthwave": 300 } }
// Les Pomodoro terminés sont comptés par live dans stats.parLive (partie 6).
const CLE_ECOUTE = 'lofi-ecoute';
const ecoute = JSON.parse(localStorage.getItem(CLE_ECOUTE) || '{"jours":{},"lives":{}}');

function afficherEcoute() {
  const total = Object.values(ecoute.jours).reduce((somme, s) => somme + s, 0);
  ecrire('data-ecoute-jour', duree(ecoute.jours[cleJour()] || 0));
  ecrire('data-ecoute-total', duree(total));
  ecrire('data-ecoute-lives', `${Object.keys(ecoute.lives).length} / ${LIVES.length}`);
  ecrire('data-ecoute-jours', Object.keys(ecoute.jours).length);
  afficherStations();
  if (objectifsPrets) afficherObjectifs();
}

// "MES STATIONS" : une ligne par live écouté, du plus écouté au moins écouté.
// La barre montre la part de ce live par rapport au plus écouté (--part, de 0 à 1).
function afficherStations() {
  const pomos = stats.parLive || {};
  const ids = [...new Set([...Object.keys(ecoute.lives), ...Object.keys(pomos)])]
    .sort((a, b) => (ecoute.lives[b] || 0) - (ecoute.lives[a] || 0));
  const max = Math.max(...ids.map((id) => ecoute.lives[id] || 0), 1);

  document.querySelector('[data-stations-profil]').innerHTML = ids.map((id) => {
    const l = LIVES.find((x) => x.id === id);
    if (!l) return '';
    const n = pomos[id] || 0;
    return `
      <li class="station-profil" style="--part: ${(ecoute.lives[id] || 0) / max}">
        <img src="${miniature(l.video)}" alt="" loading="lazy">
        <div class="station-infos">
          <strong>${l.nom}</strong>
          <span>🎧 ${duree(ecoute.lives[id] || 0)} d'écoute${n ? ` · 🍅 ${n} Pomodoro` : ''}</span>
          <i class="station-barre" aria-hidden="true"></i>
        </div>
      </li>`;
  }).join('') || '<li class="bloc-note">Lance un live sur le Bureau Lofi pour voir tes stations ici.</li>';
}

setInterval(() => {
  if (!enLecture()) return;
  const aujourdhui = cleJour();
  ecoute.jours[aujourdhui] = (ecoute.jours[aujourdhui] || 0) + 1;
  ecoute.lives[live.id] = (ecoute.lives[live.id] || 0) + 1;
  localStorage.setItem(CLE_ECOUTE, JSON.stringify(ecoute));
  if (ecoute.jours[aujourdhui] % 60 === 0) afficherEcoute();   // on redessine 1 fois par minute
}, 1000);

// En arrivant sur le Profil, les chiffres sont à jour à la seconde près
window.addEventListener('hashchange', () => { if (location.hash === '#profil') afficherEcoute(); });


// ---- MON PERSONNAGE (la bulle du profil) -------------------------------
// Chaque personnage = la tête d'un personnage dans l'image d'un live.
//   x, y : le centre de sa tête, en % de l'image
//   t    : la hauteur de sa tête, en part de la hauteur de l'image (0.4 = 40 %)
// On n'enregistre aucune image : on reprend la grande miniature YouTube du
// live et le CSS zoome dessus (background-size / background-position).
const PERSONNAGES = [
  { live: 'lofi',           nom: 'Lofi Girl',            x: 52, y: 43, t: 0.40 },
  { live: 'synthwave',      nom: 'Le gamer synthwave',   x: 33, y: 36, t: 0.40 },
  { live: 'halloween-lofi', nom: 'Tête de citrouille',   x: 56, y: 33, t: 0.45 },
  { live: 'relaxing-jazz',  nom: 'Le gentleman jazz',    x: 69, y: 31, t: 0.36 },
  { live: 'asian-lofi',     nom: 'La voyageuse',         x: 42, y: 56, t: 0.27 },
  { live: 'medieval',       nom: 'La scribe',            x: 53, y: 38, t: 0.40 },
  { live: 'sad-lofi',       nom: 'La fille du train',    x: 64, y: 49, t: 0.32 },
  { live: 'peaceful-piano', nom: 'La pianiste',          x: 72, y: 42, t: 0.45 },
  { live: 'chill-guitar',   nom: 'Le guitariste',        x: 66, y: 25, t: 0.36 },
  { live: 'bossa-lofi',     nom: 'La vacancière',        x: 64, y: 37, t: 0.30 },
  { live: 'lofi-house',     nom: 'Le DJ house',          x: 41, y: 31, t: 0.40 },
];

// Pose la tête d'un personnage dans un élément rond
function dessinerAvatar(element, perso) {
  const video = LIVES.find((l) => l.id === perso.live).video;
  const zoom = 1.33 / perso.t;            // la tête occupe ~75 % de la bulle
  const hauteur = zoom * 9 / 16;          // hauteur de l'image, en largeurs de bulle
  // background-position en % : le point "p %" de l'image se pose sur le point "p %" de la bulle.
  // Ces 2 calculs mettent le centre de la tête au centre de la bulle.
  const px = (perso.x / 100 * zoom - 0.5) / (zoom - 1) * 100;
  const py = (perso.y / 100 * hauteur - 0.5) / (hauteur - 1) * 100;
  element.style.backgroundImage = `url("https://i.ytimg.com/vi/${video}/maxresdefault.jpg")`;
  element.style.backgroundSize = `${zoom * 100}% auto`;
  element.style.backgroundPosition = `${px}% ${py}%`;
}

// Le personnage pour un choix donné : celui choisi, sinon (Auto = '')
// celui du live le plus écouté
function personnagePour(choix) {
  const choisi = PERSONNAGES.find((p) => p.live === choix);
  if (choisi) return choisi;
  const [idPrefere] = Object.entries(ecoute.lives).sort((a, b) => b[1] - a[1])[0] || [];
  return PERSONNAGES.find((p) => p.live === idPrefere) || PERSONNAGES[0];
}
const nomPerso = (choix) => `🎭 ${personnagePour(choix).nom}${choix ? '' : ' · auto'}`;

// La carte du profil
function afficherPersonnages() {
  const perso = personnagePour(compte?.avatar || '');
  dessinerAvatar(document.querySelector('[data-avatar-profil]'), perso);
  dessinerAvatar(document.querySelector('[data-avatar-onglet]'), perso);   // la mini-bulle de l'onglet
  ecrire('data-profil-perso', nomPerso(compte?.avatar || ''));
}


// ---- LA MODALE "MODIFIER MON PROFIL" ------------------------------------
// On travaille sur un BROUILLON : tant qu'on n'appuie pas sur "Enregistrer",
// le vrai compte ne change pas (Annuler / ✕ / le fond = rien n'est modifié).
const modaleProfil = document.querySelector('[data-modale-profil]');
const formProfil = document.querySelector('[data-form-profil]');
let brouillon = { avatar: '' };

// La grille des choix : "Auto" puis les 11 personnages (3 lignes de 4)
const grillePersos = document.querySelector('[data-grille-persos]');
grillePersos.innerHTML = [{ live: '', nom: 'Auto' }, ...PERSONNAGES].map((p) => `
  <button type="button" class="choix-perso" data-perso="${p.live}">
    <span class="avatar${p.live ? '' : ' avatar-auto'}">${p.live ? '' : '⭐'}</span>
    <small>${p.nom}</small>
  </button>`).join('');
$$('.choix-perso').forEach((bouton) => {
  const perso = PERSONNAGES.find((p) => p.live === bouton.dataset.perso);
  if (perso) dessinerAvatar(bouton.querySelector('.avatar'), perso);
  bouton.addEventListener('click', () => {
    brouillon.avatar = bouton.dataset.perso;      // '' = Auto
    afficherApercu();
  });
});

// L'aperçu en haut de la modale suit le brouillon en direct
function afficherApercu() {
  dessinerAvatar(document.querySelector('[data-apercu-avatar]'), personnagePour(brouillon.avatar));
  ecrire('data-apercu-perso', nomPerso(brouillon.avatar));
  ecrire('data-apercu-pseudo', formProfil.pseudo.value.trim() || compte.pseudo);
  // aria-pressed : le personnage choisi est "enfoncé" (et entouré en crème par le CSS)
  $$('.choix-perso').forEach((b) => b.setAttribute('aria-pressed', b.dataset.perso === brouillon.avatar));
}
formProfil.pseudo.addEventListener('input', afficherApercu);

function ouvrirModaleProfil() {
  brouillon = { avatar: compte.avatar || '' };
  formProfil.pseudo.value = compte.pseudo;
  afficherApercu();
  modaleProfil.classList.add('ouverte');
  modaleProfil.querySelector('.modale-feuille').focus({ preventScroll: true });   // sans faire défiler l'app
}
function fermerModaleProfil() {
  if (!modaleProfil.classList.contains('ouverte')) return;
  modaleProfil.classList.remove('ouverte');
  document.querySelector('[data-modifier-profil]').focus({ preventScroll: true });
}
document.querySelector('[data-modifier-profil]').addEventListener('click', ouvrirModaleProfil);
$$('[data-fermer-profil]').forEach((b) => b.addEventListener('click', fermerModaleProfil));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fermerModaleProfil(); });
window.addEventListener('hashchange', fermerModaleProfil);

// "Enregistrer" : on copie le brouillon dans le compte, puis l'overlay confirme
const overlay = document.querySelector('[data-overlay-succes]');
let minuteurOverlay;
formProfil.addEventListener('submit', (e) => {
  e.preventDefault();
  compte.pseudo = formProfil.pseudo.value.trim();
  compte.avatar = brouillon.avatar;
  localStorage.setItem(CLE_COMPTE, JSON.stringify(compte));
  afficherCompte();
  fermerModaleProfil();
  // L'overlay apparaît (classe "visible"), puis disparaît tout seul après 2 s
  clearTimeout(minuteurOverlay);
  overlay.classList.add('visible');
  minuteurOverlay = setTimeout(() => overlay.classList.remove('visible'), 2000);
});


// ---- DONNÉES DE DÉMONSTRATION -------------------------------------------
// Pour voir tout de suite à quoi ressemblent les stats, on remplit une seule
// fois (clé "lofi-demo") 4 semaines d'historique crédible : de la révision
// presque tous les jours (avec une série de 6 jours), de l'écoute sur 8 lives.
// Les vraies minutes s'ajoutent par-dessus.
// part de l'écoute (en %) de chaque live : lofi hip hop en tête
const PARTS_DEMO = { lofi: 38, synthwave: 18, 'jazz-lofi': 12, 'christmas-lofi': 10, 'lofi-sleep': 8, 'relaxing-jazz': 6, 'dark-ambient': 5, 'asian-lofi': 3 };

if (!localStorage.getItem('lofi-demo')) {
  // minutes de révision, puis d'écoute, pour chaque jour (index 0 = aujourd'hui)
  const REVISION = [35, 50, 75, 25, 100, 45, 60, 0, 30, 0, 80, 55, 0, 40, 25, 0, 0, 65, 90, 30, 0, 45, 20, 0, 50, 35, 0, 25];
  const ECOUTE   = [50, 85, 120, 40, 150, 70, 95, 30, 45, 0, 110, 80, 20, 60, 35, 0, 25, 90, 130, 45, 15, 70, 30, 0, 75, 55, 10, 40];

  let secondesRevision = 0;
  let secondesEcoute = 0;
  REVISION.forEach((minutes, decalage) => {
    const jour = cleJour(decalage);
    if (minutes && !stats.jours[jour]) { stats.jours[jour] = minutes * 60; secondesRevision += minutes * 60; }
    if (ECOUTE[decalage] && !ecoute.jours[jour]) { ecoute.jours[jour] = ECOUTE[decalage] * 60; secondesEcoute += ECOUTE[decalage] * 60; }
  });
  stats.sessions += Math.round(secondesRevision / (25 * 60));   // 1 session = 25 min
  Object.entries(PARTS_DEMO).forEach(([id, part]) => {
    ecoute.lives[id] = (ecoute.lives[id] || 0) + Math.round(secondesEcoute * part / 100);
  });
  localStorage.setItem(CLE_ECOUTE, JSON.stringify(ecoute));
  localStorage.setItem('lofi-demo', '1');
}

// Pomodoro par station : si on n'en a pas encore, on répartit les sessions
// déjà faites entre les stations, au prorata de l'écoute (c'est cohérent :
// on fait plus de Pomodoro sur la radio qu'on écoute le plus).
if (!stats.parLive) {
  stats.parLive = {};
  const totalEcoute = Object.values(ecoute.lives).reduce((somme, s) => somme + s, 0);
  let reste = stats.sessions;
  Object.entries(ecoute.lives).sort((a, b) => b[1] - a[1]).forEach(([id, s], i, liste) => {
    // le dernier prend ce qui reste, pour que la somme fasse exactement stats.sessions
    const n = i === liste.length - 1 ? reste : Math.round(stats.sessions * s / (totalEcoute || 1));
    if (n > 0) { stats.parLive[id] = n; reste -= n; }
  });
}

// Sessions par jour : si on ne les a pas encore, on répartit les sessions
// déjà faites entre les jours, au prorata du temps de révision de chaque jour.
// Méthode "des plus grands restes" : la somme fait exactement stats.sessions.
if (!stats.sessionsJours) {
  stats.sessionsJours = {};
  const totalRevision = Object.values(stats.jours).reduce((somme, s) => somme + s, 0) || 1;
  const parts = Object.entries(stats.jours).map(([jour, s]) => {
    const exact = stats.sessions * s / totalRevision;
    return { jour, n: Math.floor(exact), reste: exact - Math.floor(exact) };
  });
  let aDonner = stats.sessions - parts.reduce((somme, p) => somme + p.n, 0);
  parts.sort((a, b) => b.reste - a.reste).forEach((p) => { if (aDonner > 0) { p.n++; aDonner--; } });
  parts.forEach((p) => { if (p.n) stats.sessionsJours[p.jour] = p.n; });
}
sauverStats();

afficherStats();
afficherEcoute();
afficherCompte();


/* =====================================================================
   12. OBJECTIFS : DU JOUR (Accueil) ET DE LA SEMAINE (Profil)
   Chaque objectif = un emoji, un texte, une valeur actuelle et un but.
   Rien n'est enregistré en plus : tout est recalculé à partir des stats
   de révision (partie 6) et d'écoute (partie 11).
   ===================================================================== */
// Somme d'un objet { "2026-12-07": n, ... } sur les 7 derniers jours
const surSemaine = (parJour) => [0, 1, 2, 3, 4, 5, 6].reduce((somme, d) => somme + (parJour[cleJour(d)] || 0), 0);
const enMinutes = (secondes) => Math.floor(secondes / 60);

// Le texte écrit par l'utilisateur passe dans innerHTML : on remplace < > & "
// par leurs codes, pour qu'il ne puisse jamais devenir du code HTML.
const echapper = (texte) => texte.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// MES OBJECTIFS PERSO : écrits par l'utilisateur, ils reviennent CHAQUE jour.
// On retient la liste, et pour chaque jour les objectifs cochés :
// { liste: [{ id, texte }], faits: { "2026-12-08": [id, …] } }
const CLE_OBJ_PERSO = 'lofi-objectifs-perso';
const objPerso = JSON.parse(localStorage.getItem(CLE_OBJ_PERSO) || 'null') || { liste: [], faits: {} };
const sauverObjPerso = () => {
  // on ne garde que les 7 derniers jours de "faits" (inutile de tout stocker)
  Object.keys(objPerso.faits).sort().slice(0, -7).forEach((j) => delete objPerso.faits[j]);
  localStorage.setItem(CLE_OBJ_PERSO, JSON.stringify(objPerso));
};

function objectifsDuJour() {
  const jour = cleJour();
  const faitsDuJour = objPerso.faits[jour] || [];
  const perso = objPerso.liste.map((o) => ({
    perso: o.id, emoji: '✏️', texte: o.texte, valeur: faitsDuJour.includes(o.id) ? 1 : 0, but: 1,
  }));
  return [
    { emoji: '📚', texte: 'Réviser 50 min', valeur: enMinutes(stats.jours[jour] || 0), but: 50, unite: 'min' },
    { emoji: '🍅', texte: 'Terminer 2 Pomodoro', valeur: (stats.sessionsJours || {})[jour] || 0, but: 2 },
    { emoji: '🔥', texte: `Garder ta série (5 min)`, valeur: enMinutes(stats.jours[jour] || 0), but: SEUIL_SERIE / 60, unite: 'min' },
    { emoji: '🎧', texte: 'Écouter 30 min de lofi', valeur: enMinutes(ecoute.jours[jour] || 0), but: 30, unite: 'min' },
    ...perso,                                     // les miens, à la suite
  ];
}

function objectifsDeLaSemaine() {
  return [
    { emoji: '📚', texte: 'Réviser 5 h', valeur: Math.floor(surSemaine(stats.jours) / 3600 * 10) / 10, but: 5, unite: 'h' },
    { emoji: '🍅', texte: 'Terminer 12 Pomodoro', valeur: surSemaine(stats.sessionsJours || {}), but: 12 },
    { emoji: '📅', texte: 'Réviser 5 jours sur 7', valeur: [0, 1, 2, 3, 4, 5, 6].filter((d) => (stats.jours[cleJour(d)] || 0) >= SEUIL_SERIE).length, but: 5, unite: 'j' },
    { emoji: '🗺️', texte: 'Découvrir 10 stations', valeur: Object.keys(ecoute.lives).length, but: 10 },
  ];
}

// Dessine une liste d'objectifs + le compteur "2 / 4"
function dessinerObjectifs(liste, selecteurListe, attributCompte) {
  const atteints = liste.filter((o) => o.valeur >= o.but).length;
  ecrire(attributCompte, `${atteints} / ${liste.length} ✓`);
  document.querySelector(selecteurListe).innerHTML = liste.map((o) => {
    const fait = o.valeur >= o.but;
    const unite = o.unite ? ` ${o.unite}` : '';
    // Objectif perso : le rond est un bouton (on coche à la main) + une croix pour le supprimer
    if (o.perso) {
      return `
      <li class="objectif objectif-perso${fait ? ' atteint' : ''}" style="--part: ${o.valeur}">
        <button type="button" class="objectif-icone" data-cocher-objectif="${o.perso}" aria-pressed="${fait}" aria-label="${fait ? 'Décocher' : 'Cocher'} : ${echapper(o.texte)}">${fait ? '✓' : ''}</button>
        <div class="objectif-infos">
          <strong>${echapper(o.texte)}</strong>
          <span>${fait ? 'Fait !' : 'À faire'}</span>
          <i class="objectif-barre" aria-hidden="true"></i>
        </div>
        <button type="button" class="objectif-suppr" data-suppr-objectif="${o.perso}" aria-label="Supprimer : ${echapper(o.texte)}">✕</button>
      </li>`;
    }
    return `
      <li class="objectif${fait ? ' atteint' : ''}" style="--part: ${Math.min(o.valeur / o.but, 1)}">
        <span class="objectif-icone" aria-hidden="true">${fait ? '✓' : o.emoji}</span>
        <div class="objectif-infos">
          <strong>${o.texte}</strong>
          <span>${fait ? 'Atteint !' : `${String(o.valeur).replace('.', ',')} / ${o.but}${unite}`}</span>
          <i class="objectif-barre" aria-hidden="true"></i>
        </div>
      </li>`;
  }).join('');
}

function afficherObjectifs() {
  dessinerObjectifs(objectifsDuJour(), '[data-objectifs-jour]', 'data-compte-jour');
  dessinerObjectifs(objectifsDeLaSemaine(), '[data-objectifs-semaine]', 'data-compte-semaine');
}

// Mise à jour EN DIRECT : les objectifs sont redessinés
//  - chaque minute de Pomodoro (afficherStats) et d'écoute (afficherEcoute) ;
//  - à chaque Pomodoro terminé (compterSession → afficherStats) ;
//  - et en revenant sur l'Accueil ou le Profil, pour être à jour à la seconde.
window.addEventListener('hashchange', () => {
  if (location.hash === '#accueil' || location.hash === '#profil') afficherObjectifs();
});

// Pas d'objectifs perso tout faits : c'est à l'utilisateur d'ajouter les siens.
// (Une ancienne version en écrivait 3 d'exemple, "demo1" à "demo3" : on les retire.)
if (objPerso.liste.some((o) => o.id.startsWith('demo'))) {
  objPerso.liste = objPerso.liste.filter((o) => !o.id.startsWith('demo'));
  Object.values(objPerso.faits).forEach((faits) => {
    faits.splice(0, faits.length, ...faits.filter((id) => !id.startsWith('demo')));
  });
  sauverObjPerso();
}

// "Toutes mes stats…" (Accueil) : on arrive sur le Profil avec les objectifs
// hebdo DÉJÀ déroulés, et on fait défiler jusqu'à eux en douceur.
document.querySelector('[data-ouvrir-hebdo]').addEventListener('click', () => {
  const hebdo = document.querySelector('#bloc-hebdo');
  hebdo.open = true;
  setTimeout(() => hebdo.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);   // après le changement d'écran
});

// Ajouter un objectif perso (6 au maximum, pour que la liste reste lisible)
const formObjectif = document.querySelector('[data-form-objectif]');
formObjectif.addEventListener('submit', (e) => {
  e.preventDefault();
  const texte = formObjectif.texte.value.trim();
  if (!texte) return;
  if (objPerso.liste.length >= 6) { toast('6 objectifs perso maximum 🙂'); return; }
  objPerso.liste.push({ id: Date.now().toString(36), texte });   // Date.now() en base 36 = un id unique et court
  sauverObjPerso();
  formObjectif.texte.value = '';
  afficherObjectifs();
});

// Cocher / décocher / supprimer (un seul écouteur pour toute la liste)
document.querySelector('[data-objectifs-jour]').addEventListener('click', (e) => {
  const cocher = e.target.closest('[data-cocher-objectif]');
  const suppr = e.target.closest('[data-suppr-objectif]');
  const jour = cleJour();
  if (cocher) {
    const id = cocher.dataset.cocherObjectif;
    const faits = objPerso.faits[jour] = objPerso.faits[jour] || [];
    if (faits.includes(id)) faits.splice(faits.indexOf(id), 1);
    else { faits.push(id); toast('Objectif atteint, bravo ! 🎉'); }
  }
  if (suppr) {
    const id = suppr.dataset.supprObjectif;
    objPerso.liste = objPerso.liste.filter((o) => o.id !== id);
    Object.values(objPerso.faits).forEach((faits) => { if (faits.includes(id)) faits.splice(faits.indexOf(id), 1); });
  }
  if (cocher || suppr) { sauverObjPerso(); afficherObjectifs(); }
});

objectifsPrets = true;
afficherObjectifs();


/* =====================================================================
   13. MON CARNET (onglet Plus) : la liste des choses à faire
   Comme le bloc-notes posé sur le bureau dans les lives.
   Chaque tâche = { id, texte, fait }. Tout reste dans localStorage.
   ===================================================================== */
const CLE_CARNET = 'lofi-carnet';
let taches = JSON.parse(localStorage.getItem(CLE_CARNET) || '[]');
const listeCarnet = document.querySelector('[data-carnet-liste]');
const formCarnet = document.querySelector('[data-form-carnet]');
const blocCarnet = document.querySelector('#bloc-carnet');

function afficherCarnet() {
  localStorage.setItem(CLE_CARNET, JSON.stringify(taches));
  const aFaire = taches.filter((t) => !t.fait).length;
  ecrire('data-carnet-compte', taches.length && !aFaire ? 'Tout est fait ✓' : `${aFaire} à faire`);
  blocCarnet.classList.toggle('vide', taches.length === 0);
  blocCarnet.classList.toggle('a-des-faites', taches.some((t) => t.fait));
  // Une case à cocher par tâche : <label> la rend cliquable sur toute la ligne
  listeCarnet.innerHTML = taches.map((t) => `
    <li class="tache${t.fait ? ' faite' : ''}">
      <label>
        <input type="checkbox" data-cocher-tache="${t.id}"${t.fait ? ' checked' : ''}>
        <span>${echapper(t.texte)}</span>
      </label>
      <button type="button" class="objectif-suppr" data-suppr-tache="${t.id}" aria-label="Supprimer : ${echapper(t.texte)}">✕</button>
    </li>`).join('');
}

formCarnet.addEventListener('submit', (e) => {
  e.preventDefault();
  const texte = formCarnet.texte.value.trim();
  if (!texte) return;
  taches.push({ id: Date.now().toString(36), texte, fait: false });
  formCarnet.texte.value = '';
  afficherCarnet();
});

listeCarnet.addEventListener('change', (e) => {
  const tache = taches.find((t) => t.id === e.target.dataset.cocherTache);
  if (tache) { tache.fait = e.target.checked; afficherCarnet(); }
});
listeCarnet.addEventListener('click', (e) => {
  const suppr = e.target.closest('[data-suppr-tache]');
  if (suppr) { taches = taches.filter((t) => t.id !== suppr.dataset.supprTache); afficherCarnet(); }
});
document.querySelector('[data-carnet-effacer]').addEventListener('click', () => {
  taches = taches.filter((t) => !t.fait);
  afficherCarnet();
});

afficherCarnet();
