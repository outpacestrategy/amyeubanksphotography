import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Nav from "./Nav";
import Footer from "./Footer";
import SchemaJsonLd from "./SchemaJsonLd";
import { localBusinessSchema, personSchema } from "../lib/schema";

/**
 * Site shell. Wraps every route with persistent Nav + Footer and
 * emits the site-wide LocalBusiness + Person JSON-LD blocks once.
 * Also scrolls to top on route change (SPAs need this manually).
 */
export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <>
      <SchemaJsonLd id="local-business" data={localBusinessSchema()} />
      <SchemaJsonLd id="person" data={personSchema()} />
      <Nav />
      <main className="relative z-10">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
