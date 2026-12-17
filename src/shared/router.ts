import { createBrowserRouter } from "react-router";
import App from "@/pages/App";
import MovieDetail from "@/pages/MovieDetail";
// Router
export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: "/movie",
    Component: MovieDetail,
  },
]);
