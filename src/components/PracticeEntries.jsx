import React from "react";
import { NavLink } from "react-router-dom";
import {
  practiceCategories,
  practiceEntries,
} from "../data/practiceEntries.js";

const categories = [
  { label: "全部", path: "/practice" },
  ...practiceCategories.map(({ label, slug }) => ({
    label,
    path: `/practice/${slug}`,
  })),
];

function PracticeEntries({ category }) {
  const entries = category
    ? practiceEntries.filter((entry) => entry.category === category)
    : practiceEntries;

  return (
    <>
      <nav className="filter-row" aria-label="依主題瀏覽練習紀錄">
        <span className="filter-label">BROWSE BY</span>
        {categories.map(({ label, path }) => (
          <NavLink
            aria-label={`瀏覽${label}練習紀錄`}
            className={({ isActive }) =>
              `filter-button${isActive ? " is-active" : ""}`
            }
            end
            key={path}
            to={path}
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div aria-live="polite" className="entry-list">
        {entries.length === 0 && (
          <p className="entry-empty">這裡還沒有題目，敬請期待！</p>
        )}
        {entries.map((entry, index) => (
          <article className="entry-card" key={entry.id}>
            <span className="entry-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="entry-main">
              <div className="entry-meta">
                <span className="entry-category">{entry.category}</span>
              </div>
              <h3>{entry.title}</h3>
              <details className="entry-details">
                <summary>查看題目與程式碼</summary>
                <div className="entry-content">
                  <h4>題目敘述</h4>
                  <p>{entry.statement}</p>
                  <h4>範例輸入</h4>
                  <pre>{entry.sampleInput}</pre>
                  <h4>範例輸出</h4>
                  <pre>{entry.sampleOutput}</pre>
                  <h4>完整程式碼</h4>
                  <pre><code>{entry.code}</code></pre>
                </div>
              </details>
            </div>
            <span className="entry-spark" aria-hidden="true">
              ✳
            </span>
          </article>
        ))}
      </div>
      <p className="journal-footnote">
        <span aria-hidden="true">✳</span> 還在持續累積中，下一篇練習紀錄很快見。
      </p>
    </>
  );
}

export default PracticeEntries;
