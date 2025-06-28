import { Navbar } from "../../components/admin-panel/navbar";
export function ContentLayout({ title, children , className = "" }) {
  return (
    <div>
      <Navbar title={title} />
     
      <div className={`container pt-8 pb-8 px-4 sm:px-8 ${className}`}>{children}</div>
    </div>
  );
}

