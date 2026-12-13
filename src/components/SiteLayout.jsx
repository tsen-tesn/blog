import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function SiteLayout() {
  return (
    <div className="site-shell">
      <header className="site-header" id="top">
        <NavLink
          className="wordmark"
          to="/"
          aria-label="栩安的程式練習簿，回到首頁"
        >
          <span className="wordmark-mark">x.</span>
          <span className="wordmark-name">
            栩安的練習簿
            <span className="wordmark-caption">A LITTLE DEV JOURNAL</span>
          </span>
        </NavLink>
        <nav className="main-nav" aria-label="主要導覽">
          <NavLink className="nav-link" end to="/">
            首頁
          </NavLink>
          <NavLink className="nav-link" to="/about">
            關於我
          </NavLink>
          <NavLink className="nav-link nav-link-featured" to="/practice">
            程式練習 <span aria-hidden="true">↗</span>
          </NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <NavLink className="footer-wordmark" to="/">
            栩安的練習簿<span>.</span>
          </NavLink>
          <p>用好奇心寫程式，用紀錄看見成長。</p>
          <a className="back-to-top" href="#top">
            回到最上方 ↑
          </a>
        </div>
      </footer>
    </div>
  );
}

export default SiteLayout;
