"use client";
import { useEffect, useState } from "react";
import ProductCard from "../../ui/ProductCard";

type Card = {
  id: number | string;
  name: string;
  image_url?: string; // Yu-Gi-Oh
  card_prices?: { cardmarket_price: string }[]; // Yu-Gi-Oh
  images?: { small?: string; large?: string }; // Pokémon
  tcgplayer?: {
    prices?: {
      normal?: { market?: number };
      holofoil?: { market?: number };
      reverseHolofoil?: { market?: number };
    };
  };
  card_images?: { image_url: string }[]; // Yu-Gi-Oh
  image_url_english?: string; // Digimon TCG antiguas
  // Propiedades de API TCG (para Digimon)
  images_api?: { small?: string; large?: string };
  price_api?: number; // si hay precios allí
};

export default function TopCards({
  category,
}: {
  category: "yugioh" | "pokemon" | "digimon";
}) {
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(false);
  const [cache, setCache] = useState<Record<string, Card[]>>({});

  useEffect(() => {
    if (cache[category]) {
      setCards(cache[category]);
      return;
    }

    let url = "";
    let isDigimonAPI_TCG = false;

    if (category === "yugioh") {
      url = "https://db.ygoprodeck.com/api/v7/cardinfo.php";
    } else if (category === "pokemon") {
      url =
        "https://api.pokemontcg.io/v2/cards?pageSize=50&orderBy=-tcgplayer.prices.holofoil.market";
    } else if (category === "digimon") {
      // API TCG endpoint
      url = "https://api.apitcg.com/cards?game=digimon&limit=5"; 
      isDigimonAPI_TCG = true;
    }

    setLoading(true);

    fetch(url, {
      headers: category === "pokemon" ? { "X-Api-Key": "" } : {},
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data: any) => {
        let result: Card[] = [];

        if (category === "yugioh" && Array.isArray(data.data)) {
          result = data.data
            .filter((c: any) => c.card_prices && c.card_prices[0]?.cardmarket_price)
            .sort(
              (a: any, b: any) =>
                parseFloat(b.card_prices[0].cardmarket_price) -
                parseFloat(a.card_prices[0].cardmarket_price)
            )
            .slice(0, 5);
        } else if (category === "pokemon" && Array.isArray(data.data)) {
          result = data.data
            .filter((c: any) => c.tcgplayer?.prices?.holofoil?.market && c.images?.small)
            .sort(
              (a: any, b: any) =>
                (b.tcgplayer.prices.holofoil.market || 0) -
                (a.tcgplayer.prices.holofoil.market || 0)
            )
            .slice(0, 5);
        } else if (category === "digimon" && isDigimonAPI_TCG && Array.isArray(data.cards)) {
          // Ejemplo si API TCG usa `cards` en la respuesta
          result = data.cards.slice(0, 5).map((c: any) => ({
            id: c.id,
            name: c.name,
            images_api: {
              small: c.images?.small,
              large: c.images?.large,
            },
            // si API TCG provee precios:
            price_api: c.price?.market ?? null,
          }));
        }

        setCards(result);
        setCache((prev) => ({ ...prev, [category]: result }));
      })
      .catch((err) => {
        console.error("Error al obtener datos:", err);
        setCards([]);
      })
      .finally(() => setLoading(false));
  }, [category, cache]);

  if (loading) {
    return <p className="text-center text-gray-500">Cargando cartas...</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
      {cards.map((card, i) => (
        <ProductCard
          key={i}
          name={card.name}
          price={
            category === "yugioh"
              ? `$${card.card_prices?.[0]?.cardmarket_price || "N/A"}`
              : category === "pokemon"
              ? `$${card.tcgplayer?.prices?.holofoil?.market?.toFixed(2) || "N/A"}`
              : // para digimon con API TCG:
                card.price_api !== undefined && card.price_api !== null
              ? `$${card.price_api.toFixed(2)}`
              : "N/A"
          }
          image={
            category === "digimon" && card.images_api?.small
              ? card.images_api.small
              : card.image_url ||
                card.images?.small ||
                card.card_images?.[0]?.image_url ||
                card.image_url_english ||
                "/placeholder.jpg"
          }
        />
      ))}
    </div>
  );
}
