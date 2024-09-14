import React from 'react';
import Header from './Header';
import SliderComponent from './SliderComponent';
import AboutSection from './AboutSection';
import Students from './Students';
import ClassComponent from './ClassComponent';
import Learning from './Learning';
import Footer from './Footer';
import ServiceSection from './ServiceSection';



export default function HomePage() {
  return <>
    
      <div className="">
        <Header/>
        <SliderComponent/>
        <AboutSection/>
        <ServiceSection/>
        <Students name="Arun Kumar" email="aruntarar32@gmail.com" details={{Mobile:8383013873, address:"Delhi", Pin : 110059 }}/>
        <Students name="Manish Kumar" email="manishtarar32@gmail.com" details={{Mobile:9568342755, address:"Mumbai", Pin : 220058 }}/>
        <ClassComponent name="Mukesh" email="mukesh_sharma@gmail.com"/>
        <Learning/>
        
        <Footer/>
      
      </div>
      </>
  
}
