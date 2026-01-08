# Agency Portfolio Website

A portfolio website for a small digital agency serving cafés and restaurants.

## Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**
- **PostgreSQL** (v14 or higher recommended)

### Installing PostgreSQL

**Windows:**
- Download and install from [PostgreSQL Downloads](https://www.postgresql.org/download/windows/)
- Or use a package manager like Chocolatey: `choco install postgresql`

**macOS:**
- Use Homebrew: `brew install postgresql@14`
- Start PostgreSQL: `brew services start postgresql@14`

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

## Local Development Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory with the following variables:

- **DATABASE_URL** (required): PostgreSQL connection string
  - Format: `postgresql://username:password@localhost:5432/database_name`
  - Example: `postgresql://postgres:password@localhost:5432/agency_portfolio`

- **PORT** (optional): Server port (defaults to 5000)
  - Example: `PORT=5000`

- **NODE_ENV** (optional): Environment mode
  - Use `development` for local development
  - Use `production` for production builds

### 3. Set Up PostgreSQL Database

#### Create the Database

1. **Start PostgreSQL** (if not already running):
   - Windows: PostgreSQL should run as a service automatically
   - macOS: `brew services start postgresql@14`
   - Linux: `sudo systemctl start postgresql`

2. **Connect to PostgreSQL** using psql or a GUI tool like pgAdmin:
   ```bash
   psql -U postgres
   ```

3. **Create the database**:
   ```sql
   CREATE DATABASE agency_portfolio;
   ```

4. **Exit psql**:
   ```sql
   \q
   ```

#### Configure DATABASE_URL

Update your `.env` file with the correct `DATABASE_URL`. The format is:

```
DATABASE_URL=postgresql://username:password@localhost:5432/database_name
```

**Common examples:**

- Default PostgreSQL installation (Windows):
  ```
  DATABASE_URL=postgresql://postgres:your_password@localhost:5432/agency_portfolio
  ```

- Default PostgreSQL installation (macOS/Linux):
  ```
  DATABASE_URL=postgresql://$(whoami)@localhost:5432/agency_portfolio
  ```
  Or with a password:
  ```
  DATABASE_URL=postgresql://postgres:your_password@localhost:5432/agency_portfolio
  ```

**Note:** Replace `your_password` with your actual PostgreSQL password. If you haven't set a password, you may need to configure PostgreSQL authentication or set a password for the `postgres` user.

### 4. Initialize Database Schema

Run the database migration to create the necessary tables:

```bash
npm run db:push
```

This command will:
- Read the schema from `shared/schema.ts`
- Create the required tables in your PostgreSQL database
- Set up the `contact_messages` table for the contact form

**Note:** Make sure your `.env` file is configured with the correct `DATABASE_URL` before running this command.

### 5. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5000` (or the port you specified in `.env`).

## Available Scripts

- **`npm install`** - Install all dependencies
- **`npm run dev`** - Start the development server with hot reload
- **`npm run build`** - Build the application for production
- **`npm start`** - Start the production server (requires build first)
- **`npm run check`** - Type-check the TypeScript code
- **`npm run db:push`** - Push database schema changes to the database

## Project Structure

```
├── client/          # Frontend React application
│   ├── src/        # Source code
│   └── public/     # Static assets
├── server/         # Backend Express server
├── shared/         # Shared types and schemas
├── script/         # Build scripts
└── dist/           # Production build output
```

## Technology Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Backend**: Express, TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **UI Components**: Radix UI, shadcn/ui

## Notes

- The development server runs both the frontend and backend together
- Frontend hot reload is enabled in development mode
- The production build bundles both client and server code

