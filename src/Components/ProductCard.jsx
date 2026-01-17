import noImg from "../assets/product-not-found.jpg";

export default function propsCard({ product }) {
  let domain = "https://store.skyready.online";
  let productImg = domain + product.coverImg?.url;
  return (
    <div className="card bg-white text-gray-900 border shadow-sm">
      <figure className="w-full h-100 bg-white p-4 ">
        <img
          className="w-full h-full object-contain"
          src={product.coverImg?.url ? productImg : noImg}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{product.name}</h2>
        <p>Price : $ {product.price}</p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary w-full">Add To Cart</button>
        </div>
      </div>
    </div>
  );
}
