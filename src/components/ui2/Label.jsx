export function Label({ htmlFor, children,color,w,p,m}) {
    return (
      <>
        <style>
          {`
            .label {
              display: block;
              font-size: ${w};
              font-weight: 500;
              margin-bottom: 0.5rem;
              color: ${color};
              padding:${p};
              margin:${m};
            }
  
            .dark .label {
              color: #d1d5db;
            }
          `}
        </style>
        <label htmlFor={htmlFor} className="label">
          {children}
        </label>
      </>
    );
  }
  