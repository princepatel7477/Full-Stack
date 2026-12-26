
import { useEffect, useState } from "react";
import api from "../config/AxiosConfig";
import { AiOutlineLoading } from "react-icons/ai";
import { VscErrorCompact } from "react-icons/vsc";
import { TfiFaceSad } from "react-icons/tfi";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      {loading ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="text-6xl">
            <AiOutlineLoading className="animate-spin text-green-500" />
          </div>
        </div>
      ) : error ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <VscErrorCompact className="text-red-500 text-6xl" />
            {error}
          </div>
        </div>
      ) : products.length > 0 ? (
        <div className="w-full min-h-[90vh] bg-gray-100 p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-md border p-4 hover:shadow-xl transition"
              >
                <div className="w-full h-48 flex justify-center items-center bg-gray-50 rounded-lg">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-40 w-full object-contain"
                  />
                </div>

                <h2 className="font-bold text-lg mt-4 line-clamp-2">
                  {item.title}
                </h2>

                <p className="text-green-600 font-bold text-xl mt-3">
                  ${item.price}
                </p>

                <button className="w-full bg-green-500 text-white py-2 rounded-lg mt-4 hover:bg-green-600">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <TfiFaceSad className="text-red-500 text-6xl" />
            {"No item Found"}
          </div>
        </div>
      )}
    </>
  );
};

export default Products;
