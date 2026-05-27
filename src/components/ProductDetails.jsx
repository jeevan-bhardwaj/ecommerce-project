import React from "react";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ProductDetails = () => {

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState();

  const { id } = useParams();
  const navigate = useNavigate();

  const getProduct = async () => {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    const result = await response.json();
    setProduct(result);
    setLoading(false);
  }


  useEffect(() => {
    getProduct();
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex justify-center items-center">
        <p className="text-slate-500 text-lg">Products are not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-700 hover:text-indigo-600 font-medium transition-colors group"
          >
            <svg
              className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back
          </button>

          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Shop<span className="text-indigo-600">.</span>
          </h1>

          <input 
          type="search"
          name="search"
          value={search}
          className="border-1 radius-2"/>

        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            <div className="bg-slate-50 p-10 flex items-center justify-center min-h-[500px]">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-[450px] max-w-full object-contain hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="p-10 flex flex-col">
              <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide w-fit">
                {product.category}
              </span>

              <h2 className="text-3xl font-bold text-slate-900 mt-4 leading-tight">
                {product.title}
              </h2>

              <div className="flex items-center gap-3 mt-4">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.round(product.rating?.rate || 0)
                          ? "fill-current"
                          : "text-slate-300 fill-current"
                      }`}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-slate-600 font-medium">
                  {product.rating?.rate} ({product.rating?.count} reviews)
                </span>
              </div>

              <p className="text-slate-600 mt-6 leading-relaxed">
                {product.description}
              </p>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold text-slate-900">
                    ${product.price}
                  </span>
                  <span className="text-sm text-slate-400 line-through">
                    ${(product.price * 1.3).toFixed(2)}
                  </span>
                  <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    23% OFF
                  </span>
                </div>
                <p className="text-sm text-emerald-600 mt-2 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  In stock & ready to ship
                </p>
              </div>

              <div className="flex gap-3 mt-8">
                <button className="flex-1 bg-slate-900 hover:bg-indigo-600 text-white font-semibold py-3.5 rounded-xl transition-colors">
                  Add to Cart
                </button>
                <button className="px-5 border-2 border-slate-200 hover:border-indigo-600 hover:text-indigo-600 text-slate-700 font-semibold rounded-xl transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </button>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  )
}

export default ProductDetails;
