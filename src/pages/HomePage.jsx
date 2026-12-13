import React from "react";
import { Link } from "react-router-dom";
import ArrowIcon from "../components/ArrowIcon.jsx";
import ProfilePhoto from "../components/ProfilePhoto.jsx";

function HomePage() {
  return (
    <>
      <section className="hero section-wrap">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" />
            每天進步一點點，就很棒了
          </p>
          <h1>
            嗨，我是栩安。
            <br />
            <span>正在把好奇心，寫成程式。</span>
          </h1>
          <p className="hero-description">
            這裡是我的學習角落，收藏每一次程式練習的小小發現，
            還有成為更好程式設計者路上的日常。
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/practice">
              看看我的練習 <ArrowIcon />
            </Link>
            <Link className="text-link" to="/about">
              認識我 <span aria-hidden="true">↓</span>
            </Link>
          </div>
          <div className="hero-note">
            <span className="note-line" />
            <span>目前正在練習迴圈、vector 與 APCS</span>
          </div>
        </div>
        <ProfilePhoto />
      </section>

      <section className="home-topics">
        <div className="section-wrap">
          <div className="section-kicker">
            <span>01</span> WHAT I AM LEARNING
          </div>
          <div className="topic-grid">
            <Link className="topic-card" to="/practice/loops">
              <span className="topic-number">A</span>
              <span className="topic-card-copy">
                <strong>迴圈</strong>
                <small>練習重複執行與解題思考</small>
              </span>
              <ArrowIcon />
            </Link>
            <Link className="topic-card" to="/practice/vector">
              <span className="topic-number">B</span>
              <span className="topic-card-copy">
                <strong>vector</strong>
                <small>記錄 vector 的使用與練習</small>
              </span>
              <ArrowIcon />
            </Link>
            <Link className="topic-card" to="/practice/apcs">
              <span className="topic-number">C</span>
              <span className="topic-card-copy">
                <strong>APCS 備考筆記</strong>
                <small>整理觀念題與實作題的練習心得</small>
              </span>
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
