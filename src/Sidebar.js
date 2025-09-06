import React from 'react';
import './Sidebar.css';
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="sidebar bg-light">
      <div className="sidebar-header">
        <h2 className="text-center">Smile Studio</h2>
      </div>
      <ul className="nav flex-column">
        <li className="nav-item">
          <Link className="nav-link" to="/">
            <i className="bi bi-house-door"></i> Home
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/">
            <i className="bi bi-journal-medical"></i> Services
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/doctors">
            <i className="bi bi-person-badge"></i> Doctors
          </Link>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">
            <i className="bi bi-star"></i> Reviews
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">
            <i className="bi bi-telephone"></i> Contact
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">
            <i className="bi bi-person"></i> Profile
          </a>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
