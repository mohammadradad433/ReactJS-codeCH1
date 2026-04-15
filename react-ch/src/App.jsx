import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Hello from './Hello.jsx'
import UserCards from './UserCards.jsx' 
import Counter from './Counter.jsx'
import Toggle from './Toggle.jsx'
import ShowHide from './ShowHide.jsx'
import ProductsList from './ProductsList.jsx'
import AvailableItems from './AvailableItems.jsx'
import SearchList from './SearchList.jsx'
import AddItem from './AddItem.jsx'
import DeleteItem from './DeleteItem.jsx'
import InlineEdit from './InlineEdit.jsx'
import Todo from './Todo.jsx'
import CharCounter from './CharCounter.jsx'
import Form from './Form.jsx'
import FormValidation from './FormValidation.jsx'
import LevelSelect from './LevelSelect.jsx'
import Tabs from './Tabs.jsx'
import Modal from './Modal.jsx'
import Countdown from './Countdown.jsx'

import Posts from './Posts.jsx'
import Pagination from './Pagination.jsx'
import Sorting from './Sorting.jsx'
import SearchMemo from './SearchMemo.jsx'
import useLocalStorage from './useLocalStorage.jsx'

function App(){
  const [name, setName] = useLocalStorage("name", "");

return (
  <>  
  <div><Hello /></div>
  <UserCards name="Mohammad" title="Computer Engineer" />
  <Counter />
  <Toggle />

  <ShowHide />
  <ProductsList />
  <AvailableItems />
  <SearchList />
  <AddItem />

  <DeleteItem />
  <InlineEdit />
  <Todo />
  <CharCounter />
  <Form />

  <FormValidation />
  <LevelSelect />
  <Tabs />
  <Modal />
  <Countdown />

  <Posts />
  <Pagination />
  <Sorting />
  <SearchMemo />

    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <h2>{name}</h2>
    </div>
 </>
);
}
export default App;