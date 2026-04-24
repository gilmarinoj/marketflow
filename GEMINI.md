# MarketFlow - Market Management System

MarketFlow is a full-stack application for managing a market's operations, including inventory, customers, orders, and reports.

## Project Structure

The repository is organized into two main parts:
- **`marketflow-frontend/`**: The client-side application built with React.
- **`martketflow-backend/`**: The server-side application built with NestJS. (Note: The directory name contains a typo "martketflow").

---

## Backend (`martketflow-backend/`)

The backend is a robust NestJS application designed for high performance and scalability.

### Main Technologies
- **Framework:** NestJS 11
- **Language:** TypeScript
- **Database:** PostgreSQL with TypeORM
- **Authentication:** JWT (JSON Web Tokens)
- **Validation:** Class-validator & Zod
- **Documentation:** Swagger (OpenAPI)
- **Infrastructure:** Docker Compose

### Building and Running
1.  **Environment Setup:** Rename `.env.example` to `.env.development`.
2.  **Database:** Start the database using Docker.
    ```bash
    docker compose up -d
    ```
3.  **Install Dependencies:**
    ```bash
    npm install
    ```
4.  **Run Migrations:**
    ```bash
    npm run m:run:dev
    ```
5.  **Start Development Server:**
    ```bash
    npm run start:dev
    ```

### Key Commands
- `npm run start:dev`: Starts the NestJS application in watch mode.
- `npm run test`: Runs unit tests using Jest.
- `npm run test:e2e`: Runs end-to-end tests.
- `npm run m:gen:dev`: Generates a new migration (development).
- `npm run m:run:dev`: Executes pending migrations (development).

---

## Frontend (`marketflow-frontend/`)

The frontend is a modern, responsive web application built for speed and a great developer experience.

### Main Technologies
- **Framework:** React 19
- **Build Tool:** Vite 8
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4 & Shadcn/UI
- **State Management:** Zustand
- **Data Fetching:** TanStack Query (React Query)
- **Form Management:** React Hook Form & Zod

### Building and Running
1.  **Install Dependencies:**
    ```bash
    npm install
    ```
2.  **Start Development Server:**
    ```bash
    npm run dev
    ```
3.  **Build for Production:**
    ```bash
    npm run build
    ```

### Key Commands
- `npm run dev`: Starts the Vite development server.
- `npm run build`: Compiles the application for production.
- `npm run lint`: Runs ESLint to check for code quality issues.
- `npm run preview`: Previews the production build locally.

---

## Development Conventions

- **Typing:** Strict TypeScript is enforced across both frontend and backend.
- **API Communication:** The frontend uses Axios for API requests, typically abstracted into service files in `src/services/`.
- **Styling:** Tailwind CSS 4 is used with a focus on utility-first components. Shadcn/UI provides the base for complex UI elements.
- **State Management:** Simple global state is managed with Zustand; server state is managed with TanStack Query.
- **Testing:**
    - Backend: Unit tests with Jest, E2E tests for API endpoints.
    - Frontend: (TODO: Document frontend testing practices if implemented).
