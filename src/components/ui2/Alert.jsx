const alertVariants = {
    default: "bg-muted text-muted-foreground border border-border",
    destructive: "bg-red-50 text-red-800 border border-red-300",
  };
  
  export function Alert({ variant = "default", title, description, icon }) {
    return (
        <>
      <div className={`w-full rounded-lg p-4 flex gap-3 items-start ${alertVariants[variant]}`}>
        {icon && <div className="text-xl">{icon}</div>}
        <div>
          <div className="font-semibold">{title}</div>
          {description && <div className="text-sm mt-1">{description}</div>}
        </div>
      </div>
      </>
    );
  }
  