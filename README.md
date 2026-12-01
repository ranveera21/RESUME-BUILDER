# Resume Builder

A full-stack resume-building web application that helps users create, customize, save, and share professional resumes. It includes a React frontend and an Express/MongoDB backend, with AI-assisted writing and resume import capabilities.

## Features

- Create an account and sign in.
- Create, edit, and delete resumes.
- Build a resume using sections for:
  - Personal information and contact links
  - Professional summary
  - Work experience
  - Education
  - Projects
  - Skills
- Choose from multiple resume templates:
  - Classic
  - Modern
  - Minimal
  - Minimal with profile image
- Customize the resume accent color.
- Upload an existing PDF resume and use AI to extract its information into an editable resume.
- Use AI-assisted enhancement for professional summaries and job descriptions.
- Download a resume.
- Set a resume to public or private and share a public resume link.
- Upload a profile image; image processing and storage are handled through ImageKit.

## Tech Stack

### Frontend
- React
- Vite
- React Router
- Redux Toolkit and React Redux
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express
- MongoDB with Mongoose
- JWT authentication
- bcrypt password hashing
- OpenAI-compatible API for AI features
- ImageKit for profile image uploads
- Multer for handling uploaded files

## Project Structure

```text
RESUME-BUILDER-main/
├── client/       # React + Vite frontend
└── server/       # Express API and database models
```

## Requirements

Install the following before running the project:

- [Node.js](https://nodejs.org/) (use a current LTS release)
- npm (included with Node.js)
- A MongoDB database, local or hosted
- An ImageKit account and private API key
- An OpenAI API key or compatible API credentials for the AI features

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repository>.git
cd <your-repository>
```

Replace the repository URL with your GitHub repository URL.

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory and set the following variables:

```env
PORT=3000
JWT_SECRET=replace_with_a_long_random_secret
MONGODB_URI=mongodb://127.0.0.1:27017
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
OPENAI_API_KEY=your_ai_api_key
OPENAI_BASE_URL=your_ai_api_base_url
OPENAI_MODEL=your_ai_model_name
```

Notes:

- `MONGODB_URI` should be the MongoDB connection URI. The application connects to a database named `resume-builder`.
- `OPENAI_BASE_URL` depends on the AI provider you use. If your provider does not require a custom base URL, configure it according to that provider's SDK/API requirements.
- `OPENAI_MODEL` must be a model supported by your configured provider.
- Keep all secret values private. Do not commit `.env` files or API keys to GitHub.

Start the backend:

```bash
npm run server
```

For production:

```bash
npm start
```

The API runs at `http://localhost:3000` by default. Opening the root URL should return `Server is live...`.

### 3. Configure the frontend

Open a new terminal:

```bash
cd client
npm install
```

Create a `.env` file in the `client` directory:

```env
VITE_BASE_URL=http://localhost:3000
```

`VITE_BASE_URL` is the base URL used by the frontend to connect to the backend. For deployment, set it to your deployed API URL.

Start the frontend development server:

```bash
npm run dev
```

Vite will print the local address in the terminal (usually `http://localhost:5173`).

## Available Scripts

### Client (`client/`)

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the frontend for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

### Server (`server/`)

| Command | Description |
| --- | --- |
| `npm run server` | Start the backend with Nodemon |
| `npm start` | Start the backend with Node.js |

## API Overview

The backend exposes the following route groups:

| Route | Purpose |
| --- | --- |
| `/api/users` | Registration, login, user data, and user's resumes |
| `/api/resumes` | Create, read, update, delete, and access public resumes |
| `/api/ai` | AI-assisted summary/job-description enhancement and PDF resume import |

Most resume and AI endpoints require a JWT in the `Authorization` header.

## Security and Privacy

- Store secrets only in local environment files or your deployment provider's secret manager.
- Never publish `JWT_SECRET`, database credentials, ImageKit private keys, or AI API keys.
- Public resumes can be viewed by anyone with access to their public URL. Only make a resume public when you intend to share its contents.
- Use HTTPS when deploying the application publicly.
- Review uploaded file handling, API access controls, and provider usage limits before production deployment.

## Deployment

Deploy the frontend and backend separately or on a platform that supports both Node.js applications.

When deploying:

1. Provision a MongoDB database.
2. Configure all backend environment variables in the hosting provider.
3. Deploy the backend and confirm its root endpoint responds.
4. Set the frontend `VITE_BASE_URL` to the deployed backend URL.
5. Build and deploy the frontend using `npm run build`.
6. Configure CORS and HTTPS for your production domains as needed.

## Contributing

Contributions, bug reports, and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes and test them.
4. Open a pull request with a clear description.

## License

No license file was identified in the project archive. Add a `LICENSE` file before publishing if you want to specify how others may use, modify, or distribute this project.
