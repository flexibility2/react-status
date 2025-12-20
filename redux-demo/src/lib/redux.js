export function createStore(reducer, initialState) {
  let state = initialState;

  const listeners = [];

  function dispatch(action) {
    state = reducer(state, action);

    listeners.forEach((listener) => listener());
  }

  function getState() {
    return state;
  }

  function subscribe(listener) {
    listeners.push(listener);
    return () => {
      listeners.pop();
    };
  }

  return {
    dispatch,
    getState,
    subscribe,
  };
}

/**
 * 使用示例
 *
 */
const PsrsonReducer = (state, action) => {
  switch (action.type) {
    case "UP_NAME": {
      return {
        ...state,
        name: action.payload,
      };
    }
    case "UP_AGE": {
      return {
        ...state,
        age: action.payload,
      };
    }
    default:
      return state;
  }
};

// const store = createStore(PsrsonReducer, { name: "钱", age: "2" });
// const unscribe = store.subscribe(() => {
//   console.log("in store, store stage:  ", store.getState());
// });
// console.log("更改钱： ", store.getState());
// store.dispatch({ type: "UP_NAME", payload: "后" });
// console.log("更改后： ", store.getState());

// store.getState();
