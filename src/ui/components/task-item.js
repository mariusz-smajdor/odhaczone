import { createElement } from "../../utils/dom.js";

export function createTaskItem({ task }) {
  const text = createElement("span", {
    className: "task-item__text",
    textContent: task.text,
  });

  return createElement(
    "li",
    {
      className: "task-item",
      "data-id": task.id,
      "data-done": String(task.done),
    },
    text,
  );
}
