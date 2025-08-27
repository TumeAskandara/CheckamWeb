import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PageWrapper from "./components/PageWrapper"; 
import LandingPage from "./pages/LandingPage";
import RestaurantsPage from "./pages/RestaurantsPage";
import BusinessDashboard from "./pages/BusinessDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import CreateBusinessForm from "./businessDashboard/CreateBusinessForm";
import BusinessCategoryList from "./businessDashboard/BusinessCategoryList";
import BusinessManagementPage from "./businessDashboard/BusinessManagementPage";

import HomePage from "./pages/HomePage";
import Signup from "./pages/SignUpForm";
import LoginForm from "./pages/LogInForm";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="BusinessManagementPage" element={<PageWrapper> <BusinessManagementPage /></PageWrapper>} />
         <Route path="BusinessCategoryList" element={<PageWrapper> <BusinessCategoryList /></PageWrapper>} />
        <Route path="/" element={<PageWrapper> <LandingPage /></PageWrapper>} />  {/* Landing Page */}
        <Route path="/home" element={<PageWrapper> <HomePage /></PageWrapper>} />  {/* Home Page */}
         <Route path="/restaurants" element={<PageWrapper> <RestaurantsPage /> </PageWrapper>} />
         <Route path="/businessdashboard" element={<PageWrapper> <BusinessDashboard /> </PageWrapper>} />
          <Route path="/adminboard" element={<PageWrapper> <AdminDashboard /> </PageWrapper>} />
         <Route path="/signup"element={<PageWrapper> <Signup /> </PageWrapper> } />
        <Route path="/login" element={<PageWrapper> <LoginForm /> </PageWrapper>} />
      </Routes>
    </Router>
  );
};

export default App;


