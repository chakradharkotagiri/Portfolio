import { Outlet, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="font-serif">
      <nav className="p-4 bg-black text-lg  text-white">
        <div className="flex justify-between">
          <div>Chakradhar Kotagiri</div>
          <div className="flex  w-1/4 justify-around">
            <div>Skills</div>
            <div>Projects</div>
            <div>Contact</div>
          </div>
        </div>
      </nav>

      <Outlet />
    </div>
  );
}
