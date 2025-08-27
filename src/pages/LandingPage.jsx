import React from "react";
import Hero from "../components/Hero";
import RecentActivities from "../components/RecentActivities";
import Categories from "../components/Categories";
import FeaturedLocations from "../components/FeaturedLocations";
import CustomerReviews from "../components/CustomerReviews";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar"; 

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Navbar showAuthButtons={true} /> 
      {/* <Hero /> */}
      {/* <RecentActivities /> */}
      <Categories />
      {/* <FeaturedLocations />
      <CustomerReviews />
      <Footer /> */}
    </div>
  );
};

export default LandingPage;
