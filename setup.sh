
#!/bin/bash

echo "Levantando base de datos..."
docker compose up -d

echo "Instalando dependencias del frontend.......!"
cd frontend
npm install

echo "Instalando dependencias del backend........!"
cd ../backend
npm install

echo "Listo!"
echo "Para iniciar la app:"
echo "  Frontend → cd frontend && npm run dev"
echo "  Backend → cd backend && npm run start:dev"
