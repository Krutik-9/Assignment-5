import React from "react";
import PostList from "./components/Postlist";
import "./App.css"

function App() {
  return (
    <div>
      <h1>Custom useFetch Hook Demo</h1>

      {/* Display PostList Component */}
      <PostList />
    </div>
  );
}

export default App;
