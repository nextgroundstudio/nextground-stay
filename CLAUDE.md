# Next Ground Stay — consignes pour Claude

Site de réservation directe de Next Ground Stay : un appartement d'une chambre à Misty Springs, Westlands Road, Nairobi. Gestion : Amanda et Lysiane. Société : Djo & Don Management Limited.
Production : https://nextground-stay.netlify.app (FR/EN, prix en USD/EUR/KES).

Répondre en français, de façon concise. Vouvoyer Lysiane.

## Règles absolues

- **Ne jamais publier le code d'accès de l'appartement ni le mot de passe Wi-Fi** : ni sur le site, ni dans un imprimé. Ils sont envoyés par WhatsApp. Avant chaque mise en production, vérifier que le site construit n'en contient pas.
- **Branches** : tout se fait sur `preprod`. `main` (production) ne bouge que sur un **GO explicite** de Lysiane (« GO », « Publie en prod »), ou à une date planifiée. Les crédits Netlify sont limités : on regroupe les changements.
- **Ne pas retoucher le logo** sans décision validée et consignée.
- **Direction visuelle** : « Pas de superflu. Clarté et minimalisme. Haut de gamme. » Pas de filet ni de ligne décorative (testés et refusés).
- Le nom « Amani » n'apparaît que sur le site. Ni Airbnb, ni Booking, ni les imprimés ne nomment le logement. Le site ne cite jamais de plateforme (ni dans les avis, ni ailleurs).

## Automatismes de Lysiane

### « Nouvel avis » + capture d'écran
1. Lire dans la capture : le prénom (tel qu'affiché sur la fiche du voyageur, même si ce n'est pas un vrai prénom, par exemple « Freelance »), le texte, les dates du séjour.
2. Ajouter l'avis **en première position** de `home.reviews.items` dans `src/_data/home.js` :
   ```js
   {
     name: "Prénom",
     lang: "en",            // langue d'origine du texte
     text: "Texte d'origine",
     textFr: "Traduction française",   // ou textEn si l'avis est en français
     meta: { en: "Stayed 3 nights · Nov. 2026", fr: "Séjour de 3 nuits · nov. 2026" },
   },
   ```
   - Nombre de **nuits** calculé à partir des dates (28–30 nov. = 2 nuits). Mois et année de fin de séjour.
   - Le texte d'origine reste tel quel ; seules les fautes de frappe évidentes et les majuscules peuvent être corrigées, sans changer le sens (le signaler).
   - Traduction fidèle, sobre, sans marquer le genre quand on ne le connaît pas.
   - Le site affiche « Traduit de… » et coupe les avis longs à 8 lignes (« Lire la suite ») automatiquement. Le compteur (« 5.0 · N avis ») se met à jour seul.
3. `npm run build`, vérifier l'ordre des avis dans `_site/index.html` et `_site/fr/index.html`.
4. Commit sur `preprod`, push.
5. Répondre en résumant (ordre, durée affichée, traduction) et **attendre le GO explicite** avant la production.

### « GO » / « Publie en prod »
1. Sur `preprod` à jour : build propre (`rm -rf _site && npm run build`).
2. Vérifications :
   - le build passe ;
   - aucun lien interne cassé ;
   - les pages légales contiennent leurs paragraphes (booking-terms, legal, privacy, en FR et EN) ;
   - aucun code d'accès ni mot de passe Wi-Fi dans `_site`.
3. Déployer par fast-forward :
   ```
   git checkout main && git reset --hard origin/main && git merge --ff-only origin/preprod && git push origin main && git checkout preprod
   ```
4. Confirmer : en ligne d'ici 1 à 2 minutes (Netlify reconstruit).

### Commits
Auteur « Next Ground Stay ». Messages en français, courts, décrivant le changement.

## Technique

- **Eleventy 3** + Nunjucks. Build : `npm run build` → `_site`. Netlify (`netlify.toml`), Node 22.
- **Données** (`src/_data`) :
  - `site.js` : devises (`USD`, `EUR`, `KES`), tarifs, horaires ;
  - `i18n.js` : textes FR/EN, FAQ ;
  - `legal.js` : mentions, confidentialité, conditions de réservation (`terms`), règlement intérieur (`houseRules`) ;
  - `home.js` : avis, quartier ;
  - `routes.js`, `langs.js`, `legalPages.js`.
- **Filtres** : `fill`, `loc` (valeur `{en, fr}` → langue courante), `money`, `fingerprint` (empreinte SHA-256 du règlement intérieur, 16 caractères).
- **Netlify** : formulaires `booking` et `house-rules`, fonction `/api/availability` (iCal), redirection `/sign` selon la langue (page de signature cachée du règlement intérieur).
- **Piège connu** : dans `legal.njk`, tester `para.text` et non `para.link` (les chaînes ont une méthode native `.link()`, ce qui vidait les pages légales).
- **Règlement intérieur** : version `2026-10-19`, empreintes FR `e845f0d8bf7ea637`, EN `6cfdeb7d1ac81850`. Toute modification de son texte change l'empreinte. Ne pas le modifier sans demande.

## Offre et conditions en ligne

- 1 chambre, 58 m², 8e étage, balcon privé, 2 voyageurs max. Arrivée 15 h, départ 11 h. Séjour minimum 2 nuits.
- À partir de 70 $ / 60 € / 8 720 KSh la nuit, tarif direct. −20 % dès 30 nuits.
- Paiement par M-Pesa ou virement, **en dollars ou en shillings kényans** (plus en euros ; le sélecteur garde l'euro à titre indicatif).
- Acompte (« advance payment » en anglais) : 50 % du séjour sous un mois ; 50 % d'un mois dès 30 jours, puis chaque mois en deux fois (50 % en début de mois, solde le 28).
- **Dépôt de garantie** (« security deposit »), réservations directes uniquement : aucun sous 6 mois ; ½ mois de 6 à 11 mois ; 1 mois dès 12 mois. Versé avant l'arrivée, encaissé et restitué dans la même devise, sous 48 h après le départ, déduction faite des dommages constatés. Usure normale jamais retenue. (Décision du 29 nov. 2026.)
- Arrivée anticipée / départ tardif : 10 $ par heure entamée, sur demande, selon disponibilité, chacun plafonné au prix d'une nuit payée.
- Annulation : gratuite à plus de 72 h ; 50 % dû entre 72 et 24 h ; 75 % à moins de 24 h.

## Ton

Précis, direct, soigné. Pas de superlatifs ni de vocabulaire du luxe creux (écrin, havre de paix…), pas d'anglicismes familiers. Adjectifs d'ambiance rares, prouvés par une photo. Tagline toujours en anglais : « The right place, simply. »
