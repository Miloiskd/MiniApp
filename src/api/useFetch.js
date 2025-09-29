import { useState, useEffect } from "react";
import axios from "axios";

export default function useFetch(BASE_URL, autoFetch = false) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(autoFetch);
  const [error, setErrores] = useState(null)
  

  const fetchApi = async (url = BASE_URL) => {
    setLoading(true);
    axios.get(url)
      .then((response) => {
        setData(response.data.results || response.data); 
      })
      .catch((err) => setErrores(err))
      .finally(() => setLoading(false));
    };

    return { data, loading, error, fetchApi}
}