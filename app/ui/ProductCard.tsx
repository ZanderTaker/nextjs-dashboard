type ProductCardProps = {
  name: string;
  price: string;
  image: string;
};

export default function ProductCard({ name, price, image }: ProductCardProps) {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden hover:scale-105 transition-transform">
      <img src={image} alt={name} className="w-full h-64 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold">{name}</h3>
        <p className="text-blue-600 font-bold">{price}</p>
        <button className="mt-2 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}