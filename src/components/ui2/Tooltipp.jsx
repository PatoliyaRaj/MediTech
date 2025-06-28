import { useState } from "react";

export function Tooltip({ content, children }) {
  const [visible, setVisible] = useState(false);

  return (
    <>
    <div
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div className="absolute z-10 mt-2 p-2 text-sm text-white bg-gray-800 rounded-md shadow-lg transition-opacity duration-300 opacity-100">
          {content}
        </div>
      )}
    </div>
    </>
  );
}
