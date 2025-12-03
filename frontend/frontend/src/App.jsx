import { useState } from "react";
import ActiveNotes from "./pages/ActiveNotes";
import ArchivedNotes from "./pages/ArchivedNotes";
import CreateNote from "./pages/CreateNote";
import EditNote from "./pages/EditNote";

export default function App() {
  const [page, setPage] = useState("active");
  const [editNoteId, setEditNoteId] = useState(null);

  const renderPage = () => {
    if (page === "active") return <ActiveNotes setPage={setPage} setEditNoteId={setEditNoteId} />;
    if (page === "archived") return <ArchivedNotes setPage={setPage} setEditNoteId={setEditNoteId} />;
    if (page === "create") return <CreateNote setPage={setPage} />;

    if (page === "edit" && editNoteId) {
      return <EditNote id={editNoteId} setPage={setPage} />;
    }

    return <div>Página no encontrada</div>;
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Note App</h1>

      <button onClick={() => setPage("active")}>Notas Activas</button>
      <button onClick={() => setPage("archived")}>Archivadas</button>
      <button onClick={() => setPage("create")}>Crear Nota</button>

      <hr />

      {renderPage()}
    </div>
  );
}
