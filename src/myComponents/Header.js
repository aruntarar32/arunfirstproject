import React from 'react';
import { NavLink } from 'react-router-dom';
import Breadcrumb from './Breadcrumb';
import Button from 'react-bootstrap/Button';
import Stack from 'react-bootstrap/Stack';

export default function Header() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg bg_nav">
        <div className="container">
          <NavLink className="navbar-brand" to="/">
            <img src={process.env.PUBLIC_URL + "/logo.png"} width="150px" alt="Logo" />
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNavAltMarkup">
            <div className="navbar-nav">
              <NavLink className="nav-link" exact="true" to="/">Home</NavLink>
              <NavLink className="nav-link" to="/AboutPageContainer">About</NavLink>

              {/* Dropdown for Services */}
              <div className="nav-item dropdown">
                <NavLink
                  className="nav-link dropdown-toggle"
                  to="/ServicesPage"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Services
                </NavLink>
                <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                  <li><NavLink className="dropdown-item" to="/ServicesPage">Web Development</NavLink></li>
                  <li><NavLink className="dropdown-item" to="/services/mobile-development">Mobile App Development</NavLink></li>
                  <li><NavLink className="dropdown-item" to="/services/seo">SEO Services</NavLink></li>
                  <li><NavLink className="dropdown-item" to="/services/graphic-design">Graphic Design</NavLink></li>
                  <li><NavLink className="dropdown-item" to="/services/cloud-computing">Cloud Computing</NavLink></li>
                </ul>
              </div>

              <NavLink className="nav-link" to="/Blog">Blog</NavLink>
              <NavLink className="nav-link" to="/Contact">Contact</NavLink>
            </div>
            
            <Button>Apply Now</Button>
              
           
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <Breadcrumb />
    </div>
  );
}
