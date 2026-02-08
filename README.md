# MERN Todo App

Jednoduchá Todo aplikace postavená na MERN stacku (MongoDB, Express, React, Node.js).

## Funkce

- ✅ Vytváření, čtení, úprava a mazání úkolů (full CRUD)
- ✅ Přepínání stavu dokončení
- ✅ Filtrování (All / Active / Done)
- ✅ Inline editace (double-click nebo tlačítko)
- ✅ Responsivní dark theme UI
- ✅ Error handling a loading states

## Požadavky

- **Node.js** v18+
- **MongoDB** běžící lokálně (port 27017) nebo MongoDB Atlas

## Spuštění

### 1. Instalace závislostí

```bash
# Z kořenového adresáře
npm run install-all
```

### 2. Konfigurace MongoDB

Uprav `server/.env` pokud potřebuješ jiný connection string:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/mern-todo
```

Pro **MongoDB Atlas** nahraď `MONGODB_URI` svým Atlas connection stringem.

### 3. Spuštění aplikace

```bash
# Spustí server i klienta najednou
npm run dev
```

Nebo každý zvlášť:

```bash
npm run server   # Backend na http://localhost:5000
npm run client   # Frontend na http://localhost:3000
```

## API Endpointy

| Metoda   | URL              | Popis         |
| -------- | ---------------- | ------------- |
| `GET`    | `/api/todos`     | Všechny úkoly |
| `GET`    | `/api/todos/:id` | Jeden úkol    |
| `POST`   | `/api/todos`     | Vytvořit úkol |
| `PATCH`  | `/api/todos/:id` | Upravit úkol  |
| `DELETE` | `/api/todos/:id` | Smazat úkol   |
| `GET`    | `/api/health`    | Health check  |

## Struktura projektu

```
mern-todo-app/
├── client/               # React frontend (Vite)
│   ├── src/
│   │   ├── App.jsx       # Hlavní komponenta
│   │   ├── App.css       # Styly aplikace
│   │   ├── index.css     # Globální styly
│   │   └── main.jsx      # Entry point
│   ├── index.html
│   └── vite.config.js
├── server/               # Express backend
│   ├── models/
│   │   └── Todo.js       # Mongoose model
│   ├── routes/
│   │   └── todos.js      # CRUD routes
│   ├── index.js          # Server entry point
│   └── .env              # Konfigurace
└── package.json          # Root scripts
```

## Technologie

- **Frontend:** React 18, Vite, CSS custom properties
- **Backend:** Express.js, Mongoose
- **Databáze:** MongoDB
- **Fonty:** Playfair Display + DM Sans
