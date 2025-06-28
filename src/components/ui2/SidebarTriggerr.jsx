// import { useSidebar } from "../../Context/SidebarContext";

// export function SidebarTrigger() {
//   const { toggleSidebar } = useSidebar();

//   return (
//     <button
//       className="p-2 m-2 rounded bg-gray-200 hover:bg-gray-300 transition"
//       onClick={toggleSidebar}
//     >
//       Toggle Sidebar
//     </button>
//   );
// }



// import { useSidebar } from "../../Context/SidebarContext";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// export function SidebarTrigger() {
//   const { isOpen, toggleSidebar } = useSidebar();

//   return (
//     <button
//       onClick={toggleSidebar}
//       className="fixed top-0 left-0 h-500 shadow-lg transform -translate-x-1/2 z-50 bg-gray-200 hover:bg-gray-300 p-2 rounded shadow transition-all duration-800 ease-in-out"
//       style={{ left: isOpen ? "16rem" : "4rem" }} // left position based on sidebar width
//     >
//       {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
//     </button>
//   );
// }


import { useSidebar } from "../../Context/SidebarContext";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function SidebarTrigger() {
  const { isOpen, toggleSidebar } = useSidebar();

  return (
    <button
      onClick={toggleSidebar}
      className="fixed top-4 z-50 transition-all duration-300 ease-in-out bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 p-2 rounded shadow"
      style={{ left: isOpen ? "16.5rem" : "4.5rem" }} // just outside the sidebar
    >
      {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
    </button>
  );
}
