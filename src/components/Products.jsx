import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Products = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const getProducts = async () => {
    const fetchProducts = await fetch('https://fakestoreapi.com/products');
    const result = await fetchProducts.json();
    setProducts(result);
    setLoading(false);
  }


  useEffect(() => {
    getProducts();
  }, [])

  const showDetails = (curVal) => {
    let id = curVal.id
    navigate(`/user/${id}`);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
            Shop<span className="text-indigo-600">.</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">Discover our curated collection</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((curVal) => (
              <div
                key={curVal.id}
                onClick={() => showDetails(curVal)}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer border border-slate-100 hover:-translate-y-1"
              >
                <div className="relative bg-slate-50 p-6 h-64 flex items-center justify-center overflow-hidden">
                  <img
                    src={curVal.image}
                    alt={curVal.title}
                    className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-medium px-2.5 py-1 rounded-full capitalize">
                    {curVal.category}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-semibold text-slate-800 text-base line-clamp-2 min-h-[3rem] group-hover:text-indigo-600 transition-colors">
                    {curVal.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-2 line-clamp-2">
                    {curVal.description}
                  </p>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                    <span className="text-2xl font-bold text-slate-900">
                      ${curVal.price}
                    </span>
                    <div className="flex items-center gap-1 text-amber-500">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-sm font-medium text-slate-700">
                        {curVal.rating?.rate}
                      </span>
                    </div>
                  </div>

                  <button className="w-full mt-4 bg-slate-900 hover:bg-indigo-600 text-white font-medium py-2.5 rounded-lg transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg">Sorry! No product available currently.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default Products;
