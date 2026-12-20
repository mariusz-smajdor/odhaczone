import { UI_TEXT } from "../../config/constants.js";
import { createElement } from "../../utils/dom.js";

export function createTaskItem({ task, onRemoveTask }) {
  const text = createElement("span", {
    className: "task-item__text",
    textContent: task.text,
  });

  const deleteButton = createElement(
    "button",
    {
      type: "button",
      className: "btn btn--danger task-item__delete",
      onClick: () => onRemoveTask(task.id),
    },
    UI_TEXT.DELETE_BUTTON,
  );

  return createElement(
    "li",
    {
      className: "task-item",
      "data-id": task.id,
      "data-done": String(task.done),
    },
    [text, deleteButton],
  );
}
