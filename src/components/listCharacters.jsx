import { useContext, useEffect } from "react";
import { SearchContext } from "../api/searchContext";
import useFetch from "../api/useFetch";
import "../styles/Global.css" 

const BASE_URL = "https://rickandmortyapi.com/api/character";

export default function ListCharacters({ page }) {
  const { search } = useContext(SearchContext);
  const { data: items, loading, error, fetchApi } = useFetch(BASE_URL);

  useEffect(() => {
    if (page) {
      fetchApi(`${BASE_URL}?page=${page}`);
    } else {
      fetchApi(BASE_URL);
    }
  }, [page]);

  const filtered = items.filter((char) =>
    char.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="characters-container">
      <h1>Personajes de Rick and Morty</h1>

      <button className="load-btn" onClick={() => fetchApi(`${BASE_URL}?page=${page || 1}`)}>
        Cargar personajes
      </button>

      {loading && <p>Cargando...</p>}
      {error && <p>Error al cargar personajes: {error.message}</p>}

      <div className="cards-grid">
        {filtered.length > 0 ? (
          filtered.map((char) => (
            <div key={char.id} className="card">
              <img src={char.image} alt={char.name} className="card-img" />
              <div className="card-body">
                <h2 className="card-title">{char.name}</h2>
                <p className="card-text">
                  {char.species} ({char.status})
                </p>
              </div>
            </div>
          ))
        ) : (
          <p>No hay personajes</p>
        )}
      </div>
    </div>
  );
}
