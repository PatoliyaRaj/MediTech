export function SwitchWrapper({ label, description, children }) {
    return (
      <div className="switch-wrapper">
        <div className="flex items-center justify-between">
          <span className="switch-label">{label}</span>
          {children}
        </div>
        {description && <p className="switch-description">{description}</p>}
      </div>
    );
  }
  
  export function Switch({ checked, onChange }) {
    return (
      <button
        onClick={() => onChange(!checked)}
        className={`switch-base ${checked ? "switch-on" : "switch-off"}`}
      >
        <span className="switch-thumb" />
      </button>
    );
  }
