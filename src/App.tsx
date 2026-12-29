
import { Routes, Route } from "react-router";

import MainLayout from "./layouts/MainLayout";

import Enquiry from "./pages/Enquiry";
import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetails";
import OurProcess from "./pages/OurProcess";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Footer from "./pages/Home/Footer";
import Contact from "./pages/Contact";
import About from "./pages/About";
import HomePage from "./pages/Home/HomePage";
import ServicesPage from "./pages/Services/ServicesPage";
import ServiceDetailsPage from "./pages/Services/ServiceDetailsPage";
import PlaceholderPage from "./pages/Shared/PlaceholderPage";
import PrivacyPolicy from "./pages/Shared/PrivacyPolicy";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>

        {/* Main Pages */}
        <Route path="/" element={<HomePage />} />

        {/* Service Pages */}
        <Route path="/services" element={<ServicesPage />} />
        <Route
          path="/services/:serviceSlug"
          element={<ServiceDetailsPage />}
        />

        {/* Other Website Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/our-process" element={<OurProcess />} />
        <Route path="/enquiry" element={<Enquiry />} />

        <Route path="/contact" element={<><Contact /><Footer /></>} />

        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:slug" element={<BlogDetails />} />

        <Route path="/projects" element={<><Projects /><Footer /></>} />
        <Route path="/projects/:slug" element={<><ProjectDetails /><Footer /></>} />


        <Route
          path="/terms-and-conditions"
          element={
            <PlaceholderPage
              title="Terms and Conditions"
              description="Review the terms governing our services."
            />
          }
        />

        {/* 404 Page */}
        <Route
          path="*"
          element={
            <PlaceholderPage
              title="404 - Page Not Found"
              description="The page you're looking for doesn't exist."
            />
          }
        />
        <Route 
        path="/privacy-policy" 
        element={
        <PrivacyPolicy />
        } 
        />

      </Route>
    </Routes>
  );


}

export default App;
