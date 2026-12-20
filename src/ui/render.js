import { UI_TEXT } from "../config/constants.js";
import { createElement, qs } from "../utils/dom.js";
import { createAppHeader } from "./components/app-header.js";
import { createTaskForm } from "./components/task-form.js";
import { createTaskList } from "./components/task-list.js";

export function render(state, handlers) {
  const root = qs("#app");
  if (!root) {
    return;
  }

  const app = createElement("main", { className: "app" }, [
    createAppHeader({ title: UI_TEXT.APP_TITLE }),
    createTaskForm({ onAddTask: handlers.onAddTask }),
    createTaskList({ tasks: state.tasks, onRemoveTask: handlers.onRemoveTask }),
  ]);

  root.replaceChildren(app);
}

export function clearAndFocusTaskInput() {
  const input = qs(".task-form__input");
  if (!input) {
    return;
  }
  input.value = "";
  input.focus();
}
