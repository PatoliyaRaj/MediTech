export function Separator({ orientation = "horizontal", className = "" }) {
  const style =
    orientation === "vertical"
      ? { width: "1px", height: "100%" }
      : { height: "1px", width: "100%" };

  return (
    <>
      <style>
        {`
          .separator {
            background-color: #e5e7eb;
            margin: 2rem 0;
          }
        `}
      </style>
      <div className={`separator ${className}`} style={style}></div>
    </>
  );
}
