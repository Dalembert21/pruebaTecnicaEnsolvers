import { useEffect, useState } from "react";
import { getActiveNotes, archiveNote, deleteNote } from "../api/notes";

export default function ActiveNotes({ setPage }) {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    getActiveNotes().then((res) => setNotes(res.data));
  };

  return (
    <div>
      <h2>Notas Activas</h2>

      {notes.map((n) => (
        <div key={n.id} style={{ border: "1px solid #ccc", padding: 10, margin: 10 }}>
          <h3>{n.title}</h3>
          <p>{n.content}</p>

          <button onClick={() => setPage(`edit-${n.id}`)}>Editar</button>
          <button onClick={() => archiveNote(n.id).then(load)}>Archivar</button>
          <button onClick={() => deleteNote(n.id).then(load)}>Eliminar</button>
        </div>
      ))}
    </div>
  );
}
