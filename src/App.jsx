import './styles/App.css';
import { useState } from 'react';
import { useContext } from 'react';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { SearchProvider } from "./components/SearchProvider";
import { SearchContext } from "./api/searchContext"; 
import Characters from "./components/ListCharacters";  
import Locations from "./components/ListLocations";
import Episodes from "./components/ListEpisodes";


function AppContent() {
  const { search, setSearch } = useContext(SearchContext);
  const [ page, setPage ] = useState("");

  return (
    <>
      <nav className="navbar">
        <Link to="/characters">Personajes</Link>
        <Link to="/locations">Ubicaciones</Link>
        <Link to="/episodes">Episodios</Link>
      </nav>
      
      <div className='search'>
        <input
          type='number'
          placeholder='Busca por pagina..'
          value={page}
          onChange={(e) => setPage(e.target.value)}
        />
      </div>

      <div className='search'>
        <input
          type='text'
          placeholder='Busca por nombre..'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <Routes>
        <Route path="/characters" element={<Characters page={page}/>} />
        <Route path="/locations" element={<Locations page={page}/>} />
        <Route path="/episodes" element={<Episodes page={page}/>} />
        <Route path="/" element={<Characters page={page}/>} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <SearchProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </SearchProvider>
  );
}

export default App;
