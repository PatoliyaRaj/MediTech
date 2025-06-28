

export function Card({ children , className = "" }) {
  return (
    <div className={`rounded-2xl border bg-white dark:bg-gray-800 dark:border-gray-700 shadow-lg max-w-l w-full overflow-hidden transition-transform hover:scale-[1.01] hover:shadow-xl duration-300 ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }) {
  return (
    <div className={`p-6 border-b bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 dark:border-gray-700 ${className}`}>
      {children}
    </div>
  );
}

export function CardTitle({ children , className = "" }) {
  return (
    <h3 className={`text-xl font-bold text-gray-900 dark:text-white ${className}`}>
      {children}
    </h3>
  );
}

export function CardDescription({ children , className = "" }) {
  return (
    <span className={`text-sm text-gray-500 dark:text-gray-400 mt-1 ${className}`}>
      {children}
    </span>
  );
}

export function CardContent({ children , className = "" }) {
  return (
    <div className={`p-6 text-gray-700 dark:text-gray-300 ${className}`}>
      {children}
    </div>
  );
}

export function CardFooter({ children , className = "" }) {
  return (
    <div className={`p-6 border-t bg-gray-50 dark:bg-gray-900 dark:border-gray-700 ${className}`}>
      {children}
    </div>
  );
}


