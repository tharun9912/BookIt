import { useState } from 'react';
import {BrowserRouter,Routes,Route} from "react-router-dom"
import './App.css';
import Header from './components/Header';
import Home from './components/Home';
import ViewExperienceDetail from './components/ViewExperienceDetail';
import Checkout from './components/Checkout';
import Confirmation from './components/Confirmation';

function App() {
  const [experiences, setExperiences] = useState([]);
  const [searchQuery, setSearchQuery] = useState(""); // ✅ new state for search

  return (
    <>
     <Header setSearchQuery={setSearchQuery} />
    <BrowserRouter>
       <Routes>
          <Route path="/" element={ <Home experiences={experiences} setExperiences={setExperiences} searchQuery={searchQuery} />}/>
          <Route  path="/experience/:id" element={<ViewExperienceDetail/>}/>
          <Route path="/checkout" element={<Checkout/>}/>
          <Route path="/confirmation" element ={<Confirmation/>}/>
       </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
