import { filterTasks } from "./logic/filters.js";
import { addTask, removeTask } from "./logic/task-actions.js";
import { getState, setState, subscribe } from "./state/store.js";
import { clearAndFocusTaskInput, render } from "./ui/render.js";

const handlers = {
  onAddTask: handleAddTask,
  onRemoveTask: handleRemoveTask,
  onFilterChange: handleFilterChange,
};

function handleAddTask(rawText) {
  const { tasks } = getState();
  const nextTasks = addTask(tasks, rawText);

  if (nextTasks !== tasks) {
    setState({ tasks: nextTasks });
  }

  clearAndFocusTaskInput();
}

function handleRemoveTask(taskId) {
  const { tasks } = getState();
  const nextTasks = removeTask(tasks, taskId);

  if (nextTasks !== tasks) {
    setState({ tasks: nextTasks });
  }
}

function handleFilterChange(filter) {
  if (getState().filter === filter) {
    return;
  }
  setState({ filter });
}

function renderApp(state) {
  const visibleTasks = filterTasks(state.tasks, state.filter);
  render({ ...state, visibleTasks }, handlers);
}

subscribe(renderApp);

renderApp(getState());
