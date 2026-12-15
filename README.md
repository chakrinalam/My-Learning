# Learning Projects

This workspace contains small Node.js and Python exercises. The numbered folders demonstrate one concept at a time; the CRUD folders are fuller examples with an API and, in two cases, a browser interface.

## Workspace layout

```text
.
├── nodejs/
│   ├── 1/                 Read JSON with Node's fs module
│   ├── 2/                 HTTP server examples using node:http
│   ├── Express/           Basic Express route examples
│   ├── Modular_Express/   Express routes split into modules
│   ├── CRUD/              File-backed Express CRUD API
│   └── CRUD1/             File-backed Express CRUD API and browser UI
└── Python/
    └── CRUD1/             Flask CRUD API and browser UI
```

`nodejs/package.json` provides Express for the Node.js examples. `nodejs/CRUD1/package.json` contains the scripts and test dependencies for that application. Python dependencies are listed in `Python/CRUD1/requirements.txt`.

## Requirements

- Node.js and npm
- Python 3.9 or newer, and pip

## Node.js examples

Run each script from the workspace root:

```powershell
node nodejs/1/index.js
node nodejs/2/index1.js
node nodejs/2/index2.js
node nodejs/Express/index1.js
node nodejs/Express/index2.js
node nodejs/Modular_Express/app.js
```

The HTTP server examples listen on port **3000**. Stop a running server with `Ctrl+C` before starting another one on that port.

### Express CRUD API (`nodejs/CRUD`)

```powershell
node nodejs/CRUD/app.js
```

The API is served at `http://localhost:3000/users`:

| Method | Path | Action |
| --- | --- | --- |
| GET | `/users` | List users |
| GET | `/users/:id` | Get a user |
| POST | `/users` | Create a user |
| PUT | `/users/:id` | Update a user |
| DELETE | `/users/:id` | Delete a user |

Send JSON for create and update requests, for example:

```json
{"name":"Sam","age":25}
```

The data is stored in `nodejs/CRUD/data.json`.

### Express CRUD with browser UI (`nodejs/CRUD1`)

```powershell
cd nodejs/CRUD1
npm install
npm start
```

Open `http://localhost:3000`. The page lists users and lets you add or delete them. The API routes are the same as above, and data is stored in `nodejs/CRUD1/data.json`. Run its tests from this folder with `npm test`.

## Python Flask CRUD (`Python/CRUD1`)

From the workspace root, create and activate a virtual environment, install dependencies, then start the Flask app:

```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
py -m pip install -r Python/CRUD1/requirements.txt
Set-Location Python/CRUD1
py app.py
```

Open `http://127.0.0.1:5000` for the browser interface. The JSON API has the same `/users` routes as the Node.js examples. Data is stored in `Python/CRUD1/data.json`. Run its tests from `Python/CRUD1` with `py -m pytest`.

## Data and development notes

- Each CRUD project uses its own JSON file; records are not shared between applications.
- The CRUD test suites call create, update, and delete endpoints against these JSON files. They change the sample records, so restore the relevant `data.json` from version control if you want the original sample data back after testing.
- These JSON-file stores are intended for learning and local use. They do not provide database transactions or concurrent-write protection.
- The Flask app enables debug mode when run directly. Keep it on a trusted local development machine, not an exposed production server.
- Do not run two examples on port 3000 at the same time.
