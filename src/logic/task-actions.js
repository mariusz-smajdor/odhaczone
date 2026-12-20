import { createTask } from "../models/task.js";
import { normalizeText } from "../utils/text.js";

export function addTask(tasks, rawText) {
  const text = normalizeText(rawText);
  if (!text) {
    return tasks;
  }
  return [...tasks, createTask(text)];
}
