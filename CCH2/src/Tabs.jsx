import { createContext, useContext, useState } from "react";

const TabsContext = createContext();

function Tabs({ children }) {
  const [active, setActive] = useState(0);

  return (
    <TabsContext.Provider value={{ active, setActive }}>
      {children}
    </TabsContext.Provider>
  );
}

function TabsList({ tabs }) {
  const { active, setActive } = useContext(TabsContext);

  return (
    <div>
      {tabs.map((t, i) => (
        <button
          key={i}
          onClick={() => setActive(i)}
          style={{
            fontWeight: active === i ? "bold" : "normal"
          }}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

function TabsPanel({ children }) {
  const { active } = useContext(TabsContext);
  return <div>{children[active]}</div>;
}

Tabs.List = TabsList;
Tabs.Panel = TabsPanel;

export default Tabs;