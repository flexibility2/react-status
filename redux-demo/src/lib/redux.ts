export type Reducer<S, A> = (state: S, action: A) => S;
export type Listener = () => void;

export interface Store<S, A> {
  dispatch: (action: A) => void;
  getState: () => S;
  subscribe: (listener: Listener) => () => void;
}

export function createStore<S, A>(
  reducer: Reducer<S, A>,
  initialState: S
): Store<S, A> {
  let state = initialState;
  let listeners: Listener[] = [];

  function dispatch(action: A) {
    state = reducer(state, action);
    listeners.forEach((listener) => listener());
  }

  function getState() {
    return state;
  }

  function subscribe(listener: Listener) {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  }

  return { dispatch, getState, subscribe };
}
