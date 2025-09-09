import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./DashboardPage.css"; // Import the new CSS

const DashboardPage = () => {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProtected = async () => {
      try {
        const res = await API.get("/protected");
        setMessage(res.data.message);
      } catch (err) {
        alert("You must log in first");
        navigate("/login");
      }
    };
    fetchProtected();
  }, [navigate]);

  return (
    <div className="dashboard-container">
      <h2>Dashboard</h2>
      <p>{message}</p>
    </div>
  );
};

export default DashboardPage;
