import React from "react";
import DashboardHeader from "../components/DashboardHeader";
import BusinessProfile from "../components/BusinessProfile";
import UploadedImages from "../components/UploadedImages";
import OperationalHours from "../components/OperationalHours";
import ServicesOffered from "../components/ServicesOffered";
import ContactInfo from "../components/ContactInfo";
import CustomerFeedback from "../components/CustomerFeedback";
import Favorites from "../components/Favorites";
import ClaimBusiness from "../components/ClaimBusiness";
import Footer from "../components/Footer";
import "../styles/Dashboard.css";

const BusinessDashboard = () => {
  return (
    <div>
      <DashboardHeader />
      <BusinessProfile />
      <UploadedImages />
      <OperationalHours />
      <ServicesOffered />
      <ContactInfo />
      <CustomerFeedback />
      <Favorites />
      <ClaimBusiness />
        <Footer />
    </div>
  );
};

export default BusinessDashboard;
