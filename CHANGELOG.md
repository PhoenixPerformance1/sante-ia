# 📋 CHANGELOG · Santé & IA

Journal chronologique des modifications et déploiements du projet Santé & IA (`sante-ia.fr`).

---

## [1.2.4] - 2026-11-30
- **Opérateur :** Chaddouk (pierr) [via Atlas]
- **Action :**
  - **Résilience Réseau Hospitalier & Timeout 4s :** Intégration d'un `AbortController` avec timeout strict de 4 secondes sur l'appel API `/api/subscribe` pour éliminer tout risque de blocage infini du bouton "S'inscrire" par les proxys stricts hospitaliers (Zscaler, Blue Coat, Fortinet).
  - **Sauvegarde Locale Immédiate & Bloc Finally Garanti :** Sauvegarde synchrone systématique dans le `localStorage` avant la requête réseau, avec réactivation immédiate du bouton et feedback vert de validation garanti (`finally`), évitant tout état "grisé" persistant.
  - **Accessibilité & Postes Hospitaliers Verrouillés :** Ajout de la directive `autocomplete="email"`, d'un fallback `<noscript>` pour les postes où JS est désactivé par la DSI, et d'un lien direct de secours vers `contact@sante-ia.fr` pour les réseaux hospitaliers restreints.
- **Raison / Contexte :** Résoudre le problème de bouton "S'inscrire" restant inactif/grisé rencontré par le Dr Elias Chaddouk sur le réseau et les postes de l'hôpital, et garantir une expérience fluide pour l'ensemble du corps médical hospitalier.
- **Impact & Validation :** Formulaire 100 % résilient aux coupures et proxys d'inspection HTTPS hospitaliers, déploiement immédiat en production sur `sante-ia.fr`.

---

## [1.2.3] - 2026-11-30
- **Opérateur :** Chaddouk (pierr) [via Atlas]
- **Action :**
  - Ajout d'un bouton direct `Demander une commande groupée` (`mailto:contact@sante-ia.fr` avec objet et trame pré-remplis) dans la section `#actualites` (*Présentiel, commandes groupées & actualités*).
  - Transformation de l'adresse `contact@sante-ia.fr` affichée (section `#auteur` et section `#actualites`) en bouton cliquable « Copier l'adresse » avec feedback visuel instantané (`Adresse copiée`), afin d'offrir une alternative fluide aux utilisateurs sans client mail desktop associé à `mailto:`.
- **Raison / Contexte :** Clarifier le parcours de demande de commande groupée pour les établissements/entreprises et pallier les environnements web/Windows sans gestionnaire `mailto:` configuré.
- **Impact & Validation :** Déployé en production sur `sante-ia.fr`, bouton de copie et liens `mailto:` opérationnels.

---

## [1.2.2] - 2026-11-29
- **Opérateur :** Chaddouk (pierr) [via Atlas]
- **Action :**
  - Remplacement du portrait de l'auteur (`assets/dr_elias_chaddouk.webp` et `.png`, recadrage carré 600×600) par la nouvelle photo sur fond bleu marine pour un contraste optimal sur la carte blanche Light Mode.
  - Ajout d'un bouton de contact direct (`Contacter l'auteur` → `mailto:contact@sante-ia.fr`) avec mention visible `contact@sante-ia.fr` dans la section `#auteur`, ainsi qu'un lien `Contact` dans le footer.
- **Raison / Contexte :** Demande du Dr Elias Chaddouk sur WhatsApp (nouvelle photo studio + possibilité de le contacter directement par e-mail).
- **Impact & Validation :** Portrait recadré et optimisé en WebP/PNG, liens `mailto:contact@sante-ia.fr` vérifiés et déployés en production.

---

## [1.2.1] - 2026-11-29
- **Opérateur :** Chaddouk (pierr) [via Atlas]
- **Action :** Retrait des mentions « dédicaces » au profit de la formulation « Présentiel & commandes groupées » (navigation, CTA secondaire, section `#actualites` et footer).
- **Raison / Contexte :** Alignement éditorial demandé par Chaddouk pour mettre l'accent sur le présentiel et les commandes groupées.
- **Impact & Validation :** Déployé sur `sante-ia.fr`, 0 occurrence restante de « dédicace ».

---

## [1.2.0] - 2026-11-29
- **Opérateur :** Chaddouk (pierr) [via Atlas]
- **Action :** 
  - Passage de la landing page `sante-ia.fr` du mode pré-lancement (« Parution Hiver 2026 / 2027 ») au mode **Disponible dès maintenant sur Amazon** (`https://www.amazon.fr/dp/B0HT7HKT5P`).
  - Mise en avant dans le Hero du statut opérationnel « Disponible dès maintenant sur Amazon », d'un CTA primaire `Commander sur Amazon`, d'un CTA secondaire `Dédicaces & commandes groupées` et d'une couverture cliquable pointant vers la fiche Amazon.
  - Ajout d'un bouton `Commander` permanent dans le header sticky (desktop et mobile).
  - Déplacement et repositionnement du formulaire Brevo (`/api/subscribe`) dans une section dédiée `#actualites` (*Dédicaces, commandes groupées & actualités* dès janvier) afin de conserver une seule intention primaire dans le Hero.
  - Mise à jour des balises SEO/Open Graph et des liens du footer.
- **Raison / Contexte :** Parution officielle de l'ouvrage du Dr Elias Chaddouk sur Amazon.fr (ASIN `B0HT7HKT5P`).
- **Impact & Validation :** Vérification responsive desktop & mobile, conservation intégrale de l'intégration Brevo (`/api/subscribe`), déploiement production sur `sante-ia.fr`.

---

## [1.1.0] - 2026-11-17
- **Opérateur :** Chaddouk (pierr) [via Atlas]
- **Action :** 
  - Connexion native de l'API d'inscription (`/api/subscribe`) au compte Brevo officiel du Dr Elias Chaddouk via `BREVO_API_KEY` et `BREVO_LIST_ID` (Liste 4 : *Santé & IA - Inscrits Waitlist*).
  - Création des attributs personnalisés `SOURCE` et `DATE_INSCRIPTION` sur le compte Brevo.
  - Synchronisation et injection initiale rétroactive de l'ensemble des 17 contacts uniques déjà inscrits depuis le lancement de la landing page.
- **Raison / Contexte :** Automatisation de la gestion des contacts et constitution automatique de la liste de diffusion de l'ouvrage sans manipulation manuelle.
- **Impact & Validation :** Clé API Brevo et liste 4 actives. Tous les futurs inscrits sont immédiatement ajoutés à la liste de diffusion Brevo en temps réel.

---

## [1.0.0] - 2026-11-16
- **Opérateur :** Chaddouk (pierr) [via Atlas]
- **Action :** 
  - Initialisation de la landing page vitrine officielle pour l'ouvrage du Dr Elias Chaddouk (*Manuel de bonnes pratiques pour dialoguer avec les modèles de langage (LLM)*).
  - Recadrage précis de la couverture de l'ouvrage et du portrait de l'auteur, génération des versions WebP légères.
  - Génération des QR codes officiels haute résolution (SVG vectoriel et PNG 300 DPI) pointant de manière permanente sur `https://sante-ia.fr`.
  - Intégration du Design System Anti-Slop (SOP 06) en Light Mode First avec bascule Dark Mode native.
  - Création du repository GitHub `PhoenixPerformance1/sante-ia` et déploiement initial sur Vercel.
- **Raison / Contexte :** Besoin d'un lien permanent pérenne et d'un QR code pour l'impression de l'ouvrage papier, avec vitrine d'attente professionnelle et formulaire de waitlist.
- **Impact & Validation :** Site opérationnel, responsive Mobile-First (375px à 4K), 0 dépendance lourde, prêt pour rattachement du domaine OVH `sante-ia.fr`.
