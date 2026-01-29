import toast from "react-hot-toast";
import noImg from "../assets/product-not-found.jpg";
import { CartCount, useCart } from "../Store";

export default function propsCard({ product }) {
  let domain = "https://store.skyready.online";
  let productImg = domain + product.coverImg?.url;

  const { setCartCount } = CartCount();

  const { cart, setCart } = useCart();

  const handleProduct = (product) => {
    setCartCount;
    setCart(product);
    toast.success("Product Added to Cart !");
  };
  return (
    <div className="card bg-white text-gray-900 border shadow-sm">
      <figure className="px-4 pt-4 overflow-hidden">
        <img
          src={product.coverImg?.url ? productImg : noImg}
          alt={product.name}
          className="rounded-xl group-hover:scale-105 transition-transform duration-500 object-contain h-64 w-full"
        />
      </figure>
      <div className="card-body">
        <div className="flex justify-between items-start">
          <h2 className="card-title text-primary font-bold text-ellipsis max-w-[50%]">
            {product.name}
          </h2>
          <span className="text-lg font-bold text-success">
            ${product.price}
          </span>
        </div>

        <p className="text-sm text-gray-500 leading-relaxed">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore
          inventore labore.
        </p>

        <div className="flex items-center gap-1 my-2">
          <div className="rating rating-xs">
            {[1, 2, 3, 4, 5].map((star) => (
              <input
                key={star}
                type="radio"
                name="rating-5"
                className="mask mask-star-2 bg-orange-400"
                defaultChecked={star === 4}
                readOnly
              />
            ))}
          </div>
          <span className="text-xs text-gray-400">(4.5)</span>
        </div>

        <div className="card-actions justify-end mt-4">
          <button className="btn btn-ghost btn-sm hover:bg-base-200">
            Details
          </button>
          <button
            className="btn btn-primary btn-md gap-2 shadow-lg"
            onClick={() => handleProduct(product)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
