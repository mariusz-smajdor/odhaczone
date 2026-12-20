import { UI_TEXT } from "../../config/constants.js";
import { createElement } from "../../utils/dom.js";

export function createTaskForm({ onAddTask }) {
  const input = createElement("input", {
    type: "text",
    className: "task-form__input",
    placeholder: UI_TEXT.TASK_INPUT_PLACEHOLDER,
    "aria-label": UI_TEXT.TASK_INPUT_LABEL,
    autocomplete: "off",
  });

  const submitButton = createElement(
    "button",
    {
      type: "submit",
      className: "btn btn--primary",
    },
    UI_TEXT.ADD_BUTTON,
  );

  return createElement(
    "form",
    {
      className: "task-form",
      onSubmit: (event) => {
        event.preventDefault();
        onAddTask(input.value);
      },
    },
    [input, submitButton],
  );
}
