
import { useState, useRef } from "react";

export function Accordion({ title, children, className = "" }) {
  const [open, setOpen] = useState(false);
  const contentRef = useRef(null);

  return (
    <div
      className={`border border-border rounded-lg overflow-hidden transition-all duration-200 ${className}`}
    >
      <button
        onClick={() => setOpen(!open)}
        className={`w-full  text-left px-6 py-3 bg-muted hover:bg-accent/20 transition-all duration-300 ${open ? "bg-accent/10" : "bg-muted hover:bg-accent/20"} flex justify-between  hover:shadow-sm active:scale-[0.99] items-center`}
      >
        <span className="font-xl font-bold text-foreground">{title}</span>
        <span className={`text-xl font-bold transition-transform duration-300 ${open ? "rotate-180" : ""}`}>{open ? "−" : "+"}</span>
      </button>

      <div
        ref={contentRef}
        style={{
          maxHeight: open ? "100%" : "0px", 
          opacity: open ? 1 : 0,
          transition: "max-height 0.5s ease-in-out, opacity 0.6s ease 0.2s transition-all duration-600",
          overflow: "hidden",
        }}
        className=" px-3 bg-background text-foreground my-4 lg:my-1 xl:my-4 "
      >
        <div className="py-3 text-foreground/90 ">{children}</div>
      </div>
    </div>
  );
}


