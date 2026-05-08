# Bridge of Hope - React Static Frontend

Welcome to the **Bridge of Hope** React Frontend! This project has been carefully structured to be **beginner-friendly**, ensuring it's easy to read, maintain, and learn from.

## Code Concepts Used
To keep things straightforward and focused on fundamental React concepts, this application relies exclusively on:
1. **Functional Components**: Building modular and reusable UI elements.
2. **React Router DOM**: Navigating between different pages without reloading the browser (`<Routes>`, `<Route>`, `<Link>`).
3. **React Hooks**: 
   - `useState` for managing local component state.
   - `useEffect` for handling side-effects (like fetching data when a page loads).
4. **Props**: Passing data from parent components to child components to keep them dynamic.
5. **API Fetch (Mock Data)**: Simulating real backend API calls. Since this is a static frontend, data is requested from `src/services/mockData.js`, acting as our database.

No complex state management libraries (like Redux or Zustand) or tricky higher-order concepts are used. This keeps everything purely focused on core React architecture!

## Folder Structure

Our project separates concerns into clean, easily understandable directories within the `src/` folder:

```text
src/
 ├── assets/          # Static media like pictures, icons, and svgs.
 ├── components/      # Reusable UI building blocks.
 │   ├── common/      # Generic pieces like Buttons, Badges, Table formats.
 │   ├── dashboard/   # Dashboard-specific elements like StatCards, ActionCards.
 │   └── layout/      # Major structural elements like Navbar and Footer.
 ├── pages/           # High-level route pages (e.g., Login, About, LandingPage, DonorDashboard).
 ├── routes/          # Centralized configuration mapping URLs to their corresponding pages (AppRoutes.jsx).
 ├── services/        # Logic that interfaces with data (e.g., mockData.js containing our dummy fetch responses).
 ├── styles/          # All CSS files carefully categorized to match our components and pages.
 │   ├── components/
 │   ├── layout/
 │   └── pages/
 ├── App.jsx          # The main entry wrapper loading navigation and routes.
 └── main.jsx         # Mounts the React app into the DOM.
```

## How to Get Started
1. Run `npm install` to download dependencies (React, React Router, Lucide Icons).
2. Run `npm run dev` to start everything on your local development server.
3. Once running, you can explore the file structure. Notice how each file has one clear job—a `Page` fetches the data using `useEffect`, saves it using `useState`, and passes it down to `Components` using `props`.
