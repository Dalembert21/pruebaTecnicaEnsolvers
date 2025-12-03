import { unarchiveNote } from "../api/notes";
import "../App.css";

export default function ArchivedNotes({ notes = [], fetchNotes }) {
  const handleUnarchive = async (id) => {
    await unarchiveNote(id);
    if (fetchNotes) fetchNotes();
  };

  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <div style={{ fontSize: "clamp(2rem, 8vw, 3rem)", marginBottom: "var(--spacing-md)" }}></div>
        <h3>No hay notas archivadas</h3>
        <p>Todas las notas archivadas aparecen aquí</p>
      </div>
    );
  }

  return (
    <div style={{ 
      display: "grid", 
      gap: "var(--spacing-md)",
      gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 20rem), 1fr))"
    }}>
      {notes.map(n => (
        <div key={n.id} className="card" style={{ opacity: 0.9 }}>
          <div style={{ marginBottom: "var(--spacing-md)" }}>
            <h3 style={{ 
              fontSize: "clamp(1rem, 3vw, 1.25rem)", 
              fontWeight: 600, 
              color: "var(--text-primary)",
              marginBottom: "var(--spacing-sm)",
              lineHeight: 1.3
            }}>
              {n.title}
            </h3>
            <p style={{ 
              color: "var(--text-secondary)", 
              lineHeight: 1.6,
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              fontSize: "clamp(0.8125rem, 2vw, 0.875rem)"
            }}>
              {n.content}
            </p>
          </div>

          <div style={{ 
            marginBottom: "var(--spacing-md)", 
            display: "flex", 
            flexWrap: "wrap", 
            gap: "var(--spacing-sm)" 
          }}>
            {n.tags && n.tags.length > 0 ? (
              n.tags.map(t => (
                <span key={t.id || t.name} className="tag">
                  #{t.name}
                </span>
              ))
            ) : (
              <span style={{ 
                fontSize: "0.75rem", 
                color: "var(--text-secondary)",
                fontStyle: "italic"
              }}>
                Sin categorías
              </span>
            )}
          </div>

          <div style={{ 
            paddingTop: "var(--spacing-md)",
            borderTop: "1px solid var(--border-color)"
          }}>
            <button 
              className="btn btn-success btn-sm"
              onClick={() => handleUnarchive(n.id)}
            >
               Desarchivar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
