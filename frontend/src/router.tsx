import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <p>Home</p>,
  },
  {
    path: "/about",
    element: <p>About</p>,
  },
  {
    path: "/contact",
    element: <p>Contact</p>,
  },
  {
    path: "*",
    element: <p>404 - Not found</p>,
  },
]);
