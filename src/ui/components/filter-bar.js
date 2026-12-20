import { FILTERS, UI_TEXT } from "../../config/constants.js";
import { createElement } from "../../utils/dom.js";

const FILTER_OPTIONS = [
  { value: FILTERS.ALL, label: UI_TEXT.FILTER_ALL },
  { value: FILTERS.ACTIVE, label: UI_TEXT.FILTER_ACTIVE },
  { value: FILTERS.DONE, label: UI_TEXT.FILTER_DONE },
];

export function createFilterBar({ activeFilter, onFilterChange }) {
  const buttons = FILTER_OPTIONS.map((option) => {
    const isActive = option.value === activeFilter;
    const className = isActive
      ? "btn filter-bar__button filter-bar__button--active"
      : "btn filter-bar__button";

    return createElement(
      "button",
      {
        type: "button",
        className,
        "aria-pressed": isActive ? "true" : "false",
        onClick: () => onFilterChange(option.value),
      },
      option.label,
    );
  });

  return createElement(
    "div",
    {
      className: "filter-bar",
      role: "group",
      "aria-label": UI_TEXT.FILTER_BAR_LABEL,
    },
    buttons,
  );
}
