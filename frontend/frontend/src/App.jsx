import { useState } from "react";
import ActiveNotes from "./pages/ActiveNotes";
import ArchivedNotes from "./pages/ArchivedNotes";
import CreateNote from "./pages/CreateNote";
import EditNote from "./pages/EditNote"; 

export default function App() {
  const [page, setPage] = useState("active");

  const renderPage = () => {
    if (page === "active") return <ActiveNotes setPage={setPage} />;

    if (page === "archived") return <ArchivedNotes setPage={setPage} />;

    if (page === "create") return <CreateNote setPage={setPage} />;

   
    if (page.startsWith("edit-")) {
      const id = page.split("edit-")[1];
      return <EditNote id={id} setPage={setPage} />;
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
