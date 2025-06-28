  import React from "react";

export function Skeleton({ width = "100%", height = "1rem" }) {
  return (
    <>
      <style>
        {`
          .skeleton {
            background-color: #e5e7eb;
            border-radius: 0.375rem;
            animation: pulse 1.5s ease-in-out infinite;
          }

          @keyframes pulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.4;
            }
          }

          .dark .skeleton {
            background-color: #3f3f46;
          }
        `}
      </style>

      <div
        className="skeleton flex gap-[1rem]  align-center flex-row"
        style={{ width, height }}
      ></div>
    </>
  );
}

// export function SkeletonD() {
//   return (
//     <div className="demo-wrapper" style={{ display: "flex", gap: "1rem", alignItems: "center", padding: "1rem" }}>
//       <Skeleton width="48px" height="48px" />
//       <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
//         <Skeleton width="250px" />
//         <Skeleton width="200px" />
//       </div>
//     </div>
//   );
// }

  