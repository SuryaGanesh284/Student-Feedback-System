  import { RouterProvider } from 'react-router';
  import { router } from './routes.js';
import { Toaster } from "./components/ui/sonner.jsx";
  
  export default function App() {
    return (
      <div className="app-root">
        <RouterProvider router={router} />
        <Toaster />
      </div>
    );
  }