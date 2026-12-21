# ShopIT backend

Spring Boot REST API backed by MySQL. Java 17 is required.

## Database

Install and start MySQL, then create the database (or configure the MySQL account to create it):

```sql
CREATE DATABASE shopit_db;
```

Configure `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USERNAME`, and `DB_PASSWORD` in the local `.env` file in this directory. Spring Boot loads it on startup. The `.env` file is git-ignored; do not commit credentials. Defaults in `application.properties` target `localhost:3306`, database `shopit_db`, and user `root`.

## Run

From `backend/shopit-backend`:

```powershell
.\mvnw.cmd spring-boot:run
```

The API listens on `http://localhost:8080`.

## Authentication endpoints

- `POST /api/auth/register` with `{ "name": "Shopper", "email": "shopper@example.com", "password": "secret123" }`
- `POST /api/auth/login` with `{ "email": "shopper@example.com", "password": "secret123" }`

Passwords are stored as BCrypt hashes. Successful responses contain the user's `id`, `name`, and `email`, never the password hash.

Build the executable JAR with `.\mvnw.cmd package`; run it with `java -jar target/shopit-backend-0.0.1-SNAPSHOT.jar`.
