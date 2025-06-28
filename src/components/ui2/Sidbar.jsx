// import { useSidebar } from "../../Context/SidebarContext";

// export function Sidebar({ children }) {
//   const { isOpen } = useSidebar();

//   return (
//     <aside
//       className={`fixed top-0 left-0 h-full bg-white border-r transition-transform duration-300 z-40 ${
//         isOpen ? "translate-x-0" : "-translate-x-full"
//       } w-64 shadow-lg`}
//     >
//       {children}
//     </aside>
//   );
// }

// export function SidebarHeader({ children }) {
//   return <div className="p-4 font-bold border-b">{children || "Dashboard"}</div>;
// }

// export function SidebarContent({ children }) {
//   return <div className="p-4">{children}</div>;
// }

// export function SidebarGroup({ children }) {
//   return <div className="mb-4">{children}</div>;
// }

// export function SidebarGroupLabel({ children }) {
//   return <div className="text-sm text-gray-500 mb-1 uppercase">{children}</div>;
// }

// export function SidebarGroupContent({ children }) {
//   return <div>{children}</div>;
// }

// export function SidebarMenu({ children }) {
//   return <ul className="space-y-1">{children}</ul>;
// }

// export function SidebarMenuItem({ children }) {
//   return <li>{children}</li>;
// }

// export function SidebarMenuButton({ children }) {
//   return (
//     <div className="flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100 text-gray-700 transition">
//       {children}
//     </div>
//   );
// }



// // components/ui/Sidebar.js
// import React from "react";
// import { useSidebar } from "../../Context/SidebarContext";
// export function Sidebar({ children }) {
//   const { isOpen } = useSidebar();

//   return (
//     <aside
//       className={`fixed top-0 left-0 h-full bg-white border-r shadow-lg z-40 transition-all duration-300 ${
//         isOpen ? "w-64" : "w-16"
//       }`}
//     >
//       {children}
//     </aside>
//   );
// }

// export function SidebarHeader({ children }) {
//   const { isOpen } = useSidebar();
//   return (
//     <div className="p-4 font-bold border-b">
//       {isOpen ? children || "Dashboard" : null}
//     </div>
//   );
// }

// export function SidebarContent({ children }) {
//   return <div className="p-2">{children}</div>;
// }

// export function SidebarGroup({ children }) {
//   return <div className="mb-4">{children}</div>;
// }

// export function SidebarGroupLabel({ children }) {
//   const { isOpen } = useSidebar();
//   return isOpen ? (
//     <div className="text-sm text-gray-500 mb-1 uppercase">{children}</div>
//   ) : null;
// }

// export function SidebarGroupContent({ children }) {
//   return <div>{children}</div>;
// }

// export function SidebarMenu({ children }) {
//   return <ul className="space-y-1">{children}</ul>;
// }

// export function SidebarMenuItem({ children }) {
//   return <li>{children}</li>;
// }

// export function SidebarMenuButton({ children }) {
//   const { isOpen } = useSidebar();
//   return (
//     <div className="flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100 text-gray-700 transition">
//       {/* only show icon and tooltip when sidebar is collapsed */}
//       {React.Children.map(children, (child, i) =>
//         i === 0 ? (
//           <span>{child}</span>
//         ) : isOpen ? (
//           <span>{child}</span>
//         ) : null
//       )}
//     </div>
//   );
// }



import { useSidebar } from "../../Context/SidebarContext";
import React from "react";

export function Sidebar({ children }) {
  const { isOpen } = useSidebar();

  return (
    <aside
      className={`fixed top-0 left-0 h-full bg-white dark:bg-gray-900 border-r shadow-lg z-40 overflow-hidden
      transition-all duration-500 ease-in-out
      ${isOpen ? "w-64" : "w-16"}`}
    >
      {children}
    </aside>
  );
}

export function SidebarHeader({ children }) {
  const { isOpen } = useSidebar();
  return (
    <div className="p-4 font-bold border-b dark:border-gray-700 dark:text-white">
      {isOpen ? children || "Dashboard" : null}
    </div>
  );
}

export function SidebarContent({ children }) {
  return <div className="p-2">{children}</div>;
}

export function SidebarGroup({ children }) {
  return <div className="mb-4">{children}</div>;
}

export function SidebarGroupLabel({ children }) {
  const { isOpen } = useSidebar();
  return isOpen ? (
    <div className="text-sm text-gray-500 dark:text-gray-400 mb-1 uppercase">{children}</div>
  ) : null;
}

export function SidebarGroupContent({ children }) {
  return <div>{children}</div>;
}

export function SidebarMenu({ children }) {
  return <ul className="space-y-1">{children}</ul>;
}

export function SidebarMenuItem({ children }) {
  return <li className="group">{children}</li>;
}

export function SidebarMenuButton({ children }) {
  const { isOpen } = useSidebar();

  return (
    <div
      className="flex items-center gap-2 px-3 py-2 rounded text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800
      transition-all duration-300 ease-in-out group"
    >
      {React.Children.map(children, (child, i) =>
        i === 0 ? (
          <span>{child}</span>
        ) : isOpen ? (
          <span className="transition-opacity duration-300">{child}</span>
        ) : (
          <span className="sr-only group-hover:not-sr-only group-hover:absolute bg-black text-white text-xs px-2 py-1 rounded ml-10">{child}</span>
        )
      )}
    </div>
  );
}
