import React from "react";
import { Star } from "lucide-react";

export default function Smartphones() {
  const smartphones = [
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      brand: "Apple",
      price: 1399,
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1695563989567-bfe5a9ee31e3?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      brand: "Samsung",
      price: 1299,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1606813902937-9e2d5e36d99b?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      name: "Google Pixel 8 Pro",
      brand: "Google",
      price: 999,
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1697724413421-22d1e9f276b5?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      name: "OnePlus 12",
      brand: "OnePlus",
      price: 899,
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1618354691797-4ec3c86e3f84?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 5,
      name: "Xiaomi 14 Pro",
      brand: "Xiaomi",
      price: 799,
      rating: 4.3,
      image:
        "https://images.unsplash.com/photo-1580894894519-fdfd6b15f5d5?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 6,
      name: "Nothing Phone 2",
      brand: "Nothing",
      price: 749,
      rating: 4.4,
      image:
        "https://images.unsplash.com/photo-1687763980042-2a25e9cb5d3e?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        📱 Latest Smartphones
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {smartphones.map((phone) => (
          <div
            key={phone.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 p-4 flex flex-col"
          >
            <img
              src={phone.image}
              alt={phone.name}
              className="rounded-xl h-48 w-full object-cover mb-4"
            />
            <h3 className="font-semibold text-lg text-gray-900">
              {phone.name}
            </h3>
            <p className="text-sm text-gray-500">{phone.brand}</p>

            <div className="flex items-center justify-between mt-2">
              <span className="text-blue-600 font-bold text-lg">
                ${phone.price}
              </span>
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="ml-1 text-sm text-gray-600">
                  {phone.rating}
                </span>
              </div>
            </div>

            <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-all">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
