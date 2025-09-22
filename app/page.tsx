import Header from "./ui/Header";
import Hero from "./ui/Hero";
import ProductList from "./ui/ProductList";
import Footer from "./ui/Footer";

export default function Page() {
  return (
    <main>
      <Header />
      <Hero />
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Productos Destacados</h2>
        <ProductList />
      </section>
      <Footer />
    </main>
  );
}