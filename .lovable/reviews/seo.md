# Analyse SEO de PTITCLAP

Analyse du 23 décembre 2026, sur le site public https://www.ptitclap.com et les contrôles SEO du projet. Aucune modification du site n’a été effectuée.

## Priorité : fiabiliser l’accès au domaine

Deux vérifications publiques ont rencontré un certificat HTTPS non valable pour www.ptitclap.com. Le contrôle du domaine confirme que ce nom pointe vers deux adresses : 185.158.133.1 (attendue par Lovable) et 213.186.33.40 (en trop). Cela peut envoyer une partie des visiteurs vers un autre serveur et provoquer des erreurs d’accès sécurisé.

Chez votre fournisseur DNS, supprimer uniquement l’entrée A de www.ptitclap.com vers 213.186.33.40, et conserver celle vers 185.158.133.1. L’entrée en trop peut être présentée comme une redirection ou un parking. Ensuite, vérifier de nouveau l’accès HTTPS. Cette intervention externe n’est pas couverte par le bouton de correction des contrôles ci-dessous.

## Contrôles SEO automatiques

**1 contrôle en échec sur 8 contrôles actuels.** Les intitulés et les valeurs ci-dessous sont conservés tels que le scanner les fournit. « failing » signifie en échec, « passing » signifie validé, et « low » signifie de faible gravité.

| Finding | Level | State |
| --- | --- | --- |
| Add a sitemap | low | failing |
| Home page is reachable | low | passing |
| Search engines see your fully-rendered pages | low | passing |
| Crawler rules look good | low | passing |
| Page basics are set | low | passing |
| Site icon is set up for search | low | passing |
| Home page search metadata is set | low | passing |
| Social preview basics are set | low | passing |

Ces contrôles ne prouvent pas que Google a indexé le site. Un résultat positif d’accès à l’accueil n’exclut pas l’erreur HTTPS intermittente observée sur le domaine.

## Autres améliorations à prévoir

Le document HTML publié déclare l’anglais alors que l’accueil est en français. Il faut déclarer le français par défaut et adapter la langue lors du passage en anglais.

Le titre actuel est « Festival Ptit Clap ». Un titre plus explicite, comme « PTITCLAP — Festival de courts-métrages à Levallois », renforcerait la cohérence du nom officiel et préciserait le sujet et le lieu. C’est une proposition de texte, pas une modification réalisée.

Le document HTML public ne comporte pas d’adresse canonique, qui indique aux moteurs l’adresse de référence. Cette information serait utile avec les différentes variantes de votre domaine. Les titres et descriptions propres aux archives restent également à examiner page par page ; les contrôles terminés portent principalement sur l’accueil.

Une adresse inexistante testée renvoie un statut HTTP 200 au lieu de 404. Il faut examiner le traitement des pages introuvables pour éviter que les moteurs prennent ces adresses pour de vraies pages.

Le HTML ordinaire sert très peu de contenu sans JavaScript, mais la version Markdown contient bien le texte du site, et le scanner confirme le pré-rendu Lovable pour les moteurs reconnus. Ce n’est donc pas la preuve d’un blocage de Google. Un rendu côté serveur reste une amélioration facultative pour les autres lecteurs et les informations spécifiques à chaque page.

## Visibilité et limites

Aucun compte Google Search Console n’est accessible ici. Je ne peux donc pas confirmer l’indexation, les erreurs d’exploration de Google, les clics réels ou l’évolution des positions.

Semrush, sur sa base française, relève 3 mots-clés et estime le trafic naturel à 2 visites par mois. Ce chiffre est une estimation, pas une mesure de fréquentation. L’expression « gustave linette » est indiquée en position 6 pour l’archive 2025 : les archives peuvent donc constituer un axe de visibilité à développer, sans que cela établisse l’état actuel de toutes les pages dans Google.

Les performances mobiles et la vitesse n’ont pas été mesurées dans cette analyse. Aucun diagnostic de lenteur ne peut être conclu ici.

## Ordre recommandé

1. Corriger l’entrée DNS en trop et vérifier l’accès HTTPS.
2. Corriger le contrôle SEO en échec, puis examiner la langue, les adresses de référence et les informations propres aux pages principales et aux archives.
3. Relier Google Search Console pour contrôler les pages indexées et mesurer les recherches et clics réels.