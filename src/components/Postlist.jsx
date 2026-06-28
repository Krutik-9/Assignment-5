import React from "react";
import useFetch from "../hooks/useFetch";

const PostList = () => {

  // Dummy API URL
  const url = "https://jsonplaceholder.typicode.com/posts";

  // Using our custom hook
  const { data, loading, error } = useFetch(url);

  return (
    <div>
      <h2>Posts from API</h2>

      {/* Loading message */}
      {loading && <p>Loading data...</p>}

      {/* Error message */}
      {error && <p>Error: {error}</p>}

      {/* Display Data */}
      {data && (
        <ul>
          {data.slice(0, 10).map((post) => (
            <li key={post.id}>
              <h4>{post.title}</h4>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}

    </div>
  );
};

export default PostList;