import Header from "@/components/headers/tech-501/Header";
import Hero from "@/components/homes/tech-501/Hero";
import Categories from "@/components/homes/tech-501/Categories";
import TrendingProducts from "@/components/homes/tech-501/TrendingProducts";
import Products2 from "@/components/homes/tech-501/Products2";
import Products4 from "@/components/common/Product4";
import Products3 from "@/components/homes/tech-501/Products3";
import Products5 from "@/components/homes/tech-501/Products5";
import RecentProducts from "@/components/common/RecentProducts";
import TrustSection from "@/components/homes/tech-501/TrustSection";
import WhatsAppCTA from "@/components/homes/tech-501/WhatsAppCTA";
import Footer from "@/components/footers/tech-501/Footer";


export const metadata = {
  title: "Tech-501 | Electronics Store Pakistan",
  description:
    "Shop the latest smartphones, tablets, smartwatches and accessories at Tech-501. PTA approved devices with Pakistan-wide delivery.",
};

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <div className="main-page">
        <Categories />
        <TrendingProducts />
        <Products2 />
        <Products4 />
        <Products3 />
        <Products5 />
        <TrustSection />
        <RecentProducts parentClass="tf-sp-2" />
        <WhatsAppCTA />
      </div>
      <Footer />
    </>
  );
}
