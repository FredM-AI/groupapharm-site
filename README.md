# Groupapharm — V2

Refonte du site vitrine Groupapharm, direction « Le linéaire d'officine » : le site est rangé comme un rayon bien implanté. Chaque section s'ouvre sur un bandeau de rayon discret, dont le libellé reprend celui du menu. Les couleurs du logo (bleu #0798d5, vert #159b68, jaune #e7c917) sont conservées.

Site statique, sans framework ni build.

## Avant la mise en ligne

1. **`assets/config.js`**
   - `phone` : numéro de téléphone. Il s'affiche dans le contact et dans la barre mobile « Appeler ».
   - `web3formsKey` : clé gratuite à créer sur <https://web3forms.com> avec l'adresse `gestion@groupapharm.fr`. Sans clé, le formulaire ouvre la messagerie du visiteur (solution de secours).
2. **Emplacements « À compléter »** : ils sont encadrés en pointillés jaunes et visibles exprès. Rechercher `data-todo` dans `index.html` et `mentions-legales.html` :
   - photos et noms d'officine des témoins ;
   - déroulé exact de l'adhésion (étapes 2 et 3) ;
   - réponse « grossiste-répartiteur » de la FAQ ;
   - photo d'accueil (actuellement une photo d'illustration) ;
   - informations légales (éditeur, directeur de publication, hébergeur, conservation des données).

## Structure

- `index.html` : accueil, Pourquoi nous (5 engagements), Services, Témoignages, Offres (Groupapharm / Prime, adhésion en 3 étapes, FAQ), Marques (Doliderm et partenaires), Contact.
- `mentions-legales.html` : mentions légales et données personnelles.
- `assets/site.css` : styles. Les couleurs et réglages sont au début du fichier (`:root`).
- `assets/site.js` : menu, barre de progression, gamme Doliderm, formulaire (validation, envoi Web3Forms, confirmation, erreur).
- `assets/fonts/` : Archivo (titres) et Atkinson Hyperlegible Next (texte, conçue pour la lisibilité), auto-hébergées, licence SIL OFL.
- `assets/img/` : images reprises du site d'origine. Chaque image a un fichier `.json` qui indique sa provenance.
- `docs/` : `PRODUCT.md` (cible, positionnement, contenus à fournir) et `DESIGN.md` (couleurs, typographie, composants et règles de la charte). Ces notes de travail ne sont pas liées depuis le site.

Aucun cookie, aucun appel à un service tiers au chargement. Seul l'envoi du formulaire contacte Web3Forms.

## Tester en local

```powershell
python -m http.server 8082
```

Puis ouvrir http://localhost:8082.

## Déployer

Publier le dossier tel quel (Cloudflare Pages, Netlify, ou FTP vers `www/` chez OVHcloud), sans commande de build.
