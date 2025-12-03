import { useState, useEffect } from "react";
import { getNoteById, updateNote } from "../api/notes";
import "../App.css";

export default function EditNote({ id, setPage, onSaved }) {
  const [note, setNote] = useState(null);
  const [tagsInput, setTagsInput] = useState("");
  const [tags, setTags] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        const res = await getNoteById(id);
        setNote(res.data);
        const existingTags = res.data.tags?.map((t) => t.name) || [];
        setTags(existingTags);
      } catch (err) {
        console.error("Error cargando nota:", err);
        alert("Error al cargar la nota");
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [id]);

  const addTag = () => {
    const newTag = tagsInput.trim();
    if (newTag && !tags.includes(newTag)) {
      setTags([...tags, newTag]);
    }
    setTagsInput("");
  };


  const handleTagInputKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const save = async () => {
    if (!note.title.trim()) {
      alert("Por favor, ingresa un título para la nota");
      return;
    }

    setIsSaving(true);
    try {
      const tagObjects = tags.map((name) => ({ name }));
      await updateNote(id, { title: note.title, content: note.content, tags: tagObjects });
      if (onSaved) onSaved();
      setPage("active");
    } catch (error) {
      console.error("Error al actualizar nota:", error);
      alert("Error al guardar los cambios. Por favor, intenta de nuevo.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="loading">
        <div style={{ fontSize: "clamp(1.5rem, 6vw, 2rem)", marginBottom: "var(--spacing-md)" }}></div>
        <p>Cargando nota...</p>
      </div>
    );
  }

  if (!note) {
    return (
      <div className="empty-state">
        <div style={{ fontSize: "clamp(1.5rem, 6vw, 2rem)", marginBottom: "var(--spacing-md)" }}>X</div>
        <h3>No se pudo cargar la nota</h3>
        <button className="btn btn-secondary" onClick={() => setPage("active")}>
          Volver
        </button>
      </div>
    );
  }

  return (
    <div className="card" style={{ 
      maxWidth: "clamp(20rem, 90vw, 50rem)", 
      margin: "0 auto",
      width: "100%"
    }}>
      <h2 style={{ 
        fontSize: "clamp(1.25rem, 4vw, 1.5rem)", 
        fontWeight: 600, 
        color: "var(--text-primary)",
        marginBottom: "var(--spacing-lg)"
      }}>
         Editar Nota
      </h2>

      <div style={{ marginBottom: "var(--spacing-lg)" }}>
        <label style={{ 
          display: "block", 
          marginBottom: "var(--spacing-sm)", 
          fontWeight: 500,
          color: "var(--text-primary)",
          fontSize: "clamp(0.8125rem, 2vw, 0.875rem)"
        }}>
          Título *
        </label>
        <input
          type="text"
          className="input"
          value={note.title}
          onChange={(e) => setNote({ ...note, title: e.target.value })}
        />
      </div>

      <div style={{ marginBottom: "var(--spacing-lg)" }}>
        <label style={{ 
          display: "block", 
          marginBottom: "var(--spacing-sm)", 
          fontWeight: 500,
          color: "var(--text-primary)",
          fontSize: "clamp(0.8125rem, 2vw, 0.875rem)"
        }}>
          Contenido
        </label>
        <textarea
          className="textarea"
          value={note.content}
          onChange={(e) => setNote({ ...note, content: e.target.value })}
        />
      </div>

      <div style={{ marginBottom: "var(--spacing-lg)" }}>
        <label style={{ 
          display: "block", 
          marginBottom: "var(--spacing-sm)", 
          fontWeight: 500,
          color: "var(--text-primary)",
          fontSize: "clamp(0.8125rem, 2vw, 0.875rem)"
        }}>
          Categorías (Tags)
        </label>
        <div style={{ 
          display: "flex", 
          gap: "var(--spacing-sm)", 
          marginBottom: "var(--spacing-sm)",
          flexDirection: "column"
        }}>
          <div style={{ display: "flex", gap: "var(--spacing-sm)" }}>
            <input
              type="text"
              className="input"
              style={{ flex: 1 }}
              placeholder="Escribe una categoría y presiona Enter o Agregar"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              onKeyPress={handleTagInputKeyPress}
            />
            <button className="btn btn-secondary" onClick={addTag}>
              Agregar
            </button>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-sm)" }}>
            {tags.map((t) => (
              <span key={t} className="tag">
                #{t}
                <button 
                  className="tag-remove"
                  onClick={() => removeTag(t)}
                  aria-label={`Eliminar tag ${t}`}
                >
                  X
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ 
        display: "flex", 
        gap: "var(--spacing-sm)", 
        justifyContent: "flex-end",
        flexWrap: "wrap",
        paddingTop: "var(--spacing-md)",
        borderTop: "1px solid var(--border-color)"
      }}>
        <button 
          className="btn btn-secondary"
          onClick={() => setPage("active")}
          disabled={isSaving}
        >
          Cancelar
        </button>
        <button 
          className="btn btn-primary"
          onClick={save}
          disabled={isSaving || !note.title.trim()}
        >
          {isSaving ? "Guardando..." : "💾 Guardar Cambios"}
        </button>
      </div>
    </div>
  );
}
