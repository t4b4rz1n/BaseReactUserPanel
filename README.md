# Base User Panel

A modern, high-performance, and beautifully designed user panel template. Built using **React 18**, **Vite**, **Tailwind CSS v4**, **DaisyUI v5**, and **Zustand**. 

This repository provides a production-ready, highly animated dashboard and authentication frontend with strict architectural standards, ready to be integrated with your REST APIs.

---

## ✨ Features

- 🔑 **Complete Auth Flow:** Out-of-the-box user login and registration forms with validation.
- 🛡️ **Session Persistence:** Persistent JWT authentication state with Zustand storage middleware.
- 🎨 **Premium UI/UX:** Sleek dark-mode aesthetics with glassmorphic cards, smooth page transitions, and floating notifications via Framer Motion.
- 🌀 **Canvas Reveal Effect:** Engaging interactive dot-matrix backgrounds on authentication pages.
- 📦 **Modern Tech Stack:** Vite for instant hot module replacement, Tailwind v4, and Lucide icons.
- 📂 **Feature-Based Architecture:** Scalable directory layout grouping pages, components, hooks, stores, and API endpoints by feature area.

---

## 🛠️ Tech Stack

- **Framework:** [React 18](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & [DaisyUI v5](https://daisyui.com/)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Data Fetching:** [TanStack React Query v5](https://tanstack.com/query/latest) & [Axios](https://axios-http.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm (v9 or higher)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/base-user-panel.git
   cd base-user-panel
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env` file in the root directory based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

   Edit the `.env` file with your API credentials:
   ```env
   VITE_API_BASE_URL=https://api.yourdomain.com
   VITE_API_VERSION=v1
   VITE_API_TIMEOUT=30000
   ```

---

## 💻 Commands

Inside the project directory, you can run the following scripts:

| Command | Action |
| :--- | :--- |
| `npm run dev` | Runs the app in development mode at `http://localhost:5173`. |
| `npm run build` | Builds the production-ready bundle into the `dist/` folder. |
| `npm run lint` | Runs ESLint checks to enforce code style. |
| `npm run preview` | Previews the local production build locally. |
| `npm run serve` | Serves the production build on port 3000. |

---

## 📂 Project Structure

```text
src/
├── components/          # Shared global UI components (Snackbar, PageLoader, etc.)
├── core/                # Core configurations & services
│   ├── api/             # Axios client, interceptors, and Base API services
│   ├── config/          # Global queryClient and key constants
│   ├── router/          # App routing tree configuration
│   └── utils/           # Shared utility helper functions
├── features/            # Feature modules (modular & self-contained)
│   ├── auth/            # Auth forms, state store, types, hook triggers, and endpoints
│   ├── layout/          # AppBar, user dropdown menu, layout containers
│   ├── dashboard/       # Dashboard pages and components (extensible)
│   └── profile/         # User profile management pages (extensible)
├── hooks/               # Custom global React hooks
├── index.css            # Global CSS styles & Tailwind directives
└── main.tsx             # App mount entrypoint
```

---

## 📄 License

This project is open-source and licensed under the [MIT License](LICENSE).
