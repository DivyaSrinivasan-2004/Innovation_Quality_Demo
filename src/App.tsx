
import { Routes, Route } from "react-router";

import MainLayout from "./layouts/MainLayout";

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
        <Route
          path="/about"
          element={
            <PlaceholderPage
              title="About Us"
              description="Learn more about IQ and our commitment to quality."
            />
          }
        />

        <Route
          path="/contact"
          element={
            <PlaceholderPage
              title="Contact Us"
              description="Get in touch with our team."
            />
          }
        />

        <Route
          path="/blogs"
          element={
            <PlaceholderPage
              title="Our Blogs"
              description="Explore insights, ideas and inspiration."
            />
          }
        />

        <Route
          path="/projects"
          element={
            <PlaceholderPage
              title="Our Projects"
              description="Explore our completed work."
            />
          }
        />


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
