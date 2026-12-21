# ShopIT

ShopIT is a React + Vite frontend with a Spring Boot API and MySQL database.

## Prerequisites

- Node.js and npm
- Java 17
- MySQL Server running on `localhost:3306`
- Backend database credentials configured in `backend\shopit-backend\.env`

The backend `.env` file is local-only and git-ignored. Do not commit it.

## Start the backend

Open a terminal at the repository root and run:

```powershell
cd backend\shopit-backend
.\mvnw.cmd spring-boot:run
```

The API starts at `http://localhost:8080`. Keep this terminal running.

## Start the frontend

Open a second terminal at the repository root and run:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

The frontend uses the backend for registration and login. To use a different
API URL, set `VITE_API_BASE_URL` before starting Vite; its default is
`http://localhost:8080`.

## Verify

Run backend tests from `backend\shopit-backend`:

```powershell
.\mvnw.cmd test
```

Build the frontend from `frontend`:

```powershell
npm run build
```
