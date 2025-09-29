import { useContext, useEffect } from "react";
import { SearchContext } from "../api/searchContext";
import useFetch from "../api/useFetch";
import "../styles/Global.css";

const BASE_URL = "https://rickandmortyapi.com/api/episode";

export default function Listepisodes({ page }) {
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
    <div className="episodes-container">
      <h1>Episodios de Rick and Morty</h1>

      <button className="load-btn" onClick={() => fetchApi(`${BASE_URL}?page=${page || 1}`)}>
        Cargar episodios
      </button>

      {loading && <p>Cargando...</p>}
      {error && <p>Error al cargar Episodios: {error.message}</p>}

      <div className="episodes-grid">
        {filtered.length > 0 ? (
            filtered.map((epi) => (
                <div key={epi.id} className="episode-card">
                <div className="card-body">
                    <h2 className="card-title">{epi.name}</h2>
                    <p className="card-text"><strong>Fecha al aire:</strong> {epi.air_date}</p>
                    <p className="card-text"><strong>Código:</strong> {epi.episode}</p>
                    <p className="card-text">
                    <strong>Personajes:</strong> {epi.characters.length}
                    </p>
                </div>
                </div>
            ))
            ) : (
            <p>No hay episodios</p>
            )}
      </div>
    </div>
  );
}
