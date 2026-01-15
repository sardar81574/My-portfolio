import { useState } from 'react';

import './App.css';
import { LoadingScreen } from './components/LoadingScreen'; 
import { Navbar } from './components/sections/Navbar';
import { MoblieMenu } from './components/MoblieMenu';
import { Home } from './components/sections/Home';
import { About } from './components/sections/About';
import { Project } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';
import "./index.css";

function App() {
const [isLoaded, setIsLoaded] = useState(false);
const [menuOpen, setMenuOpen] = useState(false)
  return( 

    <> 
  {!isLoaded && <LoadingScreen onComplete ={() => setIsLoaded(true)}/>}{""}
    <div className={'min-h-screen items-center justify-between transition-opacity  duration-700 ${is loaded ? "opacity-100": "opacity-0"} bg-black text-gray-100'}>

    <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
     <MoblieMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
     <Home/>
     <About/>
     <Project/>
     <Contact/>
    

    </div>
  </>

  );
}


export default App;
