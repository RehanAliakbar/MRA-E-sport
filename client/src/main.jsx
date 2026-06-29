import React from "react";
import ReactDom from 'react-dom/client'
import './index.css'
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/AppRouter";
import AuthProvider from "./contexts/AuthContext";

ReactDom.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
    <RouterProvider router={router}/>

    </AuthProvider>
  </React.StrictMode>,
)