import BannerHero from "./BannerHero";
import BannerHeader from "./BannerHeader";
import TripPlannerForm from "./TripPlannerForm";

const Banner = () => {
  const CDN_URL = import.meta.env.VITE_CDN_URL;
  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 w-full h-full bg-center bg-cover"
        style={{ backgroundImage: `url(${CDN_URL}/src/assets/img/banner.jpg)` }}
      />
      <div className="absolute inset-0 w-full h-full bg-[#E5D3B3]/30" />
      {/* Readability scrim: strong cream wash behind the text column, fading out toward the form */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-b lg:bg-gradient-to-r from-[#F5EBDD]/90 via-[#F5EBDD]/60 to-transparent" />
      <BannerHeader />
      <div className="relative z-[5] w-full min-h-screen flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-14 px-6 md:px-16 xl:px-28 pt-28 pb-16 lg:py-24">
        <div className="flex-1 max-w-2xl w-full">
          <BannerHero />
        </div>
        <div className="flex-1 max-w-[460px] w-full flex justify-center lg:justify-end">
          <TripPlannerForm />
        </div>
      </div>
    </div>
  );
};

export default Banner;
