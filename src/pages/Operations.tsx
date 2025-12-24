import React from "react";
import { Link } from "react-router-dom";

const operationsItems = [
  { label: "Investment Cast", href: "/investment-cast" },
  { label: "Forged Products", href: "/forged" },
  { label: "Metals Products", href: "/metals" },
  { label: "Airframe Products", href: "/airframe" },
];

export default function Operations() {
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-wrap -m-4">
          {operationsItems.map((item, idx) => (
            <div key={idx} className="p-4 md:w-1/4">
              <Link
                to={item.href}
                className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden flex flex-col items-center justify-center p-6 hover:shadow-lg transition"
              >
                <h2 className="text-gray-900 text-lg font-medium mb-2">
                  {item.label}
                </h2>
                <p className="text-gray-500 text-sm">
                  Click to view products in this category
                </p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
