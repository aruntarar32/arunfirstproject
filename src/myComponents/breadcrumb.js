// Breadcrumb.js
import React from "react";
import { Link, useLocation } from "react-router-dom";

const Breadcrumb = () => {
  const location = useLocation();

  // Split the current path and filter empty strings (in case of trailing slashes)
  const pathnames = location.pathname.split("/").filter((x) => x);

  // Don't render breadcrumb on the homepage
  if (location.pathname === "/") {
    return null;
  }

  return (
    <div className="breadcrumbBackground">
      <div className="container">
        <nav aria-label="breadcrumb">
          <ul className="breadcrumb">
            <li>
              <Link to="/">Home</Link>
            </li>
            {pathnames.map((value, index) => {
              const to = `/${pathnames.slice(0, index + 1).join("/")}`;

              return (
                <li
                  key={to}
                  className={
                    index === pathnames.length - 1
                      ? "breadcrumb-item active"
                      : "breadcrumb-item"
                  }
                >
                  {index === pathnames.length - 1 ? (
                    value
                  ) : (
                    <Link to={to}>{value}</Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Breadcrumb;
