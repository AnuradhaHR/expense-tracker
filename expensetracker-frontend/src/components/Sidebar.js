import React from "react";
import { FaTachometerAlt, FaPlus, FaChartBar, FaCog } from "react-icons/fa";
import "./Dashboard.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <ul>

        <li className="active">
          <FaTachometerAlt /> Dashboard
        </li>

        <li>
          <FaPlus /> Add Transaction
        </li>

        <li>
          <FaChartBar /> Reports
        </li>

        <li>
          <FaCog /> Settings
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;