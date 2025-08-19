import { createBrowserRouter } from "react-router-dom";
import Home from "../Pages/Home";
import AddProduct from "../Pages/AddProduct";
import UpdateProduct from "../Pages/UpdateProduct";
import Shop from "../Pages/Shop";
// import Blog from "../Pages/Blog";
// import Tutorial from "../Pages/Tutorial";
// import Contact from "../Pages/Contact";
import Login from "../Pages/login";
import Register from "../Pages/Register";

const NotFound = () => (
  <div style={{ textAlign: "center", marginTop: 40 }}>
    <h2>404 - Page Not Found</h2>
    <p>ไม่พบหน้าที่คุณต้องการ</p>
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <NotFound />,
  },
  {
    path: "/shop",
    element: <Shop />,
    errorElement: <NotFound />,
  },
  // {
  //   path: "/blog",
  //   element: <Blog />,
  //   errorElement: <NotFound />,
  // },
  // {
  //   path: "/tutorial",
  //   element: <Tutorial />,
  //   errorElement: <NotFound />,
  // },
  // {
  //   path: "/contact",
  //   element: <Contact />,
  //   errorElement: <NotFound />,
  // },
  {
    path: "/add-product",
    element: <AddProduct />,
    errorElement: <NotFound />,
  },
  {
    path: "/update-product/:id",
    element: <UpdateProduct />,
    errorElement: <NotFound />,
  },
  {
    path: "/login",
    element: <Login />,
    errorElement: <NotFound />,
  },
  {
    path: "/register",
    element: <Register />,
    errorElement: <NotFound />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
