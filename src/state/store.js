let state = {
  tasks: [],
};

const listeners = new Set();

export function getState() {
  return state;
}

export function setState(partialState) {
  state = { ...state, ...partialState };
  for (const listener of listeners) {
    listener(state);
  }
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
