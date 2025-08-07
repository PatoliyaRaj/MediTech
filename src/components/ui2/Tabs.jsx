// import { useState } from "react";

// export function Tabs({ defaultTab = 0, children }) {
//   const [active, setActive] = useState(defaultTab);
//   return children({ active, setActive });
// }

// export function TabsList({ children }) {
//   return <div className="tabs-list">{children}</div>;
// }

// export function TabsTrigger({ index, active, setActive, label }) {
//   return (
//     <button
//       className={`tabs-trigger ${active === index ? "active" : ""}`}
//       onClick={() => setActive(index)}
//     >
//       {label}
//     </button>
//   );
// }

// export function TabsContent({ index, active, children }) {
//   return active === index ? <div className="tabs-content">{children}</div> : null;
// }


// src/components/Tabs.jsx
import { useState } from "react";

export function Tabs({ defaultTab = 0, children }) {
  const [active, setActive] = useState(defaultTab);
  return children({ active, setActive });
}

export function TabsList({ children , className = ""}) {
  return <div className={`flex space-x-4 border-b border-gray-300 ${className}`}>{children}</div>;
}

export function TabsTrigger({ index, active, setActive, label }) {
  return (
    <button
      className={`px-4 py-2 text-sm font-medium transition-all duration-300 
        ${
          active === index
            ? "border-b-2 border-blue-500 text-blue-600"
            : "text-gray-500 hover:text-blue-500"
        }`}
      onClick={() => setActive(index)}
    >
      {label}
    </button>
  );
}

export function TabsContent({ index, active, children }) {
  return active === index ? (
    <div className=" mt-4 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded shadow">
      {children}
    </div>
  ) : null;
}
