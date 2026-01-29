import { BrowserRouter, Route, Routes } from "react-router-dom";
import Shop from "./Pages/Shop";
import Header from "./Components/Header";
import Cart from "./Pages/Cart";
import { Toaster } from "react-hot-toast";
export default function App() {
  return (
    <div className="w-full h-dvh overflow-auto bg-gray-100" data-theme="light">
      <Toaster />
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<h1>Error 404 | Page Not Found</h1>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
