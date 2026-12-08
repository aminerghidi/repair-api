# API de réparation d'appareils (NestJS + MySQL)

Mini-projet DS2. Réalisé par : Amine Rghidi

## Installation
1. `npm install`
2. Créer la base : `CREATE DATABASE repair_db;`
3. Copier `.env.example` en `.env` et le remplir
4. `npm run start:dev` (http://localhost:3000)

## Premier admin
S'inscrire avec POST /auth/register, puis :
`UPDATE repair_db.user SET role='ADMIN' WHERE email='admin@test.com';`

## Endpoints
| Route | Accès |
|---|---|
| POST /auth/register, POST /auth/login | Public (créer un admin : admin) |
| GET /users/profile | Admin |
| GET /parts | Authentifié |
| POST /parts, PATCH et DELETE /parts/:id | Admin |
| GET, POST /devices, PATCH /devices/:id | Authentifié |
| DELETE /devices/:id | Admin |
| POST /interventions | Technicien |