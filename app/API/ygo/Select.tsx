"use client";
import { useState } from "react"; 
import TopCards from "./topcards"; 

export default function TopCardsWrapper() {
  const [category, setCategory] = useState<"yugioh" | "pokemon" | "digimon">(
    "yugioh"
  );

  return (
    <div className="space-y-6">
      {/* Selector */}
      <div className="flex gap-4 justify-center">
        <button
          onClick={() => setCategory("yugioh")}
          className={`px-4 py-2 rounded-lg ${
            category === "yugioh"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Yu-Gi-Oh
        </button>
        <button
          onClick={() => setCategory("pokemon")}
          className={`px-4 py-2 rounded-lg ${
            category === "pokemon"
              ? "bg-green-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Pokémon
        </button>
        <button
          onClick={() => setCategory("digimon")}
          className={`px-4 py-2 rounded-lg ${
            category === "digimon"
              ? "bg-red-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Digimon
        </button>
      </div>

      {/* Render dinámico */}
      <TopCards category={category} />
    </div>
  );
}