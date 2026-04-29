import { useState, useEffect, useRef, lazy, Suspense, useMemo, useCallback } from "react";
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { MiniRouter } from "./router/miniRouter";
import Route from "./router/Route";
import Link from "./router/Link";
import VirtualizedList from "./VirtualizedList";
import useForm from "./useForm";
import useLoginState from "./stateMachine/useLoginState";
import LoginUI from "./stateMachine/LoginUI";
//5
import useDebounce from './useDebounce';

import useEventListener from "./useEventListener";
import Counter from './Counter'
import { createResource } from "./resource";
import useResource from "./useResource";
import OptimisticList from "./OptimisticList";

//10
import ToastProvider from "./toast/ToastProvider";
import ToastContainer from "./toast/ToastContainer";
import useToast from "./toast/useToast";
//11
import useUndoRedo from "./useUndoRedo";
//12
import Board from "./Board";
//13
const Dashboard = lazy(() => import("./splittingLazy"));
//14
import ErrorBoundary from "./ErrorBoundary";
import BuggyComponent from "./BuggyComponent";
//15
import MouseTracker from './MouseTracker'
//16
import DropdownDemo from "./DropdownDemo";
//17
import useModalA11y from "./useModalA11y";
import Modal from "./Modal";
//18
import InViewDemo from "./InViewDemo";
//19
import InfiniteList from "./InfiniteList";
//20
import { createStore } from "./store";
import { reducer } from "./reducer";
import { logger } from "./logger";
//21
import Chart from "./Chart";
import Button from "./Button";
const store = createStore(reducer, logger);
//22
import { useQuery } from "./useQuery";
//23
import useMockSocket from "./useMockSocket";
//24
import useFeature from "./useFeature";
function Chat2() {
  return <h2>Chat Component</h2>;
}

function Dashboard2() {
  return <h2>Dashboard Component</h2>;
}
function Chat() {
  const { messages, status, sendMessage } = useMockSocket();
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Chat ({status})</h2>

      <div style={{ height: 200, overflow: "auto", border: "1px solid black" }}>
        {messages.map((m, i) => (
          <p key={i}>
            <b>{m.from}:</b> {m.text}
          </p>
        ))}
      </div>

      <input value={text} onChange={(e) => setText(e.target.value)} />

      <button onClick={() => {
        sendMessage(text);
        setText("");
      }}>
        Send
      </button>
    </div>
  );
}

function Home() {
  return <h2>Home Page</h2>;
}

function About() {
  return <h2>About Page</h2>;
}
//8 fake app
const fetchUser = async (id) => {
  await new Promise((res) => setTimeout(res, 1000));
  return { id, name: "User " + id };
};
const userResource = createResource(fetchUser);

function Home2() {
  const { addToast } = useToast();

  return (
      <div>
        <button onClick={() => addToast("Hello World", "info")}>
          Show Toast
        </button>

        <button onClick={() => addToast("Success!", "success")}>
          Success
        </button>

        <button onClick={() => addToast("Error happened", "error")}>
          Error
        </button>
      </div>
    );
}



function App() {

  const items = Array.from({ length: 10000 }, (_, i) => `Item #${i + 1}`);


  const form = useForm({
    initialValues: {
      name: "",
      email: "",
    },

    validate: async (values) => {
      const errors = {};

      if (!values.name) {
        errors.name = "Name is required";
      }

      if (!values.email.includes("@")) {
        errors.email = "Invalid email";
      }

      await new Promise((res) => setTimeout(res, 300));

      return errors;
    },

    onSubmit: async (values) => {
      console.log("Submitted:", values);
    },
  });

  const { status, error, login, reset } = useLoginState();
  //5
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  const [width, setWidth] = useState(window.innerWidth);
  useEventListener(window, "resize", () => {
    setWidth(window.innerWidth);
  });

  const boxRef = useRef();
  useEventListener(boxRef, "click", () => {
    console.log("Box clicked!");
  });

  //8 
  const {
    status: resourceStatus,
    data,
    error: resourceError
  } = useResource(userResource, 1);


  console.log("App rendered");
  //11
  const { state, setState, undo, redo, canUndo, canRedo } = useUndoRedo("");
  //17
  const { isOpen, open, close, modalRef } = useModalA11y();
  //20
  const [storeState, setStoreState] = useState(store.getState());
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setStoreState(store.getState());
    });

    return () => unsubscribe();
  }, []);
  //21
   const [count, setCount] = useState(0);
  const [theme, setTheme] = useState("dark");

  const chartData = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => count + i);
  }, [count]);

  const increment = useCallback(() => {
    setCount((c) => c + 1);
  }, []);
  //22
  const {
    data: queryData,
    status: queryStatus,
    isStale
  } = useQuery(
    "user",
    async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
      return res.json();
    },
    { staleTime: 10000 }
  );
  //24
  const hasChat = useFeature("chat");
  const hasDashboard = useFeature("dashboard");
  const hasAnalytics = useFeature("analytics");

  //25
  const [count2, setCount2] = useState(0);
  const [theme2, setTheme2] = useState("dark");

  const chartData2 = Array.from({ length: 5 }, (_, i) => count2+ i);

  const increment2 = () => {
    setCount2(count2 + 1);
  };

  if (resourceStatus === "loading") return <p>Loading...</p>;
  if (resourceStatus === "error") return <p>Error: {resourceError}</p>;
  return (
    <>

        <MiniRouter>
          <nav>
            <Link to="/">Home</Link> |{" "}
            <Link to="/about">About</Link>
          </nav>

          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
      </MiniRouter>

      <div>
        <h2>Virtualized List</h2>

        <VirtualizedList
          items={items}
          itemHeight={40}
          height={400}
        />
      </div>

      <form onSubmit={form.handleSubmit}>
        <div>
          <input
            name="name"
            placeholder="Name"
            value={form.values.name}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
          />
          {form.touched.name && form.errors.name && (
            <p style={{ color: "red" }}>{form.errors.name}</p>
          )}
        </div>

        <div>
          <input
            name="email"
            placeholder="Email"
            value={form.values.email}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
          />
          {form.touched.email && form.errors.email && (
            <p style={{ color: "red" }}>{form.errors.email}</p>
          )}
        </div>

        <button type="submit" disabled={form.loading}>
          Submit
        </button>

        <button type="button" onClick={form.resetForm}>
          Reset
        </button>
      </form>


      <div style={{ textAlign: "center", marginTop: 50 }}>
        <h1>State Machine Login</h1>

        <LoginUI
          status={status}
          error={error}
          onLogin={login}
          onReset={reset}
        />
      </div>

          { /*//5*/}
      <div style={{ padding: 20 }}>
        <h2>useDebounce</h2>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
        />

        <p>Typing: {search}</p>
        <p>Debounced: {debouncedSearch}</p>
    </div>

    {/* //6*/}
  <h2>Width: {width}</h2>

    <div ref={boxRef} style={{ width: 200, height: 200, background: "lightblue" }}>
      Click me(check the console)
    </div>
    {/* //7*/}
      <div>
        <h1>Stale Closure Fix</h1>
        <Counter />
    </div>
    {/*//8 */}
    <div>
      <h2>User Loaded</h2>
      <p>{data.name}</p>
      
    </div>
    {/*//9 */}
      <div>
        <h1>Optimistic Updates</h1>
        <OptimisticList />
    </div>
    {/*//10 */}
      <ToastProvider>
      <Home2 />
      <ToastContainer />
      </ToastProvider>
    {/*//11 */}
      <div style={{ padding: 20 }}>
      <h2>Undo / Redo</h2>

      <input
        value={state}
        onChange={(e) => setState(e.target.value)}
        placeholder="Type something..."
      />

      <div style={{ marginTop: 10 }}>
        <button onClick={undo} disabled={!canUndo}>
          Undo (Ctrl+Z)
        </button>

        <button onClick={redo} disabled={!canRedo}>
          Redo (Ctrl+Y)
        </button>
      </div>

      <p>Value: {state}</p>
    </div>
    {/*//12*/}
     <div>
      <h1>Drag & Drop Board</h1>
      <Board />
    </div>
    {/*//13*/}
   <div>
      <h1>My App</h1>

      {/*Suspense fallback */}
      <Suspense fallback={<h2>Loading Dashboard...</h2>}>
      <Dashboard />
      </Suspense>
    </div>
    {/*//14*/}
    <ErrorBoundary>
      <BuggyComponent />
    </ErrorBoundary>
    {/*//15*/}
    <MouseTracker
      render={({ x, y }) => (
        <h2>
          Mouse Position: {x}, {y}
        </h2>
      )}
    />
    {/*//16*/}
    <div style={{ padding: 20 }}>
      <h1>My Code Challenges</h1>

      {/* Headless Dropdown */}
      <DropdownDemo />
    </div>
    {/*//17*/}
    <div style={{ padding: 20 }}>
      <h1>A11y Modal</h1>

      <button onClick={open}>Open Modal</button>

      {isOpen && (
        <Modal modalRef={modalRef} close={close} />
      )}
    </div>
    {/*//18*/}
    <div>
      <h1>Intersection Observer</h1>
      <InViewDemo />
    </div>
    {/*//19*/}
    <div>
      <InfiniteList />
    </div>
    {/*//20*/}
    <div>
      <h1>Count: {state.count}</h1>

      <button onClick={() => store.dispatch({ type: "INCREMENT" })}>
        +
      </button>

      <button onClick={() => store.dispatch({ type: "DECREMENT" })}>
        -
      </button>
    </div>
    {/*//21*/}
    <div>
      <h1>Dashboard</h1>

      <Button onClick={increment} label="Increase" />

      <Chart data={chartData} />

      <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        Toggle Theme
      </button>
    </div>
    {/*//22*/}
    <div>
      <h2>{queryData?.name}</h2>
      <p>{isStale ? "stale data" : "fresh data"}</p>
    </div>
    {/* //23 */}
    <div>
      <h1>WebSocket Chat</h1>
      <Chat />
    </div>

    {/*//24*/}
    <div>
      <h1>Feature Flags Test</h1>

      <p>Chat: {hasChat ? "ON" : "OFF"}</p>
      <p>Dashboard: {hasDashboard ? "ON" : "OFF"}</p>

      {hasChat && <div> Chat is working</div>}
      {hasDashboard && <div> Dashboard is working</div>}
  </div>
    {/*//25*/}


    </>
  )
}

export default App;
