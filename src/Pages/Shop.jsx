import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "../Components/ProductCard";

export default function Shop() {
  let domain = "https://store.skyready.online";
  const [products, setProducts] = useState([]);
  const [cats, setCats] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);

  useEffect(() => {
    let endPoint = "/api/products?populate=*";
    let url = domain + endPoint;

    axios.get(url).then((res) => {
      let dataFromApi = res.data.data;
      setProducts(dataFromApi);
    });

    let endPoint2 = "/api/categories";
    let url2 = domain + endPoint2;

    axios.get(url2).then((res) => {
      let productCats = res.data.data;
      setCats(productCats);
    });

    console.log(products);
  }, []);

  const showCategotyProducts = (id) => {
    setActiveCategory(id);
    let endPoint = "/api/categories/" + id;
    let url = domain + endPoint;

    axios
      .get(url, {
        params: { populate: { products: { populate: "*" } } },
      })
      .then((res) => {
        let catProducts = res.data.data.products;
        setProducts(catProducts);
      });
  };

  const getAllProducts = () => {
    setActiveCategory(null);
    let endPoint = "/api/products?populate=*";
    let url = domain + endPoint;
    axios.get(url).then((res) => {
      let productFromAPI = res.data.data;
      setProducts(productFromAPI);
    });
  };
  return (
    <div className="w-full flex justify-center">
      <div className="container">
        <h1 className="text-2xl my-3 text-center text-gray-900 font-bold">
          Our Products
        </h1>
        <div className="w-full flex justify-center gap-3">
          {cats.map((el) => {
            return (
              <button
                onClick={() => showCategotyProducts(el.documentId)}
                key={el.documentId}
                className={
                  activeCategory == el.documentId
                    ? "btn btn-neutral"
                    : "btn btn-info"
                }
              >
                {el.name}
              </button>
            );
          })}
          <button className="btn btn-error" onClick={getAllProducts}>
            All Products
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-3 p-4">
          {products.map((el) => {
            return <ProductCard key={el.documentId} product={el} />;
          })}
        </div>
      </div>
    </div>
  );
}
