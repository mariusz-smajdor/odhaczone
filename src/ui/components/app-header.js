import { createElement } from "../../utils/dom.js";

export function createAppHeader({ title }) {
  const heading = createElement("h1", { className: "app-header__title" }, title);
  return createElement("header", { className: "app-header" }, heading);
}
