import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layout/RootLayout";
import Home from "../pages/Home";
import Search from "../pages/Search";
import Details from "../pages/Details";
import Login from "../pages/Login";
import Profile from "../pages/Profile";
import Agencies from "../pages/Agencies";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "search", element: <Search /> },
      { path: "details/:id", element: <Details /> },
      { path: "login", element: <Login /> },
      { path: "profile", element: <Profile /> },
      { path: "agences", element: <Agencies /> },
    ],
  },
]);