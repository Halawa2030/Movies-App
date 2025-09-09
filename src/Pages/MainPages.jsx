import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbars from "./Navbars";
import Home from "./Home";
import Profiale from "./Profiale"; 
import WatchList from "./WatchList"; 

const MainPages = () => {
  return (
    <div>
      {/* النافبار ثابت في كل الصفحات */}
      <Navbars />

      {/* الصفحات هتتغير حسب الراوت */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profiale />} /> {/* بروفايل */}
        <Route path="/watchlist" element={<WatchList />} /> {/* ووتش ليست */}
      </Routes>
    </div>
  );
};

export default MainPages;
