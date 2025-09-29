import { useContext, useEffect } from "react";
import { SearchContext } from "../api/searchContext";
import useFetch from "../api/useFetch";
import "../styles/Global.css";

const BASE_URL = "https://rickandmortyapi.com/api/location";

export default function ListLocations( {page} ) {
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
    <div className="locations-container">
      <h1>Ubicaciones de Rick and Morty</h1>

      <button className="load-btn" onClick={() => fetchApi(`${BASE_URL}?page=${page || 1}`)}>
        Cargar ubicaciones
      </button>

      {loading && <p>Cargando...</p>}
      {error && <p>Error al cargar ubicaciones: {error.message}</p>}

      <div className="locations-grid">
        {filtered.length > 0 ? (
          filtered.map((loc) => (
            <div key={loc.id} className="location-card">
              <div className="card-body">
                <h2 className="card-title">{loc.name}</h2>
                <p className="card-text"><strong>Tipo:</strong> {loc.type}</p>
                <p className="card-text"><strong>Dimensión:</strong> {loc.dimension}</p>
                <p className="card-text">
                  <strong>Residentes:</strong> {loc.residents.length}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p>No hay ubicaciones</p>
        )}
      </div>
    </div>
  );
}
