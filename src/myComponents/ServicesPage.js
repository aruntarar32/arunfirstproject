import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import ServiceSection from "./ServiceSection";
import ConditionalRendering from "./ConditionalRendering";

function ServicesPage(){

    return(
      <>

        <Header/>
          <div>
            <div className="container">
                <ServiceSection/>
                <ConditionalRendering/>
            </div>
          </div>
        <Footer/>  
      </>
    )
}

export default ServicesPage;