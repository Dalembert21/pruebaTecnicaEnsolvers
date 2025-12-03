import { useEffect, useState } from "react";
import { getArchivedNotes, unarchiveNote } from "../api/notes";

export default function ArchivedNotes({ setPage }) {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    getArchivedNotes().then((res) => setNotes(res.data));
  };

  return (
    <div>
      <h2>Notas Archivadas</h2>

      {notes.map((n) => (
        <div key={n.id} style={{ border: "1px solid #ccc", padding: 10, margin: 10 }}>
          <h3>{n.title}</h3>
          <p>{n.content}</p>

          <button onClick={() => unarchiveNote(n.id).then(load)}>Desarchivar</button>
        </div>
      ))}
    </div>
  );
}
