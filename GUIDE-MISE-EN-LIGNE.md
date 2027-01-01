# Publication du site ÉLEC TAATI

## 1. Tester avant publication
- Décompresser l'archive.
- Ouvrir `index.html` dans un navigateur récent.
- Vérifier les versions FR, EN et FA avec le sélecteur de langue.
- Tester le menu sur un écran étroit et vérifier les sections Services, Méthode, À propos et Contact.
- Vérifier le rendu sur téléphone, tablette et ordinateur.
- Le logo ET est chargé depuis `assets/et-monogram.png` : conserver le dossier `assets` avec le site.

## 2. Publier gratuitement avec GitHub Pages
1. Créer ou ouvrir un compte sur GitHub.
2. Créer un dépôt public, par exemple `elec-taati-site`.
3. Importer **le contenu** du dossier `elec_taati_site` à la racine du dépôt (le fichier `index.html` doit être à la racine).
4. Dans le dépôt, ouvrir **Settings → Pages**.
5. Dans la source de publication, choisir **Deploy from a branch**, puis la branche `main` et le dossier `/ (root)`, et enregistrer.
6. Attendre la publication, puis ouvrir l'adresse affichée dans la section Pages.

## 3. À compléter avant de communiquer l'adresse du site
- Adresse professionnelle complète (la ville Belley seule ne suffit pas pour les mentions légales).
- Identifiants d'entreprise requis (SIREN et inscription RNE, selon la situation).
- Adresse e-mail et moyen de contact.
- Mentions légales complètes, identité et coordonnées de l'hébergeur.
- Politique de confidentialité adaptée au fonctionnement réel du site.
- Conditions de vente / informations consommateurs si le parcours commercial proposé les rend nécessaires.
- Vérifier les textes et prestations dans les trois langues.

## 4. Important — formulaire
Le formulaire actuel est une démonstration front-end. Il affiche un retour à l'écran mais **n'envoie aucun message et ne stocke aucune demande**. Ne pas le présenter comme un canal de commande opérationnel avant de le connecter à un service de formulaire ou à un backend et d'ajouter les informations de confidentialité appropriées.

## 5. Contrôle technique effectué
- Présence de la balise viewport.
- Présence de règles CSS responsive (900 px et 650 px).
- Sélecteur de langue FR / EN / FA présent.
- Logo ET local inclus dans `assets/`.
- Aucune dépendance JavaScript externe détectée dans le HTML.
- Les polices Google Fonts sont chargées en ligne ; leur disponibilité dépend de la connexion internet.
- Ce contrôle est statique : un test visuel réel sur plusieurs appareils et navigateurs reste à effectuer.
