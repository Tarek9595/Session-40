import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="w-full p-3 flex justify-center bg-gray-950 text-white">
      <div className="container flex items-center justify-between ">
        <h1>Our Shop</h1>
        <nav className="flex gap-3">
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
        </nav>
      </div>
    </header>
  );
}
