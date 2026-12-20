import { UI_TEXT } from "../../config/constants.js";
import { createElement } from "../../utils/dom.js";
import { createTaskItem } from "./task-item.js";

export function createTaskList({ tasks, onRemoveTask }) {
  const items = tasks.map((task) => createTaskItem({ task, onRemoveTask }));

  return createElement(
    "ul",
    {
      className: "task-list",
      "aria-label": UI_TEXT.TASK_LIST_LABEL,
    },
    items,
  );
}
