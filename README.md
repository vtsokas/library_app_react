# Library Management System - Frontend

A modern, responsive React frontend application for managing a library. It provides an intuitive user interface for interacting with the Library Management System API, featuring authentication, theme support, and a sleek user experience built with modern tools.

## 🎨 Built With

This project leverages a powerful and modern tech stack:

- **Framework:** [React 18](https://react.dev/) with [Vite](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) + [Radix UI](https://www.radix-ui.com/) Components
- **Forms:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) validation
- **Routing:** [React Router v6](https://reactrouter.com/)
- **State & Data:** React Hooks, JWT authentication
- **Notifications:** [Sonner](https://sonner.emilkowal.ski/) (Toasts)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Testing:** [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/)

## 📦 Key Dependencies

### Production Dependencies

| Package | Version | Purpose |
| :--- | :--- | :--- |
| **react** | ^18.3.1 | Core UI library |
| **react-dom** | ^18.3.1 | DOM rendering for React |
| **react-router-dom** | ^6.30.1 | Client-side routing |
| **@radix-ui/themes** | ^3.2.1 | Primitive UI components and theme |
| **lucide-react** | ^0.542.0 | Beautiful & consistent icon set |
| **react-hook-form** | ^7.62.0 | Performant forms with easy validation |
| **zod** | ^4.1.3 | TypeScript-first schema validation |
| **@hookform/resolvers** | ^5.2.1 | Integrate Zod with React Hook Form |
| **http-proxy-middleware** | ^3.0.5 | Proxy API requests in development |
| **jwt-decode** | ^4.0.0 | Decode JWT tokens for client-side auth |
| **js-cookie** | ^3.0.5 | Handle browser cookies |
| **sonner** | ^2.0.7 | Clean toast notifications |
| **next-themes** | ^0.4.6 | Handle light/dark theme switching |
| **tailwind-merge** | ^1.14.0 | Merge Tailwind CSS classes efficiently |
| **class-variance-authority** | ^0.7.1 | Build type-safe UI components |
| **@tailwindcss/vite** | ^4.1.12 | Vite integration for Tailwind |

### Development Dependencies

| Package | Purpose |
| :--- | :--- |
| **@vitejs/plugin-react** | Vite support for React |
| **typescript** | Type safety |
| **vitest**, **@vitest/coverage-v8** | Unit testing framework |
| **@testing-library/react** | Testing React components |
| **@testing-library/jest-dom** | Custom DOM element assertions |
| **@testing-library/user-event** | Simulate user events |
| **eslint**, **@typescript-eslint** | Linting and code quality |
| **jsdom** | Simulate a browser environment for tests |

## 🚀 Getting Started

### Prerequisites

- **Node.js:** Ensure you have Node.js (v18 or later) and npm installed.
- **Backend API:** The [Library Management System API](<link-to-your-backend-repo>) should be running.

### Installation & Running

1.  **Clone the repository**
    ```bash
    git clone <your-frontend-repo-url>
    cd <frontend-repo-directory>
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file based on the provided `.env.example` and configure your variables (e.g., `VITE_API_BASE_URL`).

4.  **Start the development server**
    ```bash
    npm run dev
    ```
    The application will open on `http://localhost:5173` (or the next available port).

5.  **Run the tests**
    ```bash
    # Run the test suite once
    npm run test

    # Run tests in watch mode
    npm run test:watch

    # Run tests with coverage report
    npm run test:coverage
    ```

6.  **Build for production**
    ```bash
    npm run build
    ```
    The built files will be in the `dist` folder, ready for deployment.

## ✨ Features

- **Modern UI:** Built with Radix UI and Tailwind CSS for a clean, accessible, and customizable interface.
- **Type Safety:** Full TypeScript integration for a more robust development experience.
- **Theme Support:** Light and dark mode theming using `next-themes`.
- **Form Handling:** Efficient and validated forms using React Hook Form and Zod.
- **Authentication:** Client-side JWT token management for secure user sessions.
- **User Feedback:** Elegant toast notifications for actions and errors.
- **Testing:** Comprehensive unit and component testing setup with Vitest.

## 🤝 Connecting to the Backend

This frontend is designed to work with the [Library Management System API](<link-to-your-backend-repo>). Ensure the backend server is running and the `VITE_API_BASE_URL` environment variable is correctly set to point to it.

The app uses `http-proxy-middleware` in development to avoid CORS issues when making API requests.
