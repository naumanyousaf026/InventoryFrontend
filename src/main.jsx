import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Signup from "./components/signup.jsx";
import LoginPage from "./components/login.jsx";
import Dashboard from "./components/dashboard.jsx";
import Finance from "./components/Finance.jsx";
import InventoryForm from "./components/InventoryForm.jsx";
import Products from "./components/Products.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },

  {
    path: "/Signup",
    element: <Signup />,
  },
  {
    path:"/login",
    element:<LoginPage/>,
  },
  {
path:"/dashboard",
element:<Dashboard/>

  },
  {path:"/finance",
  element:<Finance/>,
},
{
  path:"/inventory",
  element:<InventoryForm/>,
},
{path:"/product",
  element:<Products/>,
}
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
