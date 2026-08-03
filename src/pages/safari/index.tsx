import React, { useEffect } from "react";
import Navbar from "../../components/nav/Navbar";
import Footer from "../../components/footer/Footer";
import { motion } from "framer-motion";
import SafariRouteCard from "../../components/routes/SafariRouteCard";

import safariRoutes from "../../../safari-routes.json";

const CDN_URL = import.meta.env.VITE_CDN_URL;

const routes = safariRoutes.map((route) => ({
  id: route.id,
  title: route.title,
  duration: route.duration,
  tagline: route.tagline,
  description: route.description,
  imageSrc: route.imageSrc ? `${CDN_URL}/src${route.imageSrc}` : `${CDN_URL}/src/assets/img/ngorongoro.jpg`,
  features: route.features || [],
}));

const SafariRoutesPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col bg-white overflow-x-hidden">
      {/* Header */}
      <Navbar />

      {/* Main Content Area */}
      <main className="grow pt-20 md:pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col lg:flex-row gap-8 lg:gap-12 py-6 sm:py-8">
          {/* Left Sidebar */}
          <aside className="w-full lg:w-1/3 relative lg:sticky lg:top-28 self-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 sm:mb-6">
                Explore Wild{" "}
                <span className="text-earth-tone">Tanzania Safaris</span>
              </h1>
              <p className="text-muted-grey text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 leading-relaxed">
                Immerse yourself in Tanzania's world-renowned national parks and game reserves. Witness the African Big Five, spectacular migration sights, and pristine wilderness.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-4">
                <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold">
                  <div className="w-2.5 h-2.5 rounded-full bg-earth-tone shrink-0" />
                  <span>Custom & Private Safari Itineraries</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold">
                  <div className="w-2.5 h-2.5 rounded-full bg-earth-tone shrink-0" />
                  <span>Experienced Local Wildlife Guides</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold">
                  <div className="w-2.5 h-2.5 rounded-full bg-earth-tone shrink-0" />
                  <span>4x4 Pop-Up Roof Safari Land Cruisers</span>
                </div>
              </div>
            </motion.div>
          </aside>

          {/* Cards Grid */}
          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 pb-8 sm:pb-12">
              {routes.map((route, index) => (
                <SafariRouteCard
                  key={index}
                  id={route.id}
                  title={route.title}
                  duration={route.duration}
                  tagline={route.tagline}
                  description={route.description}
                  imageSrc={route.imageSrc}
                  features={route.features}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default SafariRoutesPage;
