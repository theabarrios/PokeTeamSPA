# TITLE: POKETEAM SPA

**GROUP MEMBERS: THEA PEARL L. BARRIOS, CRYSTAL BEA B. SEVILLA, PRINCE DANIEL L. MORAN**

PokeTeam is a single-page web app where trainers browse the Pokédex (1,025 Pokémon from PokeAPI), search and filter by type, and build teams of up to 6 Pokémon. It includes user registration and login, and works on desktop, tablet and mobile.

**Tech stack:** Laravel 13, Inertia.js, React (TypeScript), Tailwind CSS, Vite, PostgreSQL.

## REQUIREMENTS

Install these first:

| Tool | Version | Notes |
| --- | --- | --- |
| PHP | 8.3 or newer | Check with `php -v` |
| Composer | 2.x | https://getcomposer.org |
| Node.js + npm | 20 or newer | https://nodejs.org |
| PostgreSQL + pgAdmin | 14 or newer | Remember the `postgres` password you set during installation |
| Git | any | To clone the repository |

**Enable the PostgreSQL driver in PHP.** Open `php.ini` (for XAMPP: `C:\xampp\php\php.ini`) and make sure these two lines do **not** start with `;`:
```
extension=pdo_pgsql
extension=pgsql
```
Restart your terminal afterwards.

## SETUP INSTRUCTION

### 1. Clone the Repository
Open a terminal and run:
```
git clone https://github.com/theabarrios/PokeTeamSPA.git
cd PokeTeamSPA
```

### 2. Install Dependencies
```
composer install
npm install
```

### 3. Create the Database
Open **pgAdmin**, right-click **Databases → Create → Database**, and name it:
```
Pokemon
```

### 4. Configure Environment File
Create the `.env` file by copying the example:

Windows (PowerShell):
```
copy .env.example .env
```
Mac / Linux:
```
cp .env.example .env
```

Open `.env` and edit the following configurations:
```
APP_NAME=Laravel
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=Pokemon
DB_USERNAME=postgres
DB_PASSWORD="your_password"
```
**NOTE:**
- Replace `your_password` with your own PostgreSQL password. Keep the double quotes, especially if the password contains `#`, `$` or spaces.
- `DB_DATABASE` must match the database name you created in pgAdmin exactly (it is case-sensitive).
- Delete any other `DB_` lines that are still set to `sqlite`, and make sure there is only one `DB_PASSWORD` line.

Generate the application key:
```
php artisan key:generate
```

### 5. Run Migration and Seeders
```
php artisan migrate --seed
```
This creates the tables, adds a test account, and imports all 1,025 Pokémon from PokeAPI.

**NOTE:** The Pokémon import needs an internet connection and can take several minutes. To import only a few for quick testing, run `php artisan migrate` and then `php artisan pokemon:import --limit=30` instead of using `--seed`. If you do this, create the test account yourself by registering on the site.

### 6. Start the Server
You need **two terminals** open at the same time, both inside the project folder.

Terminal 1 (Laravel backend):
```
php artisan serve
```

Terminal 2 (Vite, which compiles the React pages and CSS):
```
npm run dev
```

Then open a browser and enter: [http://127.0.0.1:8000](http://127.0.0.1:8000)

> **Alternative without the second terminal:** run `npm run build` once, then only `php artisan serve`. Run `npm run build` again after any change to the CSS or React files.

