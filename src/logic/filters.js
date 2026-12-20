import { FILTERS } from "../config/constants.js";

export function filterTasks(tasks, filter) {
  if (filter === FILTERS.ACTIVE) {
    return tasks.filter((task) => !task.done);
  }
  if (filter === FILTERS.DONE) {
    return tasks.filter((task) => task.done);
  }
  return [...tasks];
}
