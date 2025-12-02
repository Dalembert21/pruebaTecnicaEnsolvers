# Ensolvers Full Stack Notes App

Aplicación Full Stack para crear, editar, borrar y archivar notas.  
Frontend hecho con React + Vite.  
Backend hecho con NestJS + PostgreSQL + TypeORM.

---

## Requisitos (Versiones utilizadas)

- Node.js: 22.13.1
- npm: 10.9.2
- Docker: 28.0.4
- Docker Compose: 2.34.0
- Git: 2.52.0

---

##  Cómo correr el proyecto ?

### 1. Ejecutar el script de instalación:
....bash
./setup.sh


Esto hará:

Levantar PostgreSQL en Docker

Instalar dependencias del frontend

Instalar dependencias del backend

### 2. Ejecutar front + backend 
cd backend
npm run start:dev

cd frontend
npm run dev


### 3. Base de dato (Docker)


Host: localhost

Puerto: 5432

Usuario: admin

Password: admin

Base: notesdb
