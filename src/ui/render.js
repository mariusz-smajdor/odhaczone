import { UI_TEXT } from "../config/constants.js";
import { createElement, qs } from "../utils/dom.js";
import { createAppHeader } from "./components/app-header.js";
import { createFilterBar } from "./components/filter-bar.js";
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
    createFilterBar({
      activeFilter: state.filter,
      onFilterChange: handlers.onFilterChange,
    }),
    createTaskList({
      tasks: state.visibleTasks,
      onRemoveTask: handlers.onRemoveTask,
    }),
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
