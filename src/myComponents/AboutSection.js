import React from "react";
import { useState } from "react";
import aboutDog from "../images/dog.jpg";


export default function AboutSection() {
  const [data, secondVariable] = useState(0);

  function setData() {
    secondVariable(data + 1);
  }

  return (
    <div>
      <div className="about-section">
        <div className="container">
        
          <div className="row pt-5">
            <div className="col-sm-4">
            <img className="img-fluid" src={aboutDog} alt="picName"/>
              
            </div>
            <div className="col-sm-8">
              <h3>Welcome to about</h3>
              <h5>Title description, Dec 7, 2020</h5>
              
              <p>
                Sunt in culpa qui officia deserunt mollit anim id est laborum
                consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                labore et dolore magna aliqua. Ut enim ad minim veniam, quis
                nostrud exercitation ullamco.
              </p>
            </div>
          </div>
          <h5>{data}</h5>
          <button className="btn  btn-outline-danger" onClick={setData}>
            {" "}
            Click me
          </button>
        </div>
      </div>
    </div>
  );
}
