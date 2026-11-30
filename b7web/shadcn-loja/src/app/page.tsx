import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ProductsTab } from "@/components/products/tab";

export default function Home() {
  return (
    <div className="w-full max-w-7xl mx-auto">
      <Header />
      <ProductsTab />
      <Footer />
    </div>
  );
}
