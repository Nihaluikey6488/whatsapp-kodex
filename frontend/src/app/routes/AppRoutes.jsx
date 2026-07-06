import React, { useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "../../shared/ui/pages/Home";
import Login from "../../features/auth/ui/screens/Login";
import Register from "../../features/auth/ui/screens/Register";
import Public from "./Public";
import Protected from "./Protected";
import useAuth from "../../features/auth/hooks/useAuth";
import { useDispatch } from "react-redux";
import { currentUser } from "../../features/auth/services/auth.api";
import { setLoading, setUser } from "../../features/auth/state/auth.slice";

const Approutes = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const handleCurrentUser = async () => {
      try {
        const data = await currentUser();
       
        dispatch(setUser(data.user));
      } catch (error) {
        console.log("Error fetching current user", error);
      } finally {

        dispatch(setLoading(false));
      }
    };
    handleCurrentUser();
  }, []);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Public />,
      children: [
        {
          path: "",
          element: <Login />,
        },
        {
          path: "register",
          element: <Register />,
        },
      ],
    },
    {
      path: "/home",
      element: <Protected />,
      children: [
        {
          path: "",
          element: <Home />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default Approutes;
