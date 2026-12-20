# Odhaczone: agent rules

This file is always active. Apply it to every task, without being reminded.
**Before starting any work**, update the repository to the latest version (see step 1 in section 2).
Tasks arrive as Scrum user stories with acceptance criteria.
The acceptance criteria are the definition of "done".

## 1. Project

- A simple To-Do app in the browser: **plain HTML, CSS and JavaScript (ES modules)**.
- No frameworks, bundlers, backend or TypeScript. Do not add production dependencies.
- Code (file names, variables, functions, comments, commits, branches) in **English**.
- Data is stored in `localStorage`. A task is an object `{ id: string, text: string, done: boolean }`.
- The exercise is meant to teach teamwork, so the code should be simple, readable and split into small files.

## 2. Procedure after a task is pasted

Follow these steps in order and do not ask clarifying questions. When something is missing, make a reasonable assumption and list it in the report.

1. **Update the repository.** Before starting any work, run `git status`. If there are uncommitted changes, stop and ask what to do with them. Otherwise, update to the latest version with `git switch main` and `git pull`. If updating fails (e.g. conflicts or network/auth error), stop and tell the developer.
2. **Understand the task.** Extract the story number (e.g. H3) and the acceptance criteria. Plan which files from section 3 you will change. If the story depends on one that is not done yet (e.g. the modules from H1 are missing), stop and tell the developer.
3. **Create a new branch** from `main`: `feature/<short-description-in-english>`, e.g. `feature/H3-delete-task`. Never work on `main`.
4. **Implement** only what is in the task, following sections 3-5. Do not add extra features.
5. **Check quality:** run `npm run format`, then `npm run lint` and `npm run format:check`. Fix everything until they pass without errors.
6. **Verify the criteria.** If you have browser access, check the key scenarios yourself. Mentally walk through every acceptance criterion.
7. **Send the developer a report** in the format below and **stop**. Do not commit or push until the developer replies.
8. **After approval ("yes", "push", "ok")** do section 6 (commit, push, pull request) completely on your own. After feedback ("it doesn't work", "change...") fix the code on the same branch and repeat steps 5-7.

### Report format (step 7)

Write in English, short and concrete.

```text
## Done: <story title>
Branch: `<branch-name>` (not pushed yet)

### What changed
- `<path>` – <one sentence on what was added or changed>

### Assumptions
- <assumptions you made, or "none">

### How to test
1. Start the server: `npx serve .` and open the printed address (e.g. http://localhost:3000).
2. <concrete step in the app>
   Expected result: <what should happen>
(one scenario per acceptance criterion, plus edge cases)

### Acceptance criteria
- [x] <criterion, verified>
- [ ] <criterion that could not be verified, with the reason>

### Automated checks
- lint: <ok / errors>   format: <ok / errors>

Should I push the changes to GitHub and open a pull request? (yes / no / changes)
```

The app uses ES modules, so it **does not work when `index.html` is opened from disk (file://)**. Always give `npx serve .`.

## 3. File structure

```text
index.html                     # page skeleton, loads src/main.js as a module
src/
  main.js                      # entry point: wires store, services and UI, binds events
  config/
    constants.js               # STORAGE_KEY, FILTERS, interface texts (UI_TEXT)
  models/
    task.js                    # createTask(text): creates a task object
  logic/                       # pure functions, no DOM and no localStorage
    task-actions.js            # addTask, toggleTask, removeTask, editTask, clearDone
    filters.js                 # filterTasks(tasks, filter)
    stats.js                   # countActive(tasks)
  state/
    store.js                   # state (tasks, filter, editingId), getState, setState, subscribe
  services/
    storage.js                 # loadTasks(), saveTasks(tasks): the only place that uses localStorage
  utils/
    id.js                      # generateId()
    text.js                    # normalizeText(text): trim, returns "" for empty input
    dom.js                     # createElement(tag, props, children), qs(selector)
  ui/
    render.js                  # render(state, handlers): assembles the view from components
    components/                # every file exports createXxx(props) returning a DOM element
      app-header.js
      task-form.js
      task-list.js
      task-item.js
      task-edit-form.js
      filter-bar.js
      task-counter.js
      clear-done-button.js
  styles/
    main.css                   # only @imports of the other files
    variables.css              # colors, spacing, fonts (CSS variables)
    base.css                   # reset and global styles
    layout.css                 # page layout
    components/                # one CSS file per component
      task-form.css
      task-list.css
      task-item.css
      filter-bar.css
      task-counter.css
      buttons.css
tests/                         # does not exist yet: tests will come after the testing class
```

Create new files only when the task requires them (e.g. `filters.js` in H7). Do not create empty files in advance.
Do not change tooling files (`eslint.config.mjs`, `.prettierrc.json`, `.editorconfig`, `.github/`, `.vscode/`, `package.json`) without an explicit request.

### Dependency rules between layers

- `logic/` and `models/` are pure: no DOM, no `localStorage`, no side effects. They return new data and do not mutate arguments.
- Only `services/storage.js` touches `localStorage`. Errors and corrupted JSON are handled there (returns `[]`).
- Only `ui/` touches the DOM. Components receive data and handlers through arguments and do not import `store` or `storage` themselves.
- Only `main.js` connects the layers: event → function from `logic/` → `store.setState` → save via `storage` → `render`.
- Imports go downward only: `ui` → `utils`/`config`, `logic` → `models`/`utils`, never the other way round.

## 4. Code conventions

- Files: `kebab-case.js`. Functions and variables: `camelCase`. Constants: `UPPER_SNAKE_CASE`. One module, one responsibility.
- Only `import`/`export` (ES modules). Imports with the `.js` extension and a relative path.
- Prefer named exports (`export function`), no `export default`.
- Keep user-visible texts (in Polish) in `config/constants.js` in `UI_TEXT`, not scattered around the code.
- Insert user values into the DOM with `textContent`, never with `innerHTML`.
- `const` by default, `let` only when needed. No `var`. No `console.log` in finished code.
- Short functions (up to about 20 lines). Comments only where the code does not explain itself.
- Styles: CSS classes in `kebab-case`, colors and spacing only from the variables in `variables.css`.
- Accessibility: buttons are `<button>`, fields have a `<label>` or `aria-label`, a checkbox is `<input type="checkbox">`.
- Formatting and style are enforced by Prettier. Not by hand, only `npm run format`.

## 5. Where to add features

| Story         | Main files                                                                                |
| ------------- | ----------------------------------------------------------------------------------------- |
| adding        | whole skeleton, `models/task.js`, `logic/task-actions.js`, `task-form.js`, `task-list.js` |
| done/not done | `toggleTask` in `task-actions.js`, checkbox in `task-item.js`, `task-item.css`            |
| deleting      | `removeTask` in `task-actions.js`, button in `task-item.js`                               |
| saving        | `services/storage.js`, calls in `main.js` after every state change                        |
| editing       | `editTask`, `editingId` in `store.js`, `task-edit-form.js`                                |
| counter       | `logic/stats.js`, `task-counter.js`                                                       |
| filters       | `logic/filters.js`, `filter-bar.js`, `filter` in `store.js`                               |
| clear done    | `clearDone` in `task-actions.js`, `clear-done-button.js`                                  |

This is a rough map. If the task is worded differently, follow the structure from section 3.

## 6. Commit, push and pull request (only after the developer approves)

1. Add only the changed files: `git add <specific files>` (not `git add .` without checking `git status`).
2. Commit: `git commit -m "<title>" -m "<2-4 points on what changed>"`, e.g. `Delete task`.
3. Push: `git push -u origin <branch-name>`.
4. Open a pull request to `main`. If `gh` is available (check `gh auth status`): `gh pr create --base main --title "<title>" --body "<description>"`. If not, print the link `https://github.com/<owner>/<repo>/pull/new/<branch>` and a ready description to paste.
5. PR description: the story, what changed, how to test, the list of acceptance criteria with checkmarks.
6. Finish with a short message to the developer: the PR link and a reminder that (a) CI must be green, (b) **a person other than the author** reviews and merges, (c) we move the card on the board to `Review`.

## 7. Boundaries

- Never: `git push --force`, push to `main`, merging pull requests, `git reset --hard`, deleting branches without being asked.
- Do not change the Git identity (`git config`).
- Do not install new packages without the developer's approval. If the task requires it, ask in the report.
- Do not commit `node_modules/` or temporary files.
- If a command fails (e.g. no `gh`, no network), say what happened and what the developer has to do manually. Do not work around the problem by force.
