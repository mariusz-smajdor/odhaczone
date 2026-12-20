import { generateId } from "../utils/id.js";

export function createTask(text) {
  return {
    id: generateId(),
    text,
    done: false,
  };
}
