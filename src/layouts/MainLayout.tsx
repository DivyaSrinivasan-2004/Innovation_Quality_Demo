import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";

import Header from "../components/navigation/Header";

function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

export default MainLayout;