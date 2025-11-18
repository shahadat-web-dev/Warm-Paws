import { createBrowserRouter } from "react-router";
import MainLayout from "../../Layout/MainLayout";
import Home from "../../pages/Home";
import Services from "../../pages/Services";
import Login from "../../pages/Login";
import Register from "../../pages/Register";
import AuthLayout from "../../Layout/AuthLayout";
import Profile from "../../pages/Profile";
import CardDetails from "../../pages/CardDetails";
import Loading from "../Loading";


const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "service",
        element: <Services />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
    ],
  },

  {
    path: "auth",
    element: <AuthLayout />,
    children: [
      {
        path: "login", 
        element: <Login />,
      },
      {
        path: "register", // 
        element: <Register />,
      },
     
    ],
  },

  {
    path: "card-details/:serviceId",
    element: <CardDetails />,
    loader: () => fetch("/data.json"),
    hydrateFallbackElement: <Loading />,
  },

  {
    path: "*",
    element: <h2>Error 404 - Page Not Found</h2>,
  },
]);

export default router;
