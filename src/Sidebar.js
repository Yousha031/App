import React from 'react';
import './Sidebar.css';

function Sidebar() {
  return (
    <div className="sidebar bg-light">
      <div className="sidebar-header">
        <h2 className="text-center">Smile Studio</h2>
      </div>
      <ul className="nav flex-column">
        <li className="nav-item">
          <a className="nav-link" href="#">
            <i className="bi bi-house-door"></i> Home
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link active" href="#">
            <i className="bi bi-journal-medical"></i> Services
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">
            <i className="bi bi-person-badge"></i> Doctors
          </a>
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
