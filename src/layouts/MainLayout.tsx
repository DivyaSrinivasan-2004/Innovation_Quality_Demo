import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";

import EnquiryModal from "../components/EnquiryModal";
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
      <EnquiryModal />
    </>
  );
}

export default MainLayout;