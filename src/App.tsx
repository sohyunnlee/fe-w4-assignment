import React from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import MainPage from "./MainPage";
import DetailPage from "./DetailPage";

export default function App() {
  const location = useLocation();

  let leftTitle = "";
  if (location.pathname === "/") {
    leftTitle = "메인페이지";
  } else if (location.pathname.startsWith("/recipe/")) {
    leftTitle = "레시피 상세";
  }

  return (
    <div className="app-frame">
      <div className="outer-bar">
        <div className="title-left">{leftTitle}</div>
      </div>

      <div className="inner-container">
        <header className="page-header">
          <h1>천개의 레시피</h1>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/recipe/:id" element={<DetailPage />} />
          </Routes>
        </main>
      </div>

      <footer className="outer-bar bottom">
        <div className="title-left">
          <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
            메인으로
          </Link>
        </div>
      </footer>
    </div>
  );
}
