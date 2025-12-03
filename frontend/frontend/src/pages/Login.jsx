import { useState } from "react";
import axios from "axios";
import "../App.css";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await axios.post("http://localhost:3000/auth/login", {
        username,
        password,
      });

      const { access_token, user } = response.data;
      localStorage.setItem("token", access_token);
      localStorage.setItem("user", JSON.stringify(user));
      
      if (onLogin) {
        onLogin({ token: access_token, user });
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Error al iniciar sesión. Verifica tus credenciales."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: "100vh", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center",
      backgroundColor: "var(--bg-secondary)"
    }}>
      <div className="card" style={{ 
        maxWidth: "25rem", 
        width: "90%",
        padding: "var(--spacing-xl)"
      }}>
        <h1 style={{ 
          fontSize: "clamp(1.5rem, 4vw, 2rem)", 
          fontWeight: 700, 
          color: "var(--text-primary)",
          marginBottom: "var(--spacing-md)",
          textAlign: "center",
          background: "linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text"
        }}>
          Ensolvers Notes
        </h1>
        
        <p style={{ 
          textAlign: "center", 
          color: "var(--text-secondary)",
          marginBottom: "var(--spacing-xl)",
          fontSize: "0.875rem"
        }}>
          
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "var(--spacing-lg)" }}>
            <label style={{ 
              display: "block", 
              marginBottom: "var(--spacing-sm)", 
              fontWeight: 500,
              color: "var(--text-primary)",
              fontSize: "0.875rem"
            }}>
              Usuario
            </label>
            <input
              type="text"
              className="input"
              placeholder="Ingresa tu usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div style={{ marginBottom: "var(--spacing-lg)" }}>
            <label style={{ 
              display: "block", 
              marginBottom: "var(--spacing-sm)", 
              fontWeight: 500,
              color: "var(--text-primary)",
              fontSize: "0.875rem"
            }}>
              Contraseña
            </label>
            <input
              type="password"
              className="input"
              placeholder="Ingresa tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <div style={{ 
              marginBottom: "var(--spacing-md)",
              padding: "var(--spacing-sm)",
              backgroundColor: "#fee2e2",
              border: "1px solid var(--danger-color)",
              borderRadius: "var(--radius)",
              color: "var(--danger-color)",
              fontSize: "0.875rem"
            }}>
              {error}
            </div>
          )}

          <button 
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%" }}
            disabled={isLoading || !username.trim() || !password.trim()}
          >
            {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
          </button>
        </form>
      </div>
    </div>
  );
}

