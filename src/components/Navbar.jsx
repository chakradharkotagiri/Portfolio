import { Outlet, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div>
      <nav className="p-4 bg-black text-white">
        <div>
            Chakradhar Kotagiri
        </div>
      </nav>

   
      <Outlet />
    </div>
  );
}
