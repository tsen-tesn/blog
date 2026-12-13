import React from "react";
import { Navigate, useParams } from "react-router-dom";
import PracticeEntries from "../components/PracticeEntries.jsx";
import {
  practiceCategories,
  practiceEntries,
} from "../data/practiceEntries.js";

const categoryBySlug = Object.fromEntries(
  practiceCategories.map(({ slug, label }) => [slug, label]),
);

function PracticePage() {
  const { category: categorySlug } = useParams();
  const category = categorySlug ? categoryBySlug[categorySlug] : null;
  const entryCount = practiceEntries.filter(
    (entry) => !category || entry.category === category,
  ).length;

  if (categorySlug && !category) {
    return <Navigate replace to="/practice" />;
  }

  return (
    <section className="journal-section section-wrap">
      <div className="journal-heading">
        <div>
          <div className="section-kicker">
            <span>02</span> NOTES FROM MY LEARNING JOURNEY
          </div>
          <h1>
            程式練習<span className="heading-period">.</span>
          </h1>
          <p className="journal-intro">
            {category
              ? `整理我的 ${category} 練習、解題筆記與學習心得。`
              : "依照學習主題分類，記錄每一次練習與新的發現。"}
          </p>
        </div>
        <span className="entry-count">
          {String(entryCount).padStart(2, "0")}{" "}
          <span>篇紀錄</span>
        </span>
      </div>
      <PracticeEntries category={category} />
    </section>
  );
}

export default PracticePage;
