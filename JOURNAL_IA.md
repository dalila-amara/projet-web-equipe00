# Journal d'utilisation de l'IA

## 1. Structure de la page contact
- Demande : j'ai demandé à ChatGPT un exemple de formulaire avec label et input.
- Gardé : la structure label / input / span d'erreur.
- Corrigé : l'IA utilisait des div sans label ; j'ai ajouté les label pour l'accessibilité, parce que le cahier des charges l'exige.

## 2. Fonction verifierTelephone
- Demande : une expression régulière pour un numéro tunisien.
- Gardé : /^[0-9]{8}$/.
- Refusé : la version avec le préfixe +216, car le cahier des charges demande exactement 8 chiffres.

## 3. Grille de la galerie
- Demande : comment faire une galerie responsive sans framework.
- Gardé : grid-template-columns avec repeat(auto-fit, minmax()).
- Modifié : la taille minimale (220px au lieu de 300px), parce que les images étaient trop grandes sur mobile.
