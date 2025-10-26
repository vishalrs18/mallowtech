import { useState, useEffect, useCallback } from "react";
import { fetchAPI } from "../utils/fetchApi";

const useFetchData = (url, options = {}, immediate = true) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState(null);

  const fetchData = useCallback(async () => {
    if (!url) return;

    setLoading(true);
    setError(null);

    try {
      const { error = null, status, data } = await fetchAPI(url, {
        method: "GET",
        headers: {},
        ...options,
      });

      if (error) {
        setError(error);
        setData(null);
      } else {
        setData(data);
        setError(null);
      }

      setStatus(status);
    } catch (err) {
      setError(err.message || "An unexpected error occurred");
      setData(null);
      setStatus(0);
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  useEffect(() => {
    if (immediate) {
      fetchData();
    }
  }, []);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, status };
};

export default useFetchData;
