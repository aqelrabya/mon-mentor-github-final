
import { Lesson } from './types';

export const LESSONS: Lesson[] = [
  {
    id: 'intro',
    title: 'Introduction à Git & GitHub',
    description: 'Comprendre les bases du versioning et la différence entre Git et GitHub.',
    icon: 'fa-rocket',
    content: `
# Git vs GitHub : La vérité d'expert

Tu as posé une excellente question sur la nécessité de ces outils. Voici la réalité du terrain :

### 1. Peut-on versionner sans Git ?
Techniquement, oui. Tu pourrais copier-coller tes dossiers manuellement. Mais c'est **dangereux** et **inefficace**. Git automatise ce processus. C'est le standard mondial. Ne pas utiliser Git en 2025, c'est comme être un écrivain qui n'utilise pas la fonction "Enregistrer" de son logiciel.

### 2. Est-on obligé d'utiliser GitHub pour ne pas perdre son code ?
Pas uniquement. GitHub est le leader, mais il existe des alternatives comme **GitLab** ou **Bitbucket**. 
L'important est d'avoir un **"Remote"** (un serveur distant). 

**Le risque réel :**
Si tu utilises Git uniquement sur ton PC :
- Tu as l'historique de tes versions. ✅
- Si ton disque dur lâche, tu perds TOUT (ton code + ton historique). ❌

Si tu utilises Git + GitHub :
- Tu as l'historique. ✅
- Si ton PC lâche, tu fais \`git clone\` sur un nouvel ordi et tu récupères tout en 30 secondes. ✅

### L'Analogie de la Sauvegarde
- **Git** est comme le bouton "Enregistrer" de ton jeu vidéo.
- **GitHub** est comme le "Cloud Save" (PS Plus, Xbox Live, Steam Cloud). Tu peux changer de console et retrouver ta partie là où tu l'as laissée.

### Est-ce qu'on travaille forcément seul sans GitHub ?
On peut collaborer par clé USB ou email, mais c'est le moyen le plus rapide de créer des conflits de code insolubles. GitHub centralise le travail de l'équipe pour que tout le monde ait la même version du projet en temps réel.
    `
  },
  {
    id: 'setup',
    title: 'Configuration Initiale',
    description: 'Installer Git et configurer ton identité.',
    icon: 'fa-cog',
    commands: [
      'git --version',
      'git config --global user.name "Ton Nom"',
      'git config --global user.email "email@exemple.com"'
    ],
    content: `
# Préparer ton environnement

Pour commencer, tu dois dire à Git qui tu es. Ces informations seront attachées à chaque modification que tu feras.

### Installation
Télécharge Git sur [git-scm.com](https://git-scm.com/). Une fois installé, ouvre ton terminal.

### Configuration
Exécute les commandes ci-contre pour configurer ton nom et ton email. C'est crucial pour que GitHub sache que c'est TOI l'auteur du code.
    `
  },
  {
    id: 'repo',
    title: 'Ton premier Dépôt',
    description: 'Apprendre à créer et cloner des projets.',
    icon: 'fa-folder-open',
    commands: [
      'git init',
      'git clone https://github.com/utilisateur/projet.git'
    ],
    content: `
# Qu'est-ce qu'un "Dépôt" (Repository) ?

Un dépôt (ou "repo") est simplement le dossier qui contient ton projet et tout son historique de modifications.

### Créer un dépôt local
Si tu as déjà un dossier sur ton PC et que tu veux que Git commence à le suivre :
\`git init\`

### Cloner un dépôt existant
Si tu veux copier un projet depuis GitHub sur ton PC :
\`git clone <url_du_projet>\`
    `
  },
  {
    id: 'workflow',
    title: 'Le Workflow de Base',
    description: 'Add, Commit, Push : Le trio magique.',
    icon: 'fa-sync',
    commands: [
      'git status',
      'git add index.html',
      'git commit -m "Ajout de la page d\'accueil"',
      'git push origin main'
    ],
    content: `
# Le cycle de vie Git

Pour sauvegarder tes changements sur GitHub, tu suiv généralement ces étapes :

1. **Modifications** : Tu modifies tes fichiers.
2. **Staging Area (\`git add\`)** : Tu sélectionnes les fichiers que tu veux sauvegarder. C'est comme préparer un colis.
3. **Commit (\`git commit\`)** : Tu scelles le colis avec un message explicatif. C'est un point de sauvegarde permanent.
4. **Push (\`git push\`)** : Tu envoies le colis sur les serveurs de GitHub.
    `
  },
  {
    id: 'collaboration',
    title: 'Travailler en équipe',
    description: 'Branches, Pull Requests et Forks.',
    icon: 'fa-users',
    commands: [
      'git checkout -b ma-nouvelle-feature',
      'git merge ma-nouvelle-feature'
    ],
    content: `
# Collaboration sans conflits

L'un des plus grands pouvoirs de Git est le système de **Branches**.

Imagine que la branche \`main\` est le tronc de ton arbre (le code de production stable).
Si tu veux tester une nouvelle idée sans casser le tronc, tu crées une branche (un rameau).

### Pull Request (PR)
Une fois que ton travail sur ta branche est fini, tu demandes aux autres de vérifier ton code avant de le fusionner dans le tronc principal. C'est la **Pull Request**.
    `
  },
  {
    id: 'export',
    title: 'Exporter & Déployer',
    description: 'Sortir l\'application de Google AI Studio.',
    icon: 'fa-file-export',
    commands: [
      'npm create vite@latest mon-app-github -- --template react-ts',
      'npm install @google/genai',
      'echo "VITE_API_KEY=votre_cle" > .env',
      'echo "node_modules\n.env" > .gitignore'
    ],
    content: `
# Comment exploiter cette app séparément ?

Bravo ! Tu es prêt à faire voler cette application de tes propres ailes. Voici comment la sortir de l'environnement de test :

### 1. Pourquoi une Clé API est nécessaire ?
À l'intérieur d'AI Studio, la clé est fournie. Dehors, tu dois avoir ta propre "signature". C'est comme un pass pour accéder aux serveurs de Google. 
**Récupère ta clé ici :** [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

### 2. Sécurité Maximale : Le .gitignore
C'est ici que tu deviens un vrai pro GitHub. **NE JAMAIS** publier ta clé API sur GitHub.
- Crée un fichier nommé \`.env\` pour stocker ta clé localement.
- Crée un fichier nommé \`.gitignore\` et écris \`.env\` à l'intérieur.
- Git ignorera ce fichier et ne l'enverra jamais sur le serveur public.

### 3. Étapes Techniques
1. **Node.js** : Installe-le sur ton PC.
2. **Vite** : Crée ton projet avec \`npm create vite@latest\`.
3. **Copie le code** : Transfère les fichiers \`App.tsx\`, \`constants.ts\`, etc.
4. **Déploiement** : Utilise **Vercel** ou **Netlify**. Ils ont une option "Environment Variables" pour coller ta clé API en toute sécurité sans qu'elle soit dans le code.

**Tu as maintenant un vrai projet GitHub sécurisé et professionnel !**
    `
  }
];
