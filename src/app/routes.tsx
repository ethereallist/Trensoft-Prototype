import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/layout/RootLayout";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { VirtualOfficePage } from "./pages/VirtualOfficePage";
import { ProvidersPage } from "./pages/ProvidersPage";
import { ContactPage } from "./pages/ContactPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "servicios", Component: ServicesPage },
      { path: "oficina-virtual", Component: VirtualOfficePage },
      { path: "proveedores", Component: ProvidersPage },
      { path: "contacto", Component: ContactPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
