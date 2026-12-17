# Site BRIO (Pauline Chappuis)

Site vitrine de **BRIO**, coaching et formation en prise de parole, Nidau / Suisse romande.
Signature : « Une parole qui vous ressemble. »
Pauline n'est pas développeuse : lui parler en français simple, sans jargon, avancer par petites étapes, et ne jamais publier sans sa confirmation.

## Technique
- Site **statique** HTML + CSS + JS simples, sans framework ni compilation.
- Mobile d'abord, accessible (contrastes, textes alternatifs, clavier), texte courant 18 px minimum sur ordinateur.
- Style commun : `assets/css/site.css`, script commun : `assets/js/site.js`.
- Photos web : `assets/photos/pauline-<n>-1000.webp` et `-2000.webp` (versions noir et blanc « -2 » des originaux du dossier `Photos/`). Ne jamais modifier les originaux.
- Logos : `assets/logo/brio-positif.jpg` (fond clair, avec `mix-blend-mode:multiply`) et `brio-negatif.jpg` (fond foncé, avec `mix-blend-mode:screen`). Copies recadrées, dessin inchangé.
- Aperçu local : `ruby .claude/serve.rb` puis http://localhost:8123 (le nom du dossier finit par une espace : le serveur passe par un lien symbolique via `BRIO_ROOT`).
- `gh` est installé dans `~/.local/bin/gh`.
- `.gitignore` : le .docx, `Photos/`, les logos d'origine, les captures, `temoignages.md`, `_directions/` et les outils `.claude/` locaux ne sont jamais publiés (dépôt public).

## Textes
- Source unique : `BRIO_copywriting_site_complet.docx`. **Utiliser les textes tels quels** : ne pas réécrire, résumer ni ajouter de phrases. Toute correction est d'abord proposée à Pauline.
- Rien entre crochets en ligne : si une info manque, masquer l'élément.
- Pas de « — » ni de « · » comme séparateurs affichés : virgule, retour à la ligne ou « / ».
- Ne pas répéter la même info (téléphone, signature…) sur un même écran.
- Témoignages : `temoignages.md` (10 recommandations LinkedIn, mot pour mot, émojis retirés). Coquilles des originaux non corrigées sans accord.

## Direction artistique choisie : C, « Éditorial néo-suisse » (15 décembre 2026)
- Fond gris clair chaud en très léger dégradé `#DAD8D5` → `#ECE7E2`, noir `#111111`, **jaune néon `#FFE600`** en un seul grand aplat par écran.
- Motif : un rond noir posé en bordure de l'aplat jaune (le point du « ! »), parfois une rangée de ronds noirs avec un seul rond jaune.
- Titres : **Archivo élargi** (`font-stretch:125%`), graisse régulière 400. Texte : **Archivo en largeur normale** (choix de Pauline le 15.12.2026, à la place d’Instrument Sans). Polices hébergées dans `assets/fonts/`.
- Photos en noir et blanc, grandes, cadrées de façon asymétrique. La couleur vient des formes, jamais d'une retouche.
- Titres immenses et asymétriques ; superposition et mots coupés **réservés au bandeau d'ouverture**. Tout texte à lire reste parfaitement lisible.
- Jaune : en formes et en touches (aplat, rond, bouton, soulignement), jamais en fond de page entière, jamais en texte sur fond clair. Sur jaune, le texte est noir.
- Une ou deux sections sombres (`#111`) avec le logo négatif (témoignages, pied de page).
- Étiquettes en petites capitales espacées.
- Animation d'arrivée : écran noir, point jaune, la barre du « ! » se dessine, BRIO apparaît, le point devient un grand cercle qui révèle la page. 2,5 s (allongée à la demande de Pauline le 15.12.2026), première visite seulement (localStorage), clic ou Échap pour passer, désactivée avec `prefers-reduced-motion`.
- On évite : le rouge, les dégradés (sauf le léger fond gris), les icônes génériques, les images de banque d'images.

## État au 15 décembre 2026
Les 5 pages sont construites (accueil, coaching, entreprises, à propos, mentions légales). La page Contact a été supprimée à la demande de Pauline : « Contact » dans le menu et tous les boutons d’appel renvoient à la section « On en parle directement ? » de l’accueil (`/#contact`). **En ligne depuis le 15.12.2026**, sur https://www.parleravecbrio.ch depuis le 17.12.2026 (domaine branché, fichier `CNAME` ; dépôt public `paulinechappuis12-stack/paulinechappuis12-stack.github.io`, branche `main`, GitHub Pages). Toute mise en ligne passe par `/publier`, avec l’accord explicite de Pauline.

En attente de Pauline :
- E-mail professionnel (à ajouter dans la section `#contact` de l’accueil, en pied de page et dans les mentions légales).
- Lien Calendly (remplacer les liens `/#contact` des boutons « Réserver mon appel découverte gratuit », ajouter la ligne Calendly du bandeau).
- Nom de domaine (ou « pas encore »).
- Textes complets des témoignages de Johann Aeschlimann et Evan Widmer (voir `temoignages.md`) ; accord sur la correction des coquilles.
- Fichiers de Pauline pour les mentions légales et la politique de confidentialité (le premier jet est en ligne en attendant).
- Mesure des visites : Pauline a choisi **Google Analytics** (nombre de visiteurs), plus Search Console au lancement. Pas de « noindex » (choix de Pauline). Adapter la politique de confidentialité et prévoir l’information sur les cookies.
- Reste à faire avant le lancement officiel : pages mentions légales et politique de confidentialité (fichiers de Pauline), relecture globale des textes, vérification SEO complète.

Mise en ligne (faite le 15.12.2026) :
- Polices hébergées dans `assets/fonts/`, `sitemap.xml`, `robots.txt`, `404.html`, image de partage `assets/og-brio.jpg` (URL absolue), `_config.yml` exclut CLAUDE.md du site.
- Commits signés avec l’adresse anonyme GitHub `369442760+paulinechappuis12-stack@users.noreply.github.com` (ne jamais utiliser l’e-mail personnel de Pauline).
- Sur ce Mac, `core.fsmonitor` est désactivé dans le dépôt (il bloquait git).

## Nom de domaine : www.parleravecbrio.ch (géré chez Infomaniak) : BRANCHÉ le 17.12.2026
À brancher seulement quand Pauline dira que le site est prêt à être publié officiellement. Ce jour-là : brancher le domaine, retirer le « noindex » des pages, puis guider Search Console.
1. Domaine déjà acheté chez Infomaniak.
2. Chez le registraire, zone DNS : quatre enregistrements A vers 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, et un CNAME `www` vers `paulinechappuis12-stack.github.io`.
3. Sur GitHub : Settings > Pages > Custom domain (ou fichier `CNAME` à la racine), puis cocher « Enforce HTTPS » une fois le certificat prêt.
4. Remplacer `https://paulinechappuis12-stack.github.io` par le nouveau domaine dans les balises `og:url`, `og:image`, `canonical` des 5 pages, dans `sitemap.xml`, `robots.txt` et `.claude/build-page.sh`.

Outils : `.claude/build-page.sh` assemble une page intérieure (en-tête + contenu + pied de page). En cas de modification de l'en-tête ou du pied de page, mettre à jour les 5 pages.

## Écarts validés par Pauline par rapport au copy
- Accueil : titre « Un accompagnement adapté à vos enjeux » remplacé par « Deux façons de travailler ensemble » (15.12.2026).
- Accueil : titre « Ils en parlent » remplacé par « La parole est à eux ».
- Accueil : textes mis à jour d’après « Copy_Version 2.docx » (15.12.2026, Pauline n’a modifié que l’accueil ; la v2 fait foi pour l’accueil).
- Typographie : espace insécable avant ? ! : ; » et après « sur toutes les pages (jamais de « ? » seul à la ligne). À respecter pour tout nouveau texte.
- Logo : « prise de parole » retiré du logo (en-tête, pied de page, animation).
- Accueil : titre « Et si on en parlait ? » remplacé par « On en parle directement ? ».
- Accueil : signature « Une parole qui vous ressemble. » retirée du bandeau (reste dans le pied de page).
- Accueil : mises en gras « votre manière de prendre la parole. » et « Il existe la vôtre, et elle peut se travailler. » ; surlignage jaune de « plus claire » et « plus juste ».
