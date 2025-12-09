import { createContext, useContext, useState } from 'react'

const TabsContext = createContext(null)

export function Tabs({ defaultIndex = 0, children }) {
  const [activeTabIndex, setActiveTabIndex] = useState(defaultIndex)
  return (
    <TabsContext.Provider value={{ activeTabIndex, setActiveTabIndex }}>
      <div className="tabs">{children}</div>
    </TabsContext.Provider>
  )
}

Tabs.List = function TabsList({ children }) {
  return <div className="tabs-list">{children}</div>
}

Tabs.Tab = function Tab({ children, index }) {
  const ctx = useContext(TabsContext)
  const isActive = ctx.activeTabIndex === index
  return (
    <button
      className={`tab ${isActive ? 'active' : ''}`}
      onClick={() => ctx.setActiveTabIndex(index)}
    >
      {children}
    </button>
  )
}

Tabs.Panel = function Panel({ children, index }) {
  const ctx = useContext(TabsContext)
  if (ctx.activeTabIndex !== index) return null
  return <div className="tab-panel">{children}</div>
}

export default Tabs

