import { useState, useEffect } from "react";
import { getActiveNotes, getArchivedNotes, getNotesByTag, getAllNotes } from "../api/notes";
import TagsFilter from "../components/TagsFilter";
import ActiveNotes from "./ActiveNotes";
import ArchivedNotes from "./ArchivedNotes";
import CreateNote from "./CreateNote";
import EditNote from "./EditNote";

export default function NotesPage({ onLogout }) {
  const [page, setPage] = useState("active"); 
  const [notes, setNotes] = useState([]);
  const [tags, setTags] = useState([]);
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [activeFilterTag, setActiveFilterTag] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);


  const fetchNotes = async (filterTag = null, currentPage = page) => {
    try {
      let res;
      
      if (filterTag) {
        
        res = await getNotesByTag(filterTag);
      } else {
        
        if (currentPage === "active") {
          res = await getActiveNotes();
        } else if (currentPage === "archived") {
          res = await getArchivedNotes();
        } else {
          res = await getAllNotes();
        }
      }
      
      console.log("Notas recibidas del backend:", res.data);
      setNotes(res.data || []);

 
      const allNotesRes = await getAllNotes();
      const allTags = (allNotesRes.data || []).flatMap((n) => n.tags?.map((t) => t.name) || []);
      setTags([...new Set(allTags)]);
    } catch (err) {
      console.error("Error cargando notas:", err);
      setNotes([]);
    }
  };

  useEffect(() => {
    fetchNotes(activeFilterTag, page);

  }, [page]);


  const handleFilter = (tag) => {
    setActiveFilterTag(tag);
    fetchNotes(tag, page);
  };


  const handleEdit = (id) => {
    setEditingNoteId(id);
    setPage("edit");
  };


  const handleSaved = () => {
    setPage("active");
    setEditingNoteId(null);
    fetchNotes(activeFilterTag, "active");
  };


  const handlePageChange = (newPage) => {
    setPage(newPage);
    setActiveFilterTag(null); 
  };


  const renderPage = () => {
    switch (page) {
      case "active":
        return (
          <ActiveNotes
            notes={notes.filter((n) => !n.archived)} 
            onEdit={handleEdit}
            fetchNotes={() => fetchNotes(activeFilterTag, page)} 
          />
        );
      case "archived":
        return (
          <ArchivedNotes
            notes={notes.filter((n) => n.archived)}
            fetchNotes={() => fetchNotes(activeFilterTag, page)} 
          />
        );
      case "create":
        return <CreateNote setPage={setPage} onSaved={handleSaved} />;
      case "edit":
        return (
          <EditNote
            id={editingNoteId}
            setPage={setPage}
            onSaved={handleSaved}
          />
        );
      default:
        return <div>Página no encontrada</div>;
    }
  };

  return (
    <div className="app-container">
      <header style={{ marginBottom: "var(--spacing-xl)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--spacing-sm)" }}>
          <h1 style={{ 
            fontSize: "clamp(1.75rem, 5vw, 2.5rem)", 
            fontWeight: 700, 
            color: "var(--text-primary)",
            margin: 0,
            background: "linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text"
          }}>
            Ensolvers Notes
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-md)" }}>
            {user && (
              <span style={{ 
                color: "var(--text-secondary)", 
                fontSize: "0.875rem"
              }}>
                {user.username}
              </span>
            )}
            <button 
              className="btn btn-secondary btn-sm"
              onClick={onLogout}
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

 
      <nav style={{ 
        display: "flex", 
        gap: "var(--spacing-sm)", 
        marginBottom: "var(--spacing-xl)",
        flexWrap: "wrap"
      }}>
        <button 
          className={`btn ${page === "active" ? "btn-primary" : "btn-secondary"}`}
          onClick={() => handlePageChange("active")}
        >
          Notas Activas
        </button>
        <button 
          className={`btn ${page === "archived" ? "btn-primary" : "btn-secondary"}`}
          onClick={() => handlePageChange("archived")}
        >
          Archivadas
        </button>
        <button 
          className={`btn ${page === "create" ? "btn-primary" : "btn-secondary"}`}
          onClick={() => handlePageChange("create")}
        >
          Crear Nota
        </button>
      </nav>


      
      {(page === "active" || page === "archived") && 
       notes.length > 0 && 
       tags.length > 0 && (
        <TagsFilter tags={tags} onFilter={handleFilter} />
      )}


      <main style={{ marginTop: "var(--spacing-xl)" }}>
        {renderPage()}
      </main>
    </div>
  );
}
