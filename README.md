# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



# User Management Dashboard (Frontend)

A React-based **User Management Dashboard** that connects to a FeathersJS backend for managing users. Features include:

- Fetching and displaying users
- Adding new users
- Editing existing users
- Soft deleting users
- Filtering users by gender
- Responsive UI using Tailwind CSS

---

## Table of Contents

- [Demo](#demo)
- [Technologies](#technologies)
- [Setup](#setup)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Environment Variables](#environment-variables)
- [Features](#features)
- [Notes](#notes)

---

## Demo

![Dashboard Screenshot](./screenshot.png)  
*Replace with actual screenshot of your dashboard.*

---

## Technologies

- **React.js** (functional components)
- **React Router**
- **Axios** for HTTP requests
- **Tailwind CSS** for styling
- **FeathersJS** backend API integration

---

## Setup

1. Clone the repository:

```bash
git clone https://github.com/sreedev-ds/frontend.git
cd frontend

---

npm install



---
in .env

VITE_API_BASE_URL=http://localhost:3030

---

npm run dev

---

open http://localhost:5173


---

Folder-Structure

src/
 ├─ api.js            # Axios instance & API calls
 ├─ App.jsx           # Main app component
 ├─ main.jsx          # Entry point
 ├─ index.css         # Global styles
 ├─ components/
 │   ├─ UserTable.jsx # Display users table & actions
 │   └─ UserForm.jsx  # Form for add/edit user
 └─ pages/
     └─ Dashboard.jsx # Main dashboard page


---

VITE_API_BASE_URL – Base URL of your backend API. Example:

VITE_API_BASE_URL=http://localhost:3030


---

MIT License


---

If you want, I can also create a **combined README for both frontend and backend** so your project has a single document for setup, running, and development instructions. This is handy if you plan to share or deploy the project.  

Do you want me to do that?
