import React from "react";
import { Link } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { FaPlusCircle } from "react-icons/fa";
import { FaChartBar } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import "./Dashboard.css";

function Sidebar() {
  return (
    <div className="sidebar">

      <ul>

        <li>
          <Link to="/">
            <MdDashboard className="icon" /> Dashboard
          </Link>
        </li>

        <li>
          <Link to="/add">
            <FaPlusCircle className="icon" /> Add Transaction
          </Link>
        </li>

        <li>
          <Link to="/reports">
            <FaChartBar className="icon" /> Reports
          </Link>
        </li>

        <li>
          <Link to="/settings">
            <IoSettingsSharp className="icon" /> Settings
          </Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;