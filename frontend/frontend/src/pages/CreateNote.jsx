import { useState } from "react";
import { createNote } from "../api/notes";

export default function CreateNote({ setPage }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const save = () => {
    createNote({ title, content }).then(() => setPage("active"));
  };

  return (
    <div>
      <h2>Crear Nota</h2>

      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />

      <textarea
        placeholder="Contenido"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>

      <br />

      <button onClick={save}>Guardar</button>
    </div>
  );
}
