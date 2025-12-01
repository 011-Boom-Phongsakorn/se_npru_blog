import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Post from "../pages/Post";
import Loggin from "../pages/Login";
import Login from "../pages/Login";
import Register from "../pages/Register";
import CreatePost from "../pages/CreatePost";
import EditPost from "../pages/EditPost";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/post/:id",
    element: <Post />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/create-post",
    element: <CreatePost />,
  },
  {
    path: "/edit-post",
    element: <EditPost />,
  },
]);

export default router;
