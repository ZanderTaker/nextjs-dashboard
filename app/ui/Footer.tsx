export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 py-6 mt-12">
      <div className="max-w-6xl mx-auto px-4 flex justify-between">
        <p>© 2025 MiTienda. Todos los derechos reservados.</p>
        <nav className="space-x-4">
          <a href="#" className="hover:text-white">Privacidad</a>
          <a href="#" className="hover:text-white">Términos</a>
        </nav>
      </div>
    </footer>
  );
}