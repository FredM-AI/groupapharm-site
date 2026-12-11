---
name: Groupapharm
description: Site vitrine d'un groupement indépendant de pharmaciens, implanté comme un linéaire d'officine.
colors:
  rayon-bleu: "#0798d5"
  rayon-vert: "#159b68"
  rayon-jaune: "#e7c917"
  bleu-profond: "#0672a6"
  bleu-presse: "#055c86"
  vert-profond: "#0f7a52"
  jaune-profond: "#6b5a00"
  chant-nuit: "#12303f"
  encre-secondaire: "#4a6370"
  sol-magasin: "#f2f5f4"
  melamine: "#ffffff"
  filet: "#d3dedb"
  texte-sur-nuit: "#b9ccd4"
  nuit-profonde: "#0c222d"
  contour-champ: "#8aa2ac"
  erreur: "#b3261e"
  erreur-voile: "#fff7f6"
  succes-voile: "#e7f5ee"
  a-completer-trait: "#b08f00"
  a-completer-fond: "#fdf6cf"
  a-completer-texte: "#5a4800"
typography:
  display:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(42px, 5vw, 72px)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(32px, 3.6vw, 52px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "GP Text, Atkinson Hyperlegible Next, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.1em"
  fact-figure:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(30px, 3vw, 40px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
rounded:
  none: "0px"
  xs: "2px"
  sm: "4px"
spacing:
  gutter: "clamp(20px, 4vw, 56px)"
  column-gap: "24px"
  field-gap: "18px"
  shelf-edge: "14px"
  section-top: "clamp(48px, 6vw, 88px)"
  section-bottom: "clamp(64px, 9vw, 120px)"
  wrap: "1240px"
components:
  button-primary:
    backgroundColor: "{colors.bleu-profond}"
    textColor: "{colors.melamine}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.bleu-presse}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.chant-nuit}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
    height: "48px"
  button-ghost-hover:
    backgroundColor: "{colors.chant-nuit}"
    textColor: "{colors.melamine}"
  button-light:
    backgroundColor: "{colors.melamine}"
    textColor: "{colors.chant-nuit}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
  button-light-hover:
    backgroundColor: "{colors.rayon-jaune}"
  rayon-band:
    backgroundColor: "transparent"
    textColor: "{colors.bleu-profond}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 0"
  rayon-band-vert:
    textColor: "{colors.vert-profond}"
  rayon-band-jaune:
    textColor: "{colors.jaune-profond}"
  rayon-band-nuit:
    textColor: "{colors.rayon-jaune}"
  fact:
    backgroundColor: "transparent"
    textColor: "{colors.chant-nuit}"
    typography: "{typography.fact-figure}"
    padding: "16px 0 0"
  offer-card:
    backgroundColor: "{colors.melamine}"
    textColor: "{colors.chant-nuit}"
    rounded: "{rounded.xs}"
    padding: "36px"
  offer-card-prime:
    backgroundColor: "{colors.chant-nuit}"
    textColor: "{colors.melamine}"
    rounded: "{rounded.xs}"
    padding: "36px"
  chip:
    backgroundColor: "{colors.sol-magasin}"
    textColor: "{colors.chant-nuit}"
    rounded: "{rounded.xs}"
    padding: "9px 11px"
  input-field:
    backgroundColor: "{colors.melamine}"
    textColor: "{colors.chant-nuit}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
    height: "50px"
  input-field-invalid:
    backgroundColor: "{colors.erreur-voile}"
    textColor: "{colors.chant-nuit}"
  placeholder-a-completer:
    backgroundColor: "{colors.a-completer-fond}"
    textColor: "{colors.a-completer-texte}"
    rounded: "{rounded.xs}"
    padding: "10px 14px"
---

# Design System: Groupapharm

## Overview

**Creative North Star: "Le linéaire d'officine"**

Le site est un rayon de pharmacie bien implanté, et sobre. Le sol est un gris-vert clair de magasin, les surfaces de contenu sont des tablettes en mélaminé blanc, et les vitrines de produits reposent sur un chant épais bleu nuit. Chaque section est signalée par un bandeau de rayon discret : un filet de couleur du logo de 4 px et un petit libellé en capitales, identique à l'entrée du menu. Les chiffres de l'accueil se lisent sur une rangée calme (gros chiffre à l'encre souligné de couleur, courte légende) ; c'est la seule série de chiffres du site. Tout ce qui se lit doit pouvoir se lire comme on lit un linéaire : vite, de loin, au comptoir, entre deux clients ; la signalétique oriente, elle ne concurrence jamais les titres.

La profondeur ne vient jamais d'une ombre : elle vient de plans plats posés les uns sur les autres (sol, tablette, chant). La grille est de douze colonnes, et la « facing » (un module produit) répète cette règle dans la gondole des services et le rail des flacons. Les angles sont vifs, les traits sont épais et francs (1 px pour les filets, 2 px pour les contours, 4 px pour les filets de rayon, 6 px pour les séparations, 14 px pour les chants).

Le système refuse la landing SaaS générique (titre, bouton, rangée de cartes identiques) et le « premium sombre » : le fond reste clair, seul le bloc contact et l'offre Prime passent en bleu nuit, comme un meuble de caisse.

**Key Characteristics:**
- Sol clair, tablettes blanches, chants bleu nuit de 14 px sous les vitrines.
- Bandeaux de rayon discrets : filet de 4 px bleu / vert / jaune et libellé de 14 px en capitales, calqué sur le menu.
- Rangée de chiffres de l'accueil : chiffre Archivo 800 à l'encre, souligné de 4 px en couleur, légende en encre secondaire.
- Aucune ombre portée ; contours de 2 px à l'encre.
- Archivo pour la signalétique et les titres, Atkinson Hyperlegible Next pour la lecture, chiffres toujours en Archivo.
- Emplacements « À compléter » visibles volontairement tant que le client n'a pas fourni le contenu.

## Colors

Une trame tricolore issue du logo, posée sur des matières neutres de magasin, avec des variantes profondes partout où du texte blanc doit passer l'AA.

### Primary
- **Bleu rayon** (#0798d5) : couleur du logo, imposée. Filet des bandeaux bleus, soulignement du chiffre bleu de l'accueil, soulignement actif de la navigation, chant du formulaire de contact.
- **Bleu profond** (#0672a6) : version AA du bleu. Bouton primaire, liens, anneau de focus, `accent-color`, curseur de saisie, chiffres des étapes, libellé des bandeaux bleus.
- **Bleu pressé** (#055c86) : survol du bouton primaire uniquement.

### Secondary
- **Vert rayon** (#159b68) : couleur du logo. Filet des bandeaux verts, soulignement du chiffre vert de l'accueil, chant du témoignage principal.
- **Vert profond** (#0f7a52) : version AA du vert. Grand chiffre du témoignage, coches des offres, message de confirmation, libellé des bandeaux verts.

### Tertiary
- **Jaune rayon** (#e7c917) : couleur du logo. Toujours avec du texte bleu nuit, jamais blanc. Filet des bandeaux jaunes, soulignement du chiffre jaune de l'accueil, libellé du bandeau sur le bloc contact, sélection de texte, pastille « Nouveau », séparateur et coches de l'offre Prime, icônes et soulignés du bloc contact, survol du bouton clair.
- **Jaune profond** (#6b5a00) : version lisible du jaune pour du petit texte sur fond clair. Libellé des bandeaux jaunes uniquement.

### Neutral
- **Chant nuit** (#12303f) : texte principal, chants de tablette, contours de 2 px, séparations de 6 px, fond du bloc contact et de l'offre Prime.
- **Encre secondaire** (#4a6370) : textes d'appui, légendes, paragraphes de FAQ.
- **Sol magasin** (#f2f5f4) : fond de page, fond des puces.
- **Mélaminé** (#ffffff) : tablettes, barre haute, cartes, formulaire.
- **Filet** (#d3dedb) : filets fins de 1 px (bas de la barre haute, menu mobile, séparations entre flacons, filet supérieur des chiffres de l'accueil).
- **Texte sur nuit** (#b9ccd4) : texte secondaire sur fond bleu nuit et dans le pied de page.
- **Nuit profonde** (#0c222d) : pied de page.
- **Contour de champ** (#8aa2ac) : bordure des champs au repos.
- **Erreur** (#b3261e), **voile d'erreur** (#fff7f6), **voile de succès** (#e7f5ee) : états du formulaire.

### Named Rules
**La règle du blanc sur aplat.** Le bleu et le vert du logo ne portent pas de texte blanc : ils servent de filets, de soulignements et de chants. Un fond qui porte du texte blanc (bouton, lien actif) prend la variante profonde. Le jaune porte toujours du bleu nuit. Le petit texte coloré sur fond clair prend la variante profonde de sa couleur (bleu profond, vert profond, jaune profond).

**La règle du dégradé réservé.** Le dégradé du logo (#0092d5 → #229b62 → #f0d000) n'apparaît qu'à deux endroits : la barre de progression de lecture (4 px, en haut) et le soulignement d'un segment du titre principal. Nulle part ailleurs.

**La règle de la trame tricolore.** Quand une série se répète (chiffres de l'accueil, carrés du planogramme), elle suit l'ordre bleu, vert, jaune, puis recommence.

## Typography

**Display Font:** Archivo (avec Arial, sans-serif), variable 100-900, auto-hébergée
**Body Font:** GP Text, composite d'Atkinson Hyperlegible Next (lettres) et d'Archivo (chiffres 0-9), avec Arial

**Character:** Archivo, serré et gras, fait la signalétique de magasin ; Atkinson Hyperlegible Next garantit la lisibilité pour un public de 40-60 ans. Le contrat de direction parlait d'Archivo « condensé » : la construction utilise la chasse normale en graisse 800 et approche négative, et c'est elle qui fait foi.

### Hierarchy
- **Display** (800, clamp(42px, 5vw, 72px), 1.02, -0.03em) : titre principal de page uniquement, sur 7 colonnes.
- **Headline** (800, clamp(32px, 3.6vw, 52px), 1.05, -0.025em) : titres de section, sur 7 colonnes à côté de l'encadré « en bref ».
- **Title** (700, 22px, 1.2, -0.01em) : titres de facing, de partenaires, de planogramme (jusqu'à 26px) ; titres d'offre et de FAQ à clamp(26px, 2.4vw, 32px).
- **Body** (400, 18px, 1.55 ; 17px sous 760px) : texte courant, chapô à clamp(18px, 1.6vw, 21px) limité à 58ch, paragraphes à 56-68ch.
- **Label** (700, 14px, +0.1em, capitales) : libellé des bandeaux de rayon, volontairement petit pour ne jamais concurrencer le h2. Navigation et libellés de formulaire en Archivo 600-700 à 16px, puces en 600 15px.
- **Chiffre de l'accueil** (800, clamp(30px, 3vw, 40px), -0.03em, chiffres tabulaires, encre) : rangée de chiffres sous le hero, légende en 17px encre secondaire.
- **Grand chiffre de témoignage** (800, clamp(64px, 8vw, 112px), 0.95, -0.04em, chiffres tabulaires, vert profond) : chiffre-clé du témoignage principal.

### Named Rules
**La règle des chiffres Archivo.** Le zéro d'Atkinson est barré ; tous les chiffres, y compris dans le texte courant, sortent en Archivo via la police composite GP Text. Les chiffres de l'accueil, du témoignage et des références sont tabulaires.

**La règle du plancher de 14 px.** Aucun texte d'interface sous 14 px (pastille « Nouveau », référence flacon, légende photo à compléter sont au plancher). Le libellé des bandeaux de rayon y est aussi : sa discrétion vient de la graisse, de la couleur et des capitales espacées, pas de la taille.

## Layout

Conteneur de 1240px centré, gouttière latérale clamp(20px, 4vw, 56px). Grille de douze colonnes avec 24px d'écart : titre de section sur les colonnes 1-7, encadré « en bref » sur 8-12 ; dans « Pourquoi », récit collant sur 1-5 et planogramme sur 7-12 ; dans Contact, texte sur 1-5 et formulaire sur 7-12. La gondole des services est en 2fr 1fr 1fr 1fr (la facing double porte la centrale d'achat). Les rangées de chiffres de l'accueil et d'étapes sont en trois colonnes égales (une seule colonne sous 900px). Dans Marques, les quatre marques partenaires (quatre colonnes, filet supérieur de 6px bleu nuit) viennent juste sous le titre de section, avant le rail Doliderm ; elles passent en deux colonnes à 1080px et en une sous 760px.

Rythme vertical : chaque section ouvre sur son bandeau de rayon (filet de 4px, libellé à 12px de marge verticale), puis clamp(48px, 6vw, 88px) avant le contenu, et clamp(64px, 9vw, 120px) après. Les sous-blocs (adhésion, FAQ, Doliderm) sont espacés de clamp(56px, 7vw, 96px).

Responsive : à 1080px, la navigation passe en bouton Menu et la gondole en deux colonnes ; à 900px, tout repasse en une colonne (titre, photo, chiffres de l'accueil empilés) ; à 760px, corps à 17px, barre haute à 64px, boutons d'action pleine largeur, et apparition du dock d'action fixe en bas. Le rail des flacons défile horizontalement avec accroche par facing de 168px.

## Elevation & Depth

Système strictement plat. La profondeur vient de plans superposés de couleurs différentes (sol, tablette blanche, chant bleu nuit) et de l'épaisseur des traits, jamais d'une ombre portée. La seule `box-shadow` du site est le halo de focus des champs de formulaire (0 0 0 3px, bleu profond à 20 %), qui est un état et non une élévation.

### Named Rules
**La règle du chant de tablette.** Un plan de contenu majeur repose sur un chant plein de 14px : bas des vitrines de facing (gondole des services) et de flacons (rail Doliderm), haut du témoignage principal (vert) et du formulaire (bleu). Les bandeaux de rayon et l'accueil n'en portent pas.

**La règle zéro ombre.** Pas d'ombre portée, ni douce ni décalée. Une surface qui doit ressortir change de plan (blanc sur sol, nuit sur blanc) ou prend un contour de 2px.

## Shapes

Angles vifs. Trois rayons seulement : 0 pour les grands plans (encadré « en bref », témoignages, formulaire), 2px pour la signalétique et les cartes (puces, offres, rail, emplacements à compléter, pastille « Nouveau »), 4px pour les commandes et les photos (boutons, champs, bouton menu, photo du hero). Les traits ont quatre épaisseurs porteuses de sens : 1px pour les filets neutres, 2px pour les contours d'objets et les séparations de FAQ, 4px pour les filets de couleur (haut des bandeaux de rayon, soulignement des chiffres de l'accueil), 6px pour les séparations (planogramme, étapes, partenaires, en-tête d'offre). Petits marqueurs carrés de 14px pleins devant les titres du planogramme, barrettes de 40 × 6px de couleur produit sur les étiquettes de flacon.

## Components

### Buttons
Francs et typographiques, en Archivo 700.
- **Shape:** légèrement arrondis (4px), 48px de haut minimum (56px en grande taille, 44px dans la barre haute), contour de 2px.
- **Primary:** fond bleu profond, texte blanc, 12px × 22px. Une flèche en trait suit le libellé et glisse de 3px au survol.
- **Hover / Focus:** le primaire fonce en bleu pressé ; enfoncement de 1px à l'appui ; transitions de 0,2s sur `cubic-bezier(.16,1,.3,1)`. Focus visible : contour de 3px bleu profond décalé de 3px.
- **Ghost:** transparent, texte et contour bleu nuit ; au survol, se remplit de bleu nuit avec texte blanc.
- **Light:** blanc sur fond nuit (bloc contact) ; au survol, passe au jaune.
- **Envoi en cours:** opacité 0,7 et curseur d'attente.

### Chips
- **Style:** fond sol magasin, filet de 1px, angles à 2px, Archivo 600 15px, 9px × 11px.
- **State:** une puce qui contient un lien prend un contour bleu profond, passe à 44px de haut et se remplit de bleu profond au survol.

### Cards / Containers
- **Corner Style:** 2px pour les offres, 0 pour les témoignages et le formulaire.
- **Background:** mélaminé blanc sur sol ; l'offre Prime est en bleu nuit avec texte blanc et texte secondaire #b9ccd4.
- **Shadow Strategy:** aucune (voir Elevation & Depth).
- **Border:** 2px bleu nuit ; l'en-tête d'offre est fermé par une séparation de 6px (bleu nuit, jaune pour Prime).
- **Internal Padding:** 36px (24px sur mobile) pour les offres, 32px (24px) pour les témoignages, clamp(24px, 3vw, 40px) pour le formulaire.
- **Coches:** carré de 22px masqué en coche, vert profond (jaune sur Prime).

### Inputs / Fields
- **Style:** fond blanc, contour de 2px #8aa2ac, rayon 4px, 12px × 14px, 50px de haut minimum, texte en 17px. Libellé au-dessus en Archivo 700 16px ; « (facultatif) » en graisse 500 encre secondaire.
- **Focus:** contour bleu profond + halo de 3px bleu profond à 20 %.
- **Error:** contour et message en #b3261e, fond #fff7f6, message en 15px sous le champ.
- **Succès:** bandeau de confirmation vert profond sur #e7f5ee, contour de 2px.
- **Case à cocher:** 22px, ligne de 44px de haut.

### Navigation
- **Barre haute:** blanche, collante, 76px (64px sur mobile), filet de 1px en bas. Logo 40px + nom en Archivo 800 22px.
- **Liens:** six entrées dans l'ordre de la page (Pourquoi nous, Services, Témoignages, Offres, Marques, Contact), Archivo 600 16px bleu nuit ; le rayon actif (suivi au défilement) et le survol prennent un soulignement bleu rayon de 3px.
- **Mobile (≤1080px):** bouton Menu à contour de 2px ; menu déroulant en liste Archivo 700 20px séparée par des filets, fermeture à Échap.
- **Barre de progression:** 4px fixe en haut, dégradé du logo.

### Bandeau de rayon (signature)
Signalétique discrète, sans aplat ni chant : un filet supérieur pleine largeur de 4px en bleu, vert ou jaune rayon, puis un libellé en capitales Archivo 700 14px espacé à +0.1em, calé dans le conteneur, dans la variante profonde de la couleur (bleu profond, vert profond, jaune profond #6b5a00 ; jaune rayon sur le bloc contact bleu nuit). Fond transparent : la bande prend le fond de sa section. Elle ouvre chaque section ; elle est décorative pour les lecteurs d'écran, le h2 portant le vrai titre. Son libellé reprend exactement l'entrée du menu correspondante (« Pourquoi nous », « Services », « Témoignages », « Offres », « Marques », « Contact ») : elle oriente, elle n'annonce rien. L'accueil n'a pas de bandeau.

### Chiffres de l'accueil (signature)
Rangée calme de trois chiffres sous le hero, en trois colonnes (une sous 900px), 24px d'écart. Chaque chiffre est posé sous un filet de 1px #d3dedb avec 16px de marge : chiffre en Archivo 800 clamp(30px, 3vw, 40px) à l'encre, souligné à 8px dessous d'un trait de 4px en trame bleu / vert / jaune, puis une courte légende en 17px encre secondaire alignée sur la ligne de base. Au chargement, les soulignements se dessinent une fois de gauche à droite (0,8s, décalés de 100ms) ; rien ne bouge sous mouvement réduit.

### Facing (signature)
Module produit de la gondole et du rail : une vitrine (250px, 220px sur mobile ; fond sol ou blanc) puis un chant de 14px. Dans la gondole des services, l'image est centrée dans sa vitrine avec 20px de marge et ne déborde jamais du cadre ; dans le rail des flacons, les images ont toutes la même largeur et chaque flacon est centré sur son propre axe, calé en bas, posé sur le chant, puis une étiquette blanche avec titre, texte et puces. Les facings sont séparées par 2px de blanc (gondole) ou un filet de 1px (rail des flacons, 168px de large, barrette de couleur produit, pastille jaune « Nouveau »).

### Encadré « en bref »
Phrase de réponse rapide à côté de chaque titre de section : Archivo 600 18px, 14px × 18px, contour de 2px bleu nuit, angles vifs, fond blanc (fond sol sur une section blanche).

### FAQ
Accordéons natifs séparés par des traits de 2px bleu nuit, question en Archivo 700 20px sur 64px minimum, chevron dessiné en traits de 3px qui pivote de 180° en 0,25s. Réponse en encre secondaire limitée à 68ch.

### Dock d'action mobile
Sous 760px seulement : barre fixe en bas, fond blanc, trait supérieur de 2px bleu nuit, marge de zone sûre. Bouton primaire « Audit gratuit » + bouton ghost « Appeler » (affiché seulement si un numéro est configuré). Se masque quand le bloc contact est à l'écran.

### Emplacement « À compléter »
Encadré en tirets de 2px #b08f00, fond #fdf6cf, texte #5a4800 en 15px, rayon 2px ; variante sur fond nuit en tirets jaunes sur fond transparent ; variante superposée en bas de la photo du hero. Il signale un contenu que le client doit fournir et disparaît dès que le contenu existe. C'est un état de chantier, pas un élément décoratif.

## Do's and Don'ts

### Do:
- **Do** garder la page sobre : la signalétique (bandeaux, filets, soulignements) reste discrète et ne concurrence jamais les titres.
- **Do** ouvrir chaque nouvelle section par un bandeau de rayon discret (filet de 4px, libellé en capitales dans la variante profonde) dont le libellé reprend exactement l'entrée du menu.
- **Do** présenter une série de chiffres par trois, en trame bleu / vert / jaune, sous la forme de la rangée de chiffres soulignés de l'accueil.
- **Do** utiliser bleu profond (#0672a6), vert profond (#0f7a52) ou jaune profond (#6b5a00) pour tout petit texte coloré, et pour un texte blanc qui n'est pas en grand et gras.
- **Do** garder tous les chiffres en Archivo, tabulaires dans les chiffres-clés et références.
- **Do** tenir les zones tactiles à 44px minimum et le texte d'interface à 14px minimum.
- **Do** laisser un emplacement « À compléter » visible plutôt qu'inventer un témoignage, un chiffre ou un numéro.
- **Do** désactiver toute animation sous `prefers-reduced-motion: reduce`.

### Don't:
- **Don't** ajouter d'ombre portée, douce ou décalée : changer de plan ou ajouter un contour de 2px.
- **Don't** utiliser le dégradé du logo ailleurs que sur la barre de progression et le soulignement du titre.
- **Don't** mettre du texte blanc sur le jaune.
- **Don't** construire une rangée de cartes identiques titre-texte-bouton façon landing SaaS : une série prend la forme d'une gondole, d'un planogramme ou d'une rangée de chiffres.
- **Don't** passer la page en thème sombre ; le bleu nuit est réservé au bloc contact, à l'offre Prime et au pied de page.
- **Don't** utiliser le libellé du bandeau de rayon comme accroche ou slogan au-dessus du titre : il reprend l'entrée du menu, le h2 dit le reste.
- **Don't** remettre d'aplat de couleur ni de chant sous les bandeaux de rayon, ni de bandeaux dans l'accueil.
- **Don't** arrondir au-delà de 4px.
