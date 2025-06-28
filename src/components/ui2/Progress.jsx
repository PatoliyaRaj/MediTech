export function Progress({ value = 0 }) {
    return (
      <div className="w-full h-4  rounded-full overflow-hidden">
        <div
          className="h-full bg-black transition-all duration-500"
          style={{ width: `${value}%` }}
        ></div>
      </div>
    );
  }
  