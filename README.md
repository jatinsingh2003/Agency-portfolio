# Agency Portfolio Website

A portfolio website for a small digital agency serving cafés and restaurants.

## Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**

## Local Development Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables (Optional)

Create a `.env` file in the root directory with the following variables:

- **PORT** (optional): Server port (defaults to 5000)
  - Example: `PORT=5000`

- **NODE_ENV** (optional): Environment mode
  - Use `development` for local development
  - Use `production` for production builds

### 3. Configure Formspree

The contact form uses Formspree for form submissions. To set it up:

1. Create a free account at [Formspree](https://formspree.io/)
2. Create a new form and get your form ID
3. Update the form action in `client/src/pages/Contact.tsx`:
   - Replace `YOUR_FORM_ID` with your actual Formspree form ID
   - The form action should be: `https://formspree.io/f/YOUR_FORM_ID`

### 4. Start Development Server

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

## Project Structure

```
├── client/          # Frontend React application
│   ├── src/        # Source code
│   └── public/     # Static assets
├── server/         # Backend Express server (static file serving)
├── script/         # Build scripts
└── dist/           # Production build output
```

## Technology Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Backend**: Express, TypeScript (for static file serving)
- **Form Handling**: Formspree
- **UI Components**: Radix UI, shadcn/ui

## Notes

- The development server runs both the frontend and backend together
- Frontend hot reload is enabled in development mode
- The production build bundles both client and server code
- The contact form uses Formspree and works without any backend API

