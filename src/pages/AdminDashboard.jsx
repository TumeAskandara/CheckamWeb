import React from "react";
import Sidebar from "../components/Sidebar";
import AdminNavbar from "../components/AdminNavbar";
import AdminProfile from "../components/AdminProfile";
import AdminActivities from "../components/AdminActivities";
import AdminActions from "../components/AdminActions";
import PerformanceChart from "../components/PerformanceChart";
import UserManagement from "../components/UserManagement";
import AddBusiness from "../components/AddBusiness";
import Footer from "../components/Footer";
import "../styles/AdminDashboard.css";

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      <Sidebar />
      <div className="main-content">
        <AdminNavbar />
        <AdminProfile />
        <AdminActivities />
        <AdminActions />
        <PerformanceChart />
        <UserManagement />
        <AddBusiness />
        <Footer />
      </div>
    </div>
  );
};

export default AdminDashboard;
