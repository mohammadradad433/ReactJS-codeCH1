export function createStore(reducer, middleware) {
  let state;
  let listeners = [];

  const getState = () => state;

  const dispatch = (action) => {
    state = reducer(state, action);
    listeners.forEach((l) => l());
  };

  // middleware wrapper
  const enhancedDispatch = middleware
    ? middleware({ getState, dispatch: (a) => dispatch(a) })(dispatch)
    : dispatch;

  const subscribe = (listener) => {
    listeners.push(listener);

    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  };

  // init state
  dispatch({ type: "@@INIT" });

  return { getState, dispatch: enhancedDispatch, subscribe };
}