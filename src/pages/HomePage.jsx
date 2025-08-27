import React from "react";
import Hero from "../components/Hero";
import RecentActivities from "../components/RecentActivities";
import Categories from "../components/Categories";
import FeaturedLocations from "../components/FeaturedLocations";
import CustomerReviews from "../components/CustomerReviews";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar"; // Import Navbar

const HomePage = () => {
  return (
    <div className="home-page">
      <Navbar showAuthButtons={false} /> {/* Hide login/signup */}
      <Hero />
      <RecentActivities />
      <Categories />
      <FeaturedLocations />
      <CustomerReviews />
      <Footer />
    </div>
  );
};

export default HomePage;
