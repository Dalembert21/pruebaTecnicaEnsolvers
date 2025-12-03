import { useEffect, useState } from "react";
import { updateNote, getNoteById } from "../api/notes";

export default function EditNote({ id, setPage }) {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNote();
  }, []);

  const loadNote = async () => {
    try {
      const res = await getNoteById(id);
      setNote(res.data);
    } catch (error) {
      console.error("Error cargando la nota:", error);
    } finally {
      setLoading(false);
    }
  };

  const save = async () => {
    try {
      await updateNote(id, {
        title: note.title,
        content: note.content,
      });

      setPage("active");
    } catch (error) {
      console.error("Error al actualizar:", error);
    }
  };

  if (loading) return <p>Cargando...</p>;
  if (!note) return <p>Error cargando la nota</p>;

  return (
    <div>
      <h2>Editar Nota</h2>

      <input
        type="text"
        value={note.title}
        onChange={(e) => setNote({ ...note, title: e.target.value })}
      />

      <br />

      <textarea
        value={note.content}
        onChange={(e) => setNote({ ...note, content: e.target.value })}
      ></textarea>

      <br />

      <button onClick={save}>Guardar</button>
    </div>
  );
}
