# TP01 Angular — Réponses aux questions de compréhension

## 1. Quel est le chemin suivi par Angular pour afficher votre application, de index.html jusqu’au template de App ?

Le navigateur charge d'abord le fichier `src/index.html`, qui contient la balise `<app-root>`.

Ensuite, `src/main.ts` démarre l'application avec la fonction `bootstrapApplication()`.

Cette fonction charge le composant principal `App` défini dans `src/app/app.ts`.

Enfin, Angular affiche le contenu du template `src/app/app.html` dans la balise `<app-root>`.

## 2. Quelle est la différence entre {{ user().name }} et [alt]="user().name" ? Dans quel cas les deux sont-ils interchangeables ?

`{{ user().name }}` est une interpolation qui permet d'afficher une valeur sous forme de texte dans le HTML.

`[alt]="user().name"` est un property binding qui permet de transmettre une valeur à une propriété HTML, ici la propriété `alt` d'une image.

Les deux peuvent être interchangeables lorsqu'on souhaite afficher une valeur textuelle dans une propriété qui accepte une chaîne de caractères, mais ils ne sont pas identiques dans tous les contextes.

## 3. Pourquoi Angular 22 vous pousse-t-il à stocker l’état dans des signals ? Que se passerait-il si TasksService stockait les tâches dans un simple tableau modifié avec push() ?

Les signals permettent à Angular de détecter automatiquement les changements d'état et de mettre à jour l'affichage.

Dans notre projet, les tâches sont stockées dans un signal :

```ts
private tasks = signal<TaskData[]>(DUMMY_TASKS);
```

Pour ajouter une tâche, on utilise :

```ts
this.tasks.update(tasks => [task, ...tasks]);
```

Si on utilisait un simple tableau modifié avec `push()`, Angular ne disposerait pas du même mécanisme de réactivité. L'affichage pourrait ne pas être actualisé automatiquement.

## 4. Différence entre set() et update() ? Pourquoi update() est-il préférable dans addTask() ?

`set()` remplace directement la valeur actuelle d'un signal.

`update()` permet de calculer une nouvelle valeur à partir de l'ancienne.

Exemples :

```ts
this.tasks.set([]);
```

```ts
this.tasks.update(tasks => [task, ...tasks]);
```

Dans `addTask()`, `update()` est préférable parce qu'il permet d'ajouter une nouvelle tâche sans supprimer les tâches déjà présentes.

## 5. Pourquoi selectedUser dans App est-il un computed plutôt qu’un second signal mis à jour à la main ?

`computed()` permet de calculer automatiquement l'utilisateur sélectionné à partir de son identifiant.

Dans notre projet :

```ts
selectedUser = computed(() =>
  this.users.find(user => user.id === this.selectedUserId())
);
```

Lorsque `selectedUserId` change, `selectedUser` est recalculé automatiquement.

Cela évite de stocker deux informations similaires et de devoir les synchroniser manuellement.

## 6. Expliquez le rôle de track task.id dans @for. Que risquerait-on avec une clé non unique ?

`track task.id` permet à Angular d'identifier chaque tâche de manière unique dans une liste.

Exemple :

```html
@for (task of selectedUserTasks(); track task.id) {
  <li>
    <app-task [task]="task" />
  </li>
}
```

Cela permet à Angular de gérer efficacement les éléments de la liste lors des modifications.

Si plusieurs tâches possèdent le même identifiant, Angular risque de mal identifier les éléments et de produire des erreurs ou un affichage incorrect.

## 7. Dans l’exercice 5.4, l’enfant User ne modifie jamais directement l’état de App. Pourquoi ce sens unique des données (inputs ↓ / outputs ↑) facilite-t-il la maintenance ?

Le composant parent `App` possède et contrôle l'état principal.

- `input()` permet au parent de transmettre des données à l'enfant.
- `output()` permet à l'enfant d'envoyer un événement au parent.

Dans notre projet, le composant `User` utilise :

```ts
user = input.required<UserData>();
select = output<string>();
```

L'enfant signale simplement qu'un utilisateur a été sélectionné. Le parent `App` reçoit cet événement et modifie `selectedUserId`.

Cette organisation facilite la maintenance parce que chaque composant possède une responsabilité claire et que l'état reste centralisé dans le parent.

## 8. Quel est l’intérêt d’avoir déplacé l’état des tâches dans un service plutôt que de le garder dans le composant Tasks ?

Le service permet de centraliser la gestion des tâches dans un seul endroit.

Dans notre projet, `TasksService` permet de :

- Récupérer les tâches d'un utilisateur.
- Ajouter une tâche.
- Terminer une tâche.
- Sauvegarder les tâches dans `localStorage`.

Cela sépare la logique métier de l'affichage et permet de partager les mêmes données entre plusieurs composants.

## 9. Pourquoi a-t-on dû générer le service avec --type=service ?

L'option `--type=service` indique à Angular CLI de générer un fichier dont le nom contient `.service`.

Commande utilisée :

```powershell
ng g s tasks/tasks --type=service --skip-tests
```

Elle permet notamment de générer le fichier :

`tasks.service.ts`

Cette convention facilite l'organisation du projet et permet de reconnaître facilement les fichiers contenant les services.

---

## Conclusion

Ce TP m'a permis de découvrir les bases d'Angular 22 et de réaliser une application de gestion des tâches appelée SimpleTask.

J'ai appris à créer des composants standalone, à utiliser les signals, les inputs et les outputs, à gérer les événements, à créer des services et à sauvegarder les données avec localStorage.

J'ai également appris à compiler une application Angular avec la commande `ng build`.