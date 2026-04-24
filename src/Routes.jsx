
import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from "@tanstack/react-router";


import Navbar from "./assets/Components/Navbar";
import Footer from "./assets/Components/Footer";
import Home from "./assets/Components/Home";
import CarParts from "./assets/Components/CarParts";


const rootRoute = createRootRoute({
  component: function RootLayout() {
    return (
      <>
        <Navbar />

        <div style={{ padding: "1rem" }}>
          <Outlet />
        </div>

        <Footer />
      </>
    );
  },
});


const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});


const carPartsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/carparts",
  component: CarParts,
});


const routeTree = rootRoute.addChildren([
  homeRoute,
  carPartsRoute,
]);


export const router = createRouter({
  routeTree,
});