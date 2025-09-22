export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">👕 YugiCards</h1>
        <nav className="space-x-6">
          <a href="#" className="hover:text-blue-600">Inicio</a>
          <a href="#" className="hover:text-blue-600">Yu-Gi-Oh</a>
          <a href="#" className="hover:text-blue-600">Pokemon</a>
          <a href="#" className="hover:text-blue-600">One Piece</a>
        </nav>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          Comprar
        </button>
      </div>
    </header>
  );
}