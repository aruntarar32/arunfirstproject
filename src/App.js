
import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './myComponents/HomePage';
import AboutPageContainer from './myComponents/AboutPageContainer';
import ServicesPage from './myComponents/ServicesPage';
import Page404 from './myComponents/Page404';






function App() {
 
  return (
      <>
      
          <BrowserRouter> 
         
              <Routes>
                <Route path="/"  element={<HomePage/>}/>
                <Route path="/AboutPageContainer"  element={<AboutPageContainer/>}/>
                <Route path="/ServicesPage"  element={<ServicesPage/>}/>
                <Route path="/*" element={<Page404/>}/>
                {/* <Route path="/*"  element={<Navigate to="/" />}   /> */}
            </Routes>
          </BrowserRouter> 
      </>
  )
}

export default App;




