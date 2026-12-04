import { Suspense } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { TabsSkeleton } from "@/components/products/skeleton";
import { ProductsTab } from "@/components/products/tab";

export default function Home() {
  return (
    <div className="w-full max-w-7xl mx-auto">
      <Header />
      <Suspense fallback={<TabsSkeleton />}>
        <ProductsTab />
      </Suspense>
      <Footer />
    </div>
  );
}
