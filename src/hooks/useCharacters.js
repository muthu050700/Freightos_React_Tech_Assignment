import { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../utils/constant';

export const useCharacters = (page, name, status) => {
  const [characters, setCharacters] = useState([]);
  const [info, setInfo] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true);
      setError(null);
      try {
        // debugger
        const params = { page };
        if (name) params.name = name;
        if (status) params.status = status;
        // console.log(params);
        const response = await axios.get(API_URL, {
          params
        });
        // debugger
        // console.log(response);
        setCharacters(response.data.results);
        setInfo(response.data.info);
      } catch (err) {
        setCharacters([]);
        setInfo({ pages: 0, count: 0, next: null, prev: null });
        setError(err.message || 'An error occurred fetching characters');
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, [page, name, status]);

  return { characters, info, loading, error };
};
