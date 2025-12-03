# Ensolvers Full Stack Notes App

Aplicación Full Stack para crear, editar, borrar y archivar notas con sistema de categorías (tags) y filtrado.

## Descripción del Proyecto

Esta aplicación implementa un sistema completo de gestión de notas dividido en dos fases:

- **Fase 1**: Creación, edición, eliminación y archivado de notas
- **Fase 2**: Sistema de categorías (tags) y filtrado por categoría

### Arquitectura

- **Frontend**: Single Page Application (SPA) desarrollada con React + Vite
- **Backend**: REST API desarrollada con NestJS
- **Base de Datos**: PostgreSQL (relacional) con TypeORM como ORM
- **Separación en Capas**: 
  - Controllers (REST endpoints)
  - Services (lógica de negocio)
  - Repositories (acceso a datos mediante TypeORM)

### Tecnologías Utilizadas

**Frontend:**
- React 18+
- Vite
- Axios (comunicación con API)

**Backend:**
- NestJS 11+
- TypeORM 0.3+
- PostgreSQL 16
- JWT (autenticación)
- Passport.js (estrategia JWT)

**Base de Datos:**
- PostgreSQL 16 (contenedor Docker)
- TypeORM con `synchronize: true` (creación automática de esquema)

---

## Requisitos del Sistema (Versiones utilizadas)

- **Node.js**: 22.13.1
- **npm**: 10.9.2
- **Docker**: 28.0.4
- **Docker Compose**: 2.34.0
- **Git**: 2.52.0

---

## Cómo correr el proyecto

### 1. Ejecutar el script de instalación:

```bash
./setup.sh
```

Esto hará:
- Levantar PostgreSQL en Docker
- Instalar dependencias del frontend
- Instalar dependencias del backend
- Crear el archivo de configuración .env si no existe

**Nota:** El script crea automáticamente el esquema de la base de datos usando TypeORM (synchronize: true).

### 2. Ejecutar frontend y backend

En terminales separadas:

**Backend:**
```bash
cd backend/backend
npm run start:dev
```

**Frontend:**
```bash
cd frontend/frontend
npm run dev
```

### 3. Configuración de Base de Datos (Docker)

- **Host:** localhost
- **Puerto:** 5433 
- **Usuario:** admin
- **Password:** admin
- **Base de datos:** notesdb

El esquema de la base de datos se crea automáticamente al iniciar el backend gracias a TypeORM con `synchronize: true`.



### Separación en Capas del Backend

El backend sigue el patrón de **Service Layer** con las siguientes capas:

1. **Controllers** (`notes.controller.ts`): Manejan las peticiones HTTP y definen los endpoints REST
2. **Services** (`notes.service.ts`): Contienen la lógica de negocio
3. **Repositories** (TypeORM): Gestionan el acceso a la base de datos mediante TypeORM

## Funcionalidades Implementadas

### Autenticación
- ✅ Sistema de login con JWT
- ✅ Protección de rutas del backend
- ✅ Sesión persistente en el frontend

**Credenciales por defecto:**
- Usuario: `admin`
- Contraseña: `admin123`

