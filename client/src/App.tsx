import { useState } from "react"

const sidebarItems = [
  {
    id: 1,
    label: "My Tickets",
    inboxCount: 8
  },
  , {
    id: 2,
    label: "Past Due",
    inboxCount: 11
  },
  , {
    id: 3,
    label: "High Priority",
    inboxCount: 98
  },
  , {
    id: 4,
    label: "Unassigned",
    inboxCount: 4
  },
  , {
    id: 5,
    label: "All Tickets",
    inboxCount: 2192
  },
]

const App = () => {
  const [active, setActive] = useState<number>(1)

  return (
    <div aria-roledescription="layout" className="grid grid-cols-4 p-5 min-h-screen">
      <aside aria-roledescription="layout-sidebar" className="col-span-1
       bg-gray-100 rounded-tl-xl rounded-bl-xl p-7 rounded-xl border border-neutral-200 shadow-[inset_-12px_-8px_40px_#46464620]">
        <div className="bg-gray-200 px-3 py-2 rounded-xl uppercase font-medium text-xs ">
          <h4>Tickets views</h4>
        </div>

        <div className="flex flex-col gap-y-2 mt-2 text-sm">
          {sidebarItems.map((item) => (
            <div key={item?.id}
              className={`flex justify-between px-2 py-1 rounded-md
              ${active === item?.id ? "bg-primary text-white" : ""}`}>
              <div className="font-medium">{item?.label}</div>
              <div
                className={`text-neutral-700 px-1.5 rounded-md ${active === item?.id ? "bg-blue-800 text-white" : ""}`}
              >
                {item?.inboxCount}
              </div>
            </div>
          ))}
        </div>
      </aside>

      <div aria-roledescription="container" className="col-span-3 p-3 bg-gray-50 rounded-xl border border-neutral-200">

        <aside aria-roledescription="container-left--sidebar">
          <header aria-roledescription="left-sidebar--header">hello</header>
        </aside>

        <main aria-roledescription="main">
          <header aria-roledescription="main-header"></header>
        </main>

        <aside aria-roledescription="container-right--sidebar">
          <header aria-roledescription="right-sidebar-header"></header>
        </aside>
      </div>

    </div>
  )
}

export default App

