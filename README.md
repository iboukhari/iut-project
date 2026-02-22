# API de Gestion de Bibliothèque de Films

## Présentation du projet

Cette API RESTful a été développée avec Node.js et le framework **Hapi.js**. Elle permet la gestion d'utilisateurs, l'authentification sécurisée via JSON Web Token (JWT), et la gestion d'un catalogue de films intégrant un système de favoris.

Elle se distingue également par l'intégration d'un système d'envoi d'emails asynchrone (via Nodemailer) et l'utilisation d'un Message Broker (**RabbitMQ**) pour décharger le serveur des tâches lourdes en arrière-plan, comme l'export de données.

---

## Fonctionnalités Principales

* ** Utilisateurs :** Création de compte, connexion avec JWT, gestion des rôles (`user` ou `admin`).
* ** Films :** Opérations CRUD complètes (réservées aux administrateurs).
* ** Favoris :** Ajout, suppression et listing des films favoris pour les utilisateurs connectés.
* ** Notifications (Mails) :**

  * Envoi d'un mail de bienvenue à l'inscription.
  * Alerte lors de l'ajout d'un nouveau film (envoyée à tous les utilisateurs).
  * Notification lors de la modification d'un film (envoyée uniquement aux utilisateurs l'ayant en favori).
* ** Export Asynchrone :** Génération d'un export CSV du catalogue de films, traité par RabbitMQ et envoyé en pièce jointe par mail à l'administrateur.

---

## Prérequis

Pour exécuter ce projet localement, assurez-vous de disposer des outils suivants :

* [Node.js](https://nodejs.org/) (version 18 ou supérieure)
* [Docker](https://www.docker.com/) (pour conteneuriser facilement MySQL et RabbitMQ)

---

## Variables d'environnement

Créez un fichier `.env` à la racine du projet (ou dans le dossier `server/`, selon votre configuration) et ajoutez-y les variables suivantes :

```env
# Configuration SMTP (Ethereal est recommandé pour simuler l'envoi de mails)
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=votre_user_ethereal@ethereal.email
SMTP_PASS=votre_mot_de_passe_ethereal
```

---

## Installation et Lancement

**1. Cloner le projet et installer les dépendances :**

```bash
git clone https://github.com/iboukhari/iut-project.git
cd iut-project
npm install
```

**2. Lancer les services via Docker (Base de données MySQL & RabbitMQ) :**

```bash
# Lancement de la base de données MySQL
docker run -d --name mysql-hapi -p 3306:3306 -e MYSQL_ROOT_PASSWORD=hapi -e MYSQL_DATABASE=user mysql:8.0

# Lancement de RabbitMQ (Message Broker)
docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management
```

**3. Exécuter les migrations de la base de données :**

```bash
npx knex migrate:latest --migrations-directory lib/migrations
```

**4. Démarrer l'application :**

```bash
npm start
```

*Le serveur démarrera sur le port 3000 et le consommateur RabbitMQ se mettra en écoute en arrière-plan.*

---

## Utilisation et Documentation (Swagger)

Une fois le serveur démarré, l'interface graphique interactive de l'API (Swagger UI) est accessible ici :

 **[http://localhost:3000/documentation](http://localhost:3000/documentation)**

** Comment tester les routes protégées :**

1. Créez un utilisateur via `POST /user` (ou connectez-vous via `POST /user/login`).
2. Copiez le token JWT renvoyé dans la réponse HTTP.
3. En haut de la page Swagger, cliquez sur le bouton **Authorize**.
4. Saisissez `Bearer VOTRE_TOKEN` (n'oubliez pas l'espace après "Bearer") et validez.
5. Vous pouvez désormais tester toutes les routes sécurisées (films, favoris, export) selon votre niveau de permissions (`user` ou `admin`) !

---

## Tests Unitaires (Bonus)

Ce projet intègre des tests unitaires configurés avec `@hapi/lab` et `@hapi/code`.

Pour exécuter les tests et afficher le rapport de couverture de code (Coverage) :

```bash
npx lab -c
```
