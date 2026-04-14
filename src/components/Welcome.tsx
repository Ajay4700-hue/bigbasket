"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart,
  Truck,
  Leaf,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Fresh Products",
    desc: "Farm fresh fruits & vegetables daily",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Get delivery within 30–60 minutes",
  },
  {
    icon: BadgeCheck,
    title: "Quality Assured",
    desc: "100% quality checked products",
  },
];

type propType = {
  nextStep: (n: number) => void;
};
export default function Welcome({ nextStep }: propType) {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-yellow-50 px-4 overflow-hidden">
      {/* Background blur circles */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-green-200 rounded-full blur-3xl opacity-40" />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-yellow-200 rounded-full blur-3xl opacity-40" />

      {/* MAIN CONTAINER */}
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center z-10">
        {/* LEFT SECTION */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left"
        >
          {/* Logo */}
          <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
            <ShoppingCart className="text-green-600" />
            <h1 className="text-2xl font-bold text-green-700">
              BigBasket Clone
            </h1>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-800 leading-tight">
            Groceries delivered <br />
            <span className="text-green-600">in minutes</span>
          </h2>

          {/* Description */}
          <p className="mt-4 text-gray-600 text-sm md:text-base">
            Fresh fruits, vegetables,  electronic,dairy & daily essentials delivered fast to
            your doorstep with premium quality assurance.
          </p>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 bg-green-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 mx-auto md:mx-0 shadow-lg hover:bg-green-700 transition"
            onClick={() => nextStep(2)}
          >
            Next
            <ArrowRight size={18} />
          </motion.button>
        </motion.div>

        {/* RIGHT SECTION */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="grid gap-5"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ scale: 1.03 }}
                className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-md border border-gray-100"
              >
                <div className="p-3 bg-green-100 rounded-xl">
                  <Icon className="text-green-600" />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-500">{feature.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
