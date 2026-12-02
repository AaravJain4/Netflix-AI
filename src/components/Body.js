import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Browse from "./Browse";
import Login from "./login";
import NotFound from "./NotFound";

// Create the router once, outside the component, so it isn't rebuilt on
// every render of <Body />.
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/browse",
    element: <Browse />,
  },
  {
    path: "/error",
    element: <NotFound />,
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

const Body = () => {
  return <RouterProvider router={appRouter} />;
};

export default Body;
