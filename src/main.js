import { addTask, removeTask } from "./logic/task-actions.js";
import { getState, setState, subscribe } from "./state/store.js";
import { clearAndFocusTaskInput, render } from "./ui/render.js";

const handlers = {
  onAddTask: handleAddTask,
  onRemoveTask: handleRemoveTask,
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

subscribe((state) => {
  render(state, handlers);
});

render(getState(), handlers);
