import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/home/HomePage";
import AboutUs from "./pages/about/About";
import Services from "./pages/services/Service";
import ContactSection from "./pages/contact/ContactSection";

const App = createBrowserRouter([
  // {
  //   path: "/",
  //   element: <LoginPage />,
  // },
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "about",
        element: <AboutUs />,
      },
      {
        path: "services",
        element: <Services />,
        // children: [
        //   { path: "web", element: <WebApp /> },
        //   { path: "mobile", element: <MobileApp /> },
        // ],
      },
      {
        path:"contact",
        element:<ContactSection/>
      }
    ],
  },
]);

export default App;
