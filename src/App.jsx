import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter as Router,Route,Routes} from 'react-router-dom'
import Navbars from './components/Navbar.jsx';
import Banner from './components/Banner.jsx';
import MainComponents from './components/Home.jsx';
import LandingPage from './components/Home.jsx';
import UserHome from './components/ClientInterface.jsx';
import MistryDashboard from './components/MistryInterface.jsx';
import SearchResults from './components/Mistryseperate.jsx';
import Loginform from './components/Login.jsx'
import MistryRegistration from './components/Register.jsx'
import Registered from './components/ClietRegiser.jsx'
import Navbarn from './components/Modernbar.jsx'

function App() {
 

  return (
    <>
      {/* <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/user" element={<UserHome />} />
        <Route path="/mistry" element={<MistryDashboard />} />
        <Route path="/search" element={<SearchResults />} />
         <Route path="/login/:type" element={<Loginform />} />
          <Route path="/register" element={<MistryRegistration/>} />
           <Route path="/clientregister" element={<Registered/>} />
      </Routes>
    </Router> */}

     <Navbarn/>
    </>
  )
}

export default App
