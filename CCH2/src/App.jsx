import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Cart from './Cart.jsx'
import Controlling from './Controlling.jsx'
import DebouncedSearch from './DebouncedSearch.jsx'
import StepCounter from "./StepCounter.jsx";
import AppButton from "./Button5.jsx";
import Accordion from "./Accordion.jsx";
import MultiStepForm from "./MultiStepForm.jsx";
import DynamicForm from "./DynamicForm.jsx";
import PasswordStrength from "./PasswordStrength";
import Toasts from "./Toasts";
import CopyToClipboard from "./CopyToClipboard";
import ThemeToggle from "./ThemeToggle";
import UserData from "./UserData";
import SearchWithAbort from "./SearchWithAbort";
import SkeletonLoader from "./SkeletonLoader";
import ListControls from "./ListControls";
import KeyboardSearch from "./KeyboardSearch";
import EditableProfile from "./EditableProfile";
import PaginationURL from "./PaginationURL";
import useToggle from "./useToggle";
import Modal from "./Modal";
import Tabs from "./Tabs";
import MemoList from "./MemoList";
import DragDropList from "./DragDropList";
import ImageUploadPreview from "./ImageUploadPreview";


function ComponentOne() {
  const [open, toggle] = useToggle(false);

  return (
    <div>
      <h3>{open ? "OPEN" : "CLOSED"}</h3>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}

function ComponentTwo() {
  const [on, , setOn, setOff] = useToggle();

  return (
    <div>
      <h3>{on ? "ON" : "OFF"}</h3>
      <button onClick={setOn}>ON</button>
      <button onClick={setOff}>OFF</button>
    </div>
  );
}

function App() {

  const products = [
    { name: "Book", price: 10, qty: 2 },
    { name: "Pen", price: 5, qty: 3 }
  ];
  
  const [open, setOpen] = useState(false);


  return (
    <>
      <Cart products={products}/>
      <Controlling/>
      <DebouncedSearch/>
      <StepCounter/>

      <AppButton variant="primary">Primary</AppButton>
      <AppButton variant="outline">Outline</AppButton>
      <AppButton disabled>Disabled</AppButton>

      <Accordion/>
      <MultiStepForm/>
      <DynamicForm/>
      <PasswordStrength/>
      <Toasts/>
      <CopyToClipboard/>
      <ThemeToggle/>
      <UserData/>
      <SearchWithAbort/>
      <SkeletonLoader/>
      <ListControls/>
      <KeyboardSearch/>
      <EditableProfile/>
      <PaginationURL/>

      <ComponentOne/>
      <ComponentTwo/>

      <button onClick={() => setOpen(true)}>Open Modal</button>
      {open && <Modal onClose={() => setOpen(false)} />}

      <Tabs>
      <Tabs.List tabs={["Tab 1", "Tab 2", "Tab 3"]} />

      <Tabs.Panel>
        {[
          <div>Content 1</div>,
          <div>Content 2</div>,
          <div>Content 3</div>
        ]}
      </Tabs.Panel>
    </Tabs>

      <MemoList/>
      <DragDropList/>
      <ImageUploadPreview />

    </>
  );
}

export default App;
