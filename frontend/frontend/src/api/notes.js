import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export const getAllNotes = () => API.get("/notes");
export const getActiveNotes = () => API.get("/notes/active");
export const getArchivedNotes = () => API.get("/notes/archived");
export const getNoteById = (id) => API.get(`/notes/${id}`);
export const createNote = (data) => API.post("/notes", data);
export const updateNote = (id, data) => API.put(`/notes/${id}`, data);
export const deleteNote = (id) => API.delete(`/notes/${id}`);
export const archiveNote = (id) => API.post(`/notes/${id}/archive`);
export const unarchiveNote = (id) => API.post(`/notes/${id}/unarchive`);
export const getNotesByTag = (tag) => API.get(`/notes/tag/${tag}`);
