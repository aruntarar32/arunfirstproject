import React from "react";
// import { FaBeer } from 'react-icons/fa';
import { BsAsterisk } from "react-icons/bs";

const Services = () => {
  // Step 1: Create an array of service objects
  const services = [
    {
      id: 1,
      icon:<BsAsterisk />,
      title: "Web Development",
      description: "Build responsive and modern websites using the latest technologies."
    },
    {
      id: 2,
      icon:<BsAsterisk />,
      title: "Mobile App Development",
      description: "Create user-friendly mobile applications for Android and iOS platforms."
    },
    {
      id: 3,
      icon:<BsAsterisk />,
      title: "UI/UX Design",
      description: "Design visually appealing and intuitive user interfaces for your product."
    },
    {
      id: 4,
      icon:<BsAsterisk />,
      title: "SEO Optimization",
      description: "Enhance your website's visibility on search engines through effective SEO strategies."
    },

    {
      id: 5,
      icon:<BsAsterisk />,
      title: "SEO Optimization",
      description: "Enhance your website's visibility on search engines through effective SEO strategies."
    },

    {
      id: 6,
      icon:<BsAsterisk />,
      title: "SEO Optimization",
      description: "Enhance your website's visibility on search engines through effective SEO strategies."
    }
    
  ];

  // Step 2: Use the .map() function to render each service dynamically
  return (
    <div>
      <div className="container">
      <h3 className="text-center">Our Services</h3>
      <div className="service-container">
        {services.map((service) => (
         
          <div key={service.id} className="service-box">
            <h3>{service.icon}</h3>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
         
        ))}
      </div>
    </div>
    </div>
  );
};

export default Services;



