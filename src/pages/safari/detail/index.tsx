import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { motion } from "framer-motion";
import Navbar from "../../../components/nav/Navbar";
import Footer from "../../../components/footer/Footer";
import safariRoutes from "../../../../safari-routes.json";

// Icons
import {
  FaArrowLeft,
  FaPaw,
  FaCheckCircle,
  FaInfoCircle,
  FaCompass,
  FaTree,
  FaUtensils,
  FaBinoculars,
} from "react-icons/fa";

const CDN_URL = import.meta.env.VITE_CDN_URL;

interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals?: string[];
  main_destination?: string;
  accommodation?: string;
  wildlife?: Record<string, string>;
  accommodation_options?: {
    mid_range?: string;
    luxury?: string;
  };
}

interface SafariDetail {
  id: string;
  title: string;
  duration: string;
  tagline?: string;
  description: string;
  highlights: string[];
  imageSrc: string;
  features: string[];
  parks: string[];
  itinerary: ItineraryDay[];
  included: string[];
  excluded: string[];
  tipping_guide?: {
    guide_per_day?: number;
    cook_per_day?: number;
    currency?: string;
    note?: string;
  };
  suggested_to_bring?: string[];
}

const SafariRouteDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<
    "overview" | "itinerary" | "inclusions" | "prep"
  >("overview");
  const [activeDay, setActiveDay] = useState<number>(0);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const routeDataRaw = safariRoutes.find((r) => r.id === id);
  if (!routeDataRaw) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <main className="grow flex flex-col items-center justify-center py-20 px-6 font-body">
          <h2 className="text-3xl font-black text-deep-charcoal mb-4">
            Safari Not Found
          </h2>
          <p className="text-muted-grey mb-8">
            The requested Tanzania safari itinerary could not be found.
          </p>
          <button
            onClick={() => navigate("/safaris")}
            className="px-6 py-3 bg-primary text-white font-bold rounded-xl flex items-center gap-2 hover:bg-primary-dark transition shadow-md cursor-pointer"
          >
            <FaArrowLeft /> Back to All Safaris
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  // Cast JSON data safely
  const route = routeDataRaw as unknown as SafariDetail;

  // Resolve Image with fallback
  const resolvedImageSrc = route.imageSrc
    ? `${CDN_URL}/src${route.imageSrc}`
    : `${CDN_URL}/src/assets/img/ngorongoro.jpg`;

  return (
    <div className="min-h-screen w-full flex flex-col bg-gray-50 font-body">
      <Navbar />

      {/* Header Back Button Row */}
      <div className="pt-24 pb-4 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <button
          onClick={() => navigate("/safaris")}
          className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-primary transition group cursor-pointer"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Back to Safaris Listing
        </button>
      </div>

      {/* Hero Banner Section */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto w-full mb-12">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px] md:h-[500px]">
          {/* Background Image */}
          <img
            src={resolvedImageSrc}
            alt={route.title}
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

          {/* Hero Content */}
          <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              {/* Badges */}
              <div className="flex flex-wrap gap-2.5 mb-4">
                <span className="bg-primary text-white text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full border border-primary/20">
                  {route.duration}
                </span>
                {route.tagline && (
                  <span className="bg-emerald-600 border border-emerald-500 text-white text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
                    {route.tagline}
                  </span>
                )}
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight">
                {route.title}
              </h1>
              <p className="text-gray-200/90 text-sm md:text-base mt-4 font-medium leading-relaxed max-w-2xl">
                {route.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Grid */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto w-full pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Columns (Tabs & Content) */}
          <div className="lg:col-span-2 flex flex-col">
            {/* Tab Controls */}
            <div className="flex border-b border-gray-200 overflow-x-auto scrollbar-none mb-8">
              {[
                { id: "overview", label: "Overview" },
                { id: "itinerary", label: "Daily Itinerary" },
                { id: "inclusions", label: "Inclusions & Extras" },
                { id: "prep", label: "Safari Prep & Packing" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-4 px-6 font-bold text-sm border-b-2 transition-all shrink-0 cursor-pointer ${
                    activeTab === tab.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-grey hover:text-deep-charcoal"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Panels */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-gray-100">
              {/* PANEL 1: OVERVIEW */}
              {activeTab === "overview" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8"
                >
                  <div>
                    <h3 className="text-2xl font-black text-deep-charcoal mb-4">
                      Safari Highlights
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {route.highlights.map((highlight, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-200/50"
                        >
                          <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                            <FaCheckCircle size={14} />
                          </span>
                          <span className="text-sm font-semibold text-gray-700 leading-relaxed">
                            {highlight}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {route.parks && route.parks.length > 0 && (
                    <div>
                      <h3 className="text-2xl font-black text-deep-charcoal mb-4">
                        Parks & Destinations Visited
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {route.parks.map((park, index) => (
                          <div
                            key={index}
                            className="p-4 bg-gray-50 border border-gray-150 rounded-2xl flex items-center gap-3"
                          >
                            <FaTree className="text-emerald-600" size={20} />
                            <span className="text-sm font-extrabold text-deep-charcoal">
                              {park}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* PANEL 2: DAILY ITINERARY */}
              {activeTab === "itinerary" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col md:flex-row gap-8"
                >
                  {/* Daily Selection Tabs */}
                  <div className="flex md:flex-col gap-2 overflow-x-auto md:w-32 border-b md:border-b-0 md:border-r border-gray-150 pb-4 md:pb-0 shrink-0 scrollbar-none">
                    {route.itinerary.map((day, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveDay(idx)}
                        className={`py-2.5 px-4 font-bold text-xs uppercase rounded-xl tracking-wider text-left transition shrink-0 cursor-pointer ${
                          activeDay === idx
                            ? "bg-primary text-white shadow-md"
                            : "text-muted-grey hover:bg-gray-100 hover:text-deep-charcoal"
                        }`}
                      >
                        Day{" "}
                        {day.day === 0
                          ? "Arr"
                          : day.day === route.itinerary.length - 1 &&
                              day.day !== 0
                            ? "Dep"
                            : day.day}
                      </button>
                    ))}
                  </div>

                  {/* Day Content */}
                  <div className="grow space-y-6">
                    <div>
                      <span className="text-xs font-extrabold text-primary uppercase tracking-widest">
                        {route.itinerary[activeDay].day === 0
                          ? "Arrival / Briefing"
                          : `Day ${route.itinerary[activeDay].day} Detail`}
                      </span>
                      <h4 className="text-2xl font-black text-deep-charcoal mt-1">
                        {route.itinerary[activeDay].title}
                      </h4>
                    </div>

                    <p className="text-muted-grey text-sm font-medium leading-relaxed">
                      {route.itinerary[activeDay].description}
                    </p>

                    {/* Additional Details for Day */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-gray-100 pt-6">
                      {route.itinerary[activeDay].main_destination && (
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-150 flex items-center justify-center text-primary">
                            <FaCompass size={16} />
                          </div>
                          <div>
                            <div className="text-[10px] text-gray-400 font-bold uppercase">
                              Main Destination
                            </div>
                            <div className="text-sm font-extrabold text-deep-charcoal">
                              {route.itinerary[activeDay].main_destination}
                            </div>
                          </div>
                        </div>
                      )}

                      {route.itinerary[activeDay].meals && (
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-150 flex items-center justify-center text-primary">
                            <FaUtensils size={16} />
                          </div>
                          <div>
                            <div className="text-[10px] text-gray-400 font-bold uppercase">
                              Meals Included
                            </div>
                            <div className="text-sm font-extrabold text-deep-charcoal">
                              {route.itinerary[activeDay].meals.join(", ")}
                            </div>
                          </div>
                        </div>
                      )}

                      {route.itinerary[activeDay].accommodation && (
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-150 flex items-center justify-center text-primary">
                            <FaBed size={16} />
                          </div>
                          <div>
                            <div className="text-[10px] text-gray-400 font-bold uppercase">
                              Accommodation
                            </div>
                            <div className="text-sm font-extrabold text-deep-charcoal">
                              {route.itinerary[activeDay].accommodation}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Wildlife Info if present */}
                    {route.itinerary[activeDay].wildlife && (
                      <div className="mt-4 bg-emerald-50/50 border border-emerald-200/60 p-4 rounded-2xl">
                        <h5 className="font-extrabold text-xs text-emerald-800 uppercase tracking-wider mb-2 flex items-center gap-2">
                          <FaPaw className="text-emerald-600" /> Key Wildlife Sightings
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {Object.entries(
                            route.itinerary[activeDay].wildlife || {}
                          ).map(([animal, abundance], i) => (
                            <span
                              key={i}
                              className="text-xs font-semibold bg-white border border-emerald-200 text-emerald-900 px-2.5 py-1 rounded-lg"
                            >
                              {animal}: {abundance}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* PANEL 3: INCLUSIONS & EXTRAS */}
              {activeTab === "inclusions" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-lg font-black text-emerald-700 mb-4 flex items-center gap-2">
                        <FaCheckCircle /> Included in Package
                      </h4>
                      <ul className="space-y-3.5">
                        {route.included.map((inc, i) => (
                          <li
                            key={i}
                            className="text-xs font-semibold text-gray-600 flex items-start gap-2 leading-relaxed"
                          >
                            <span className="text-emerald-500 shrink-0 mt-0.5">
                              •
                            </span>
                            {inc}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-black text-rose-700 mb-4 flex items-center gap-2">
                        <FaInfoCircle /> Excluded / Extras
                      </h4>
                      <ul className="space-y-3.5">
                        {route.excluded.map((exc, i) => (
                          <li
                            key={i}
                            className="text-xs font-semibold text-gray-600 flex items-start gap-2 leading-relaxed"
                          >
                            <span className="text-rose-500 shrink-0 mt-0.5">
                              •
                            </span>
                            {exc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PANEL 4: PREP & PACKING */}
              {activeTab === "prep" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8"
                >
                  {route.suggested_to_bring && (
                    <div>
                      <h3 className="text-2xl font-black text-deep-charcoal mb-4 flex items-center gap-2">
                        <FaBinoculars className="text-primary" />
                        Suggested Packing List
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {route.suggested_to_bring.map((item, i) => (
                          <div
                            key={i}
                            className="p-3 bg-gray-50 border border-gray-150 rounded-xl flex items-center gap-3 text-xs font-semibold text-gray-700"
                          >
                            <span className="w-2 h-2 rounded-full bg-earth-tone" />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {route.tipping_guide && (
                    <div className="border-t border-gray-100 pt-6">
                      <h3 className="text-xl font-black text-deep-charcoal mb-3">
                        Recommended Tipping Guide
                      </h3>
                      <p className="text-xs text-muted-grey font-semibold mb-4">
                        {route.tipping_guide.note ||
                          "Tipping is voluntary and greatly appreciated by our dedicated safari crew."}
                      </p>
                      <div className="flex flex-wrap gap-4">
                        {route.tipping_guide.guide_per_day && (
                          <div className="p-4 bg-gray-50 border border-gray-150 rounded-2xl flex flex-col items-center">
                            <span className="text-[10px] text-gray-400 font-bold uppercase">
                              Safari Guide
                            </span>
                            <span className="text-lg font-black text-deep-charcoal mt-1">
                              ${route.tipping_guide.guide_per_day} / day
                            </span>
                          </div>
                        )}
                        {route.tipping_guide.cook_per_day && (
                          <div className="p-4 bg-gray-50 border border-gray-150 rounded-2xl flex flex-col items-center">
                            <span className="text-[10px] text-gray-400 font-bold uppercase">
                              Safari Cook
                            </span>
                            <span className="text-lg font-black text-deep-charcoal mt-1">
                              ${route.tipping_guide.cook_per_day} / day
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </div>

          {/* Right Column (Inquiry Sidebar Card) */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-muted-grey rounded-3xl p-6 md:p-8 shadow-lg sticky top-28 space-y-6">
              <div>
                <h4 className="text-xl font-black text-deep-charcoal">
                  Book Your Safari
                </h4>
                <p className="text-xs text-muted-grey font-semibold mt-1.5 leading-relaxed">
                  Ready to explore Tanzania's wild wonders? Inquire about the{" "}
                  {route.title} and receive a customized quote.
                </p>
              </div>

              {/* Inquiry Form */}
              <div className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">
                    Safari Package
                  </label>
                  <input
                    type="text"
                    disabled
                    value={route.title}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 font-bold text-xs text-gray-600 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">
                    Preferred Month
                  </label>
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 font-bold text-xs text-deep-charcoal focus:outline-none cursor-pointer">
                    <option>January</option>
                    <option>February</option>
                    <option>March</option>
                    <option>June</option>
                    <option>July</option>
                    <option>August</option>
                    <option>September</option>
                    <option>October</option>
                    <option>December</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">
                    Group Size
                  </label>
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 font-bold text-xs text-deep-charcoal focus:outline-none cursor-pointer">
                    <option>1 Traveler (Solo)</option>
                    <option>2 - 3 Travelers</option>
                    <option>4 - 6 Travelers</option>
                    <option>7+ Group</option>
                  </select>
                </div>
              </div>

              {/* WhatsApp Button */}
              <button
                onClick={() => {
                  const url = `https://wa.me/255748157630?text=Hi!%20I'm%20interested%20in%20booking%20the%20${encodeURIComponent(route.title)}%20(${route.duration}).`;
                  window.open(url, "_blank");
                }}
                className="w-full py-3.5 bg-secondary hover:bg-secondary-dark text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                Inquire on WhatsApp
              </button>

              <div className="text-[10px] text-center font-bold text-muted-grey border-t border-gray-100 pt-4 flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                Custom private departure dates available
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

// Helper Bed Icon
const FaBed = ({ size = 16 }: { size?: number }) => (
  <svg
    stroke="currentColor"
    fill="currentColor"
    strokeWidth="0"
    viewBox="0 0 640 512"
    height={size}
    width={size}
  >
    <path d="M176 256c44.11 0 80-35.89 80-80s-35.89-80-80-80-80 35.89-80 80 35.89 80 80 80zm352-128H320c-17.67 0-32 14.33-32 32v192H64V64c0-17.67-14.33-32-32-32S0 46.33 0 64v384c0 17.67 14.33 32 32 32s32-14.33 32-32v-32h512v32c0 17.67 14.33 32 32 32s32-14.33 32-32V256c0-70.69-57.31-128-128-128z" />
  </svg>
);

export default SafariRouteDetailPage;
