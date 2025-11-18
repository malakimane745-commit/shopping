import React, { useState, useEffect } from "react";
import product1 from "../assets/product1.jpg";
import product2 from "../assets/product2.jpg";
import product3 from "../assets/product3.jpg";
import product4 from "../assets/product4.jpg";
import product5 from "../assets/product5.jpg";
import product6 from "../assets/product6.jpg";
import product7 from "../assets/product7.jpg";
import product8 from "../assets/product8.jpg"; 

import { 
    FiChevronRight, 
    FiChevronLeft, 
    FiHeart, 
    FiStar, 
    FiShoppingCart 
} from "react-icons/fi";

const Products = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [productPerPage, setProductPerPage] = useState(4);

  const products = [
    { id: 1, name: "Floral", price: 99.99, rating: 4.5, image: product1, discount: 20 },
    { id: 2, name: "Oriental", price: 199.99, rating: 4.2, image: product2, discount: 15 },
    { id: 3, name: "Woody", price: 79.99, rating: 4.7, image: product3, discount: 10 },
    { id: 4, name: "Fruity", price: 49.99, rating: 4.6, image: product4, discount: 0 },
    { id: 5, name: "Citrus", price: 89.99, rating: 4.5, image: product5, discount: 25 },
    { id: 6, name: "Aromatic", price: 100, rating: 4.8, image: product6, discount: 5 },
    { id: 7, name: "Chypre", price: 150, rating: 4.1, image: product7, discount: 5 },
    { id: 8, name: "Leathery", price: 200, rating: 4.3, image: product8, discount: 5 },
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setProductPerPage(1);
      else if (window.innerWidth < 768) setProductPerPage(2);
      else if (window.innerWidth < 1024) setProductPerPage(3);
      else setProductPerPage(4);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalSlides = Math.ceil(products.length / productPerPage);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));

  const visibleProducts = products.slice(
    currentSlide * productPerPage,
    (currentSlide + 1) * productPerPage
  );

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-amber-900">Featured Products</h2>

          <div className="flex space-x-4">
            <button
              onClick={prevSlide}
              className="p-2 rounded-full bg-white shadow hover:bg-pink-100 text-pink-600"
            >
              <FiChevronLeft size={24} />
            </button>

            <button
              onClick={nextSlide}
              className="p-2 rounded-full bg-white shadow hover:bg-pink-100 text-pink-600"
            >
              <FiChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* PRODUCTS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transition"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover"
                />

                {/* DISCOUNT */}
                {product.discount > 0 && (
                  <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    -{product.discount}%
                  </span>
                )}

                {/* LIKE BUTTON */}
                <button className="absolute top-3 left-3 p-2 bg-white rounded-full shadow hover:bg-pink-100">
                  <FiHeart size={18} />
                </button>
              </div>

              {/* CONTENT */}
              <div className="p-4">
                {/* RATING */}
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      size={16}
                      className={
                        i < Math.floor(product.rating)
                          ? "text-yellow-400"
                          : "text-gray-300"
                      }
                    />
                  ))}
                  <span className="text-sm text-gray-500 ml-1">
                    ({product.rating})
                  </span>
                </div>

                <h3 className="text-lg font-semibold">{product.name}</h3>

                {/* PRICE */}
                <div className="flex justify-between items-center mt-2">
                  <span className="text-lg font-bold text-pink-600">
                    ${(product.price * (1 - product.discount / 100)).toFixed(2)}
                  </span>

                  {product.discount > 0 && (
                    <span className="text-sm text-gray-400 line-through">
                      ${product.price.toFixed(2)}
                    </span>
                  )}

                  <button className="p-2 bg-pink-950 text-white rounded-full hover:bg-pink-700">
                    <FiShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DOTS */}
        <div className="flex justify-center mt-6 space-x-2">
          {[...Array(totalSlides)].map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full ${
                currentSlide === index ? "bg-pink-950" : "bg-gray-400"
              }`}
            ></button>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Products;
