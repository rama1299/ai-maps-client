# AI Maps Client

This is the **React + Vite** frontend for the Agentic Maps project.  
It communicates with the backend API to fetch location data and display maps (OpenStreetMap) extracted by the LLM (Ollama).


## 🔗 Links
[![portfolio](https://img.shields.io/badge/my_portfolio-000?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ai-maps-client.vercel.app/)


## Features

- Built with **React** and **Vite**.
- Communicates with backend API via environment-configured endpoints.
- Supports API key authentication.
- Fully dockerized for easy deployment.
- Hot-reload during development via Vite dev server.


## Environment Variables

Create a `.env` file in the root:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_API_KEY=my-test-key-123
```
- VITE_API_BASE_URL: Base URL of the backend API.
- VITE_API_KEY: API key to authenticate requests.

## Installation

Install dependencies (locally):
```
npm install
```

Run development server:
```
npm run dev
```

The dev server will run on http://localhost:4173 by default.

Docker Setup
Dockerfile
```
FROM node:18-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Build-time environment variables for Vite
ARG VITE_API_BASE_URL
ARG VITE_API_KEY
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_API_KEY=$VITE_API_KEY

# Expose Vite dev server port
EXPOSE 4173

# Start Vite dev server
CMD ["npm", "run", "dev"]

Build and Run with Docker

Build Docker image:

docker build -t vite-react-app .
```

Run container:
```
docker run -d \
  --name vite-client \
  -p 4173:4173 \
  -e VITE_API_BASE_URL=http://localhost:3000/api \
  -e VITE_API_KEY=my-test-key-123 \
  vite-react-app
```

The frontend will be available at http://localhost:4173.
You can point it to your backend running on port 3000.

## Notes
The frontend only needs the backend API URL and API key to function.
You can change the base URL for different environments (local, staging, production) using Docker environment variables or .env file.
No Nginx or reverse proxy required for development. For production, you can proxy through a server like Nginx, Cloudflare Tunnel, or Vercel.
