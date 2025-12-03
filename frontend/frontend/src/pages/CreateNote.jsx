import { useState } from "react";
import { createNote } from "../api/notes";
import "../App.css";

export default function CreateNote({ setPage, onSaved }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [tags, setTags] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

 
  const addTag = () => {
    const newTag = tagsInput.trim();
    if (newTag && !tags.includes(newTag)) {
      setTags([...tags, newTag]);
    }
    setTagsInput("");
  };

  // Agregar tag con Enter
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
  
    if (!title.trim()) {
      alert("Por favor, ingresa un título para la nota");
      return;
    }

    if (!content.trim()) {
      alert("Por favor, ingresa el contenido de la nota");
      return;
    }

    if (tags.length === 0) {
      alert("Por favor, agrega al menos una categoría (tag) a la nota");
      return;
    }

    setIsSaving(true);
    try {
      const tagObjects = tags.map((name) => ({ name }));
      await createNote({ title, content, tags: tagObjects });
      if (onSaved) onSaved();
      setPage("active");
    } catch (error) {
      console.error("Error al crear nota:", error);
      alert("Error al crear la nota. Por favor, intenta de nuevo.");
    } finally {
      setIsSaving(false);
    }
  };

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
         Crear Nueva Nota
      </h2>

      <div style={{ marginBottom: "var(--spacing-lg)" }}>
        <label style={{ 
          display: "block", 
          marginBottom: "var(--spacing-sm)", 
          fontWeight: 500,
          color: "var(--text-primary)",
          fontSize: "clamp(0.8125rem, 2vw, 0.875rem)"
        }}>
          Título * <span style={{ color: "var(--danger-color)", fontSize: "0.75rem" }}>(Obligatorio)</span>
        </label>
        <input
          type="text"
          className="input"
          placeholder="Escribe el título de tu nota..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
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
          Contenido * <span style={{ color: "var(--danger-color)", fontSize: "0.75rem" }}>(Obligatorio)</span>
        </label>
        <textarea
          className="textarea"
          placeholder="Escribe el contenido de tu nota..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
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
          Categorías (Tags) * <span style={{ color: "var(--danger-color)", fontSize: "0.75rem" }}>(Obligatorio - Mínimo 1)</span>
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
                  ×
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
          disabled={isSaving || !title.trim() || !content.trim() || tags.length === 0}
        >
          {isSaving ? "Guardando..." : "Guardar Nota"}
        </button>
      </div>
    </div>
  );
}
