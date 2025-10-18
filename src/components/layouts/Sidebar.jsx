import React from 'react'
import { Menu, Smartphone, Laptop, Headphones, Watch, Camera, Tv, Tablet } from "lucide-react";

const Sidebar = () => {
   const [isOpen, setIsOpen] = React.useState(true);

   const gadgets = [
       { name: "Smartphones", icon: <Smartphone className="w-5 h-5" /> },
       { name: "Laptops", icon: <Laptop className="w-5 h-5" /> },
       { name: "Headphones", icon: <Headphones className="w-5 h-5" /> },
       { name: "Smartwatches", icon: <Watch className="w-5 h-5" /> },
       { name: "Cameras", icon: <Camera className="w-5 h-5" /> },
       { name: "Televisions", icon: <Tv className="w-5 h-5" /> },
       { name: "Tablets", icon: <Tablet className="w-5 h-5" /> },
     ];
   

  return (
    <div>
          <aside
        className={`${
          isOpen ? "w-64" : "w-30", "h-screen"
        } bg-white shadow-md transition-all duration-300 flex flex-col`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h1 className={`text-xl font-bold ${!isOpen && "hidden"}`}>E-Shop</h1>
          <button onClick={() => setIsOpen(!isOpen)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-3">
            {gadgets.map((gadget, i) => (
              <li
                key={i}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 cursor-pointer"
              >
                {gadget.icon}
                {isOpen && <span className="font-medium">{gadget.name}</span>}
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </div>
  )
}

export default Sidebar