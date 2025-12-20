// import "../lib/redux.js";
import { useSyncExternalStore } from "react";
import { createStore } from "../lib/redux";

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
const store = createStore(PsrsonReducer, { name: "钱", age: "2" });
const { dispatch, getState, subscribe } = store;
export const ReduxDemo = () => {
  const state = useSyncExternalStore(subscribe, getState, getState);
  return (
    <div>
      ReduxDemo
      <div>state name: {state.name}</div>
      <button
        onClick={() =>
          dispatch({ type: "UP_NAME", payload: "后" + Math.random() })
        }
      >
        change naem
      </button>
    </div>
  );
};
