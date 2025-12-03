#!/bin/bash

echo "Levantando la base de datos..."
docker compose up -d

echo "Esperando a que PostgreSQL esté listo..."
sleep 5

echo "Creando archivo .env para el backend si no existe..."
if [ ! -f backend/backend/.env ]; then
  cat > backend/backend/.env << EOF
DB_HOST=localhost
DB_PORT=5433
DB_USER=admin
DB_PASSWORD=admin
DB_NAME=notesdb
PORT=3000
JWT_SECRET=ensolvers-secret-key-change-in-production
EOF
  echo "Archivo .env creado en backend/backend/.env"
else
  echo "El archivo .env ya existe, se mantiene la configuración actual"
fi

echo "Instalando dependencias del frontend..."
cd frontend/frontend
npm install

echo "Instalando dependencias del backend..."
cd ../../backend/backend
npm install

echo ""
echo "Instalación completada!"
echo ""
echo "Para iniciar la aplicación:"
echo "  Backend  → cd backend/backend && npm run start:dev"
echo "  Frontend → cd frontend/frontend && npm run dev"
echo ""
echo "Nota IMPORTANTE: El esquema de la base de datos se creará automáticamente al iniciar el backend."
