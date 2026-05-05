import React from "react";
import Navbar from "./Component/Navbar.jsx";
import Product from "./Component/Product.jsx";
import Hero from "./Component/Hero.jsx";
import PricingPlans from "./Component/Pricingplans.jsx";
import Testimonials from "./Component/Testimonials.jsx";
import CompareTable from "./Component/CompareTable.jsx";
import Footer from "./Component/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Navbar />
      <Product />
      <Hero />
      <PricingPlans />
      <Testimonials />
      <CompareTable />
      <Footer />
    </div>
  );
}
