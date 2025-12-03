import { useState } from "react";
import "../App.css";

export default function TagsFilter({ tags, onFilter }) {
  const [activeTag, setActiveTag] = useState(null);

  const handleClick = (tag) => {
    if (tag === activeTag) {
     
      setActiveTag(null);
      onFilter(null);
    } else {
      setActiveTag(tag);
      onFilter(tag);
    }
  };

  if (tags.length === 0) {
    return null;
  }

  return (
    <div className="card" style={{ marginBottom: "var(--spacing-lg)" }}>
      <h3 style={{ 
        fontSize: "clamp(0.75rem, 2vw, 0.875rem)", 
        fontWeight: 600, 
        color: "var(--text-secondary)",
        marginBottom: "var(--spacing-md)",
        textTransform: "uppercase",
        letterSpacing: "0.05em"
      }}>
         Filtrar por Categoría
      </h3>
      <div style={{ 
        display: "flex", 
        flexWrap: "wrap", 
        gap: "var(--spacing-sm)", 
        alignItems: "center" 
      }}>
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => handleClick(tag)}
            className="btn btn-sm"
            style={{
              backgroundColor: tag === activeTag ? "var(--primary-color)" : "var(--bg-secondary)",
              color: tag === activeTag ? "white" : "var(--text-primary)",
              border: tag === activeTag ? "none" : "1px solid var(--border-color)",
              fontWeight: tag === activeTag ? 600 : 500,
            }}
          >
            #{tag}
          </button>
        ))}
        <button
          onClick={() => handleClick(null)}
          className="btn btn-sm"
          style={{
            backgroundColor: activeTag === null ? "var(--success-color)" : "var(--bg-secondary)",
            color: activeTag === null ? "white" : "var(--text-primary)",
            border: activeTag === null ? "none" : "1px solid var(--border-color)",
            fontWeight: activeTag === null ? 600 : 500,
            marginLeft: "var(--spacing-sm)",
          }}
        >
          Ver Todas
        </button>
      </div>
    </div>
  );
}
