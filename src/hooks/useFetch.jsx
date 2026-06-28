import { useState, useEffect } from "react";

const useFetch = (url) => {

  // storing data, loading, error in state
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // runs automatically when page loads
  useEffect(() => {

    // async because fetch takes time
    const getData = async () => {

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url); // go to internet and wait

        if (!response.ok) {
          throw new Error("Could not get data"); 
        }

        const result = await response.json(); // convert to usable data
        setData(result);

      } catch (err) {
        setError(err.message); // save error if something went wrong

      } finally {
        setLoading(false); // done loading either way
      }

    };

    getData(); // calling the function

  }, [url]); // re-runs if url changes

  return { data, loading, error };

};

export default useFetch;