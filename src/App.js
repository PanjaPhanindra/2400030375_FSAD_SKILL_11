import React, { useState } from "react";
import UserList from "./components/UserList";
import LocalUserList from "./components/LocalUserList";
import FakePostList from "./components/FakePostList";
import Dashboard from "./components/Dashboard";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <h1>FSAD Skill 11</h1>

      <Dashboard setPage={setPage} />

      <hr />

      {page === "local" && <LocalUserList />}
      {page === "users" && <UserList />}
      {page === "posts" && <FakePostList />}
    </div>
  );
}

export default App;