import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
// import UserRegistration from "./components/UserRegistration";
// import UserList from "./components/UserList";
// import UserSearch from "./components/UserSearch";
import HomePage from "./pages/HomePage";
import UserListDis from "./pages/UserListDis";
import UserSearch from "./components/UserSearch";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      {/* <UserRegistration></UserRegistration>
      <hr></hr>
      <hr></hr>
      <UserList></UserList>
      <hr></hr>
      <hr></hr>
      <UserSearch></UserSearch> */}
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />}></Route>
          <Route path="/users" element={<UserListDis />}></Route>
          <Route path="/user/search" element={<UserSearch />}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
