import React from "react";
import WidgetAbout from "./WidgetAbout";
import WidgetGallery from "./WidgetGallery";
import ProfileCard from "./ProfileCard";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-[#28292F] text-white p-4 lg:p-8">
      <div className="max-w-[95rem] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="lg:col-span-1">
          <div className="bg-[#373E44] rounded-2xl shadow-lg border border-[#96BEE7] h-full min-h-[200px] p-6">
              <div className="flex items-center justify-center h-full text-gray-400">
                Left Content Area
              </div>
            </div>
          </div>
          <div className="lg:col-span-1 space-y-8">
            <ProfileCard />
            <hr className="w-[90%] mx-auto border-gray-600/50 border-2 rounded-3xl" />
            <WidgetGallery />
            <hr className="w-[90%] mx-auto border-gray-600/50 border-2 rounded-3xl" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
