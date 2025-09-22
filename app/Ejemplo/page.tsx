
// Update the import path to the correct relative path if GridLayout exists in the 'ui' folder
import {GridLayout} from "../ui/GridLayout";

export default async function Page() {
  // Llamada a la API (Server Component)
  const res = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu", {
    cache: "no-store",
  });
  const pokemon = await res.json();

  return (
    <GridLayout
      sidebar={
        <div>
          <h2 className="text-xl font-bold capitalize">{pokemon.name}</h2>
          <ul className="mt-4 space-y-2">
            <li> Peso: {pokemon.weight}</li>
            <li> Altura: {pokemon.height}</li>
            <li> Exp base: {pokemon.base_experience}</li>
            <li>
               Tipos:{" "}
              {pokemon.types.map((t: any) => t.type.name).join(", ")}
            </li>
          </ul>
        </div>
      }
    >
      <div className="flex flex-col items-center">
        <img
          src={pokemon.sprites.other["official-artwork"].front_default}
          alt={pokemon.name}
          className="w-64 h-64 object-contain"
        />
      </div>
    </GridLayout>
  );
}
