import React, { useEffect, useState, useRef } from "react";
import AxiosInstance from "../../components/AxiosInstance";
import defaultImage from "../../images/person.PNG";
import clgLogo from "../../images/default_logo.PNG";
import { FaHome } from "react-icons/fa";

// Slider
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Icons (Lucide React)
import {
  BookOpen,
  CreditCard,
  Bell,
  Award,
  Users,
  GraduationCap,
  Calendar,
  ClipboardList,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function CollegeOverview() {
  const [instituteInfo, setInstituteInfo] = useState(null);
  const [principal, setPrincipal] = useState(null);
  const [gallery, setGallery] = useState([]);

  // For slider control
  const [nav1, setNav1] = useState(null);
  const [nav2, setNav2] = useState(null);

  // Ref for main slider to manually trigger next/prev
  const mainSliderRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [instRes, principalRes, galleryRes] = await Promise.all([
          AxiosInstance.get("institutions/"),
          AxiosInstance.get("principal-vice-principal/"),
          AxiosInstance.get("gallery/"),
        ]);

        const instArr = Array.isArray(instRes.data) ? instRes.data : [];
        setInstituteInfo(instArr[0] || null);

        const principals = Array.isArray(principalRes.data)
          ? principalRes.data
          : [];
        const p = principals.find(
          (person) =>
            String(person?.designation || "").toLowerCase() === "principal"
        );
        setPrincipal(p || null);

        setGallery(Array.isArray(galleryRes.data) ? galleryRes.data : []);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchData();
  }, []);

  // Quick Menu with icons + blink
  const quickMenus = [
    {
      name: "অনলাইন ভর্তি",
      color: "bg-red-100 text-red-800",
      icon: <BookOpen size={18} />,
      blink: true,
    },
    {
      name: "বেতন/ফি পরিশোধ",
      color: "bg-green-100 text-green-800",
      icon: <CreditCard size={18} />,
      blink: true,
    },
    {
      name: "নোটিশ",
      color: "bg-teal-100 text-teal-800",
      icon: <Bell size={18} />,
    },
    {
      name: "ফলাফল",
      color: "bg-cyan-100 text-cyan-800",
      icon: <Award size={18} />,
    },
    {
      name: "শিক্ষক তালিকা",
      color: "bg-sky-100 text-sky-800",
      icon: <Users size={18} />,
    },
    {
      name: "ছাত্র-ছাত্রীর তালিকা",
      color: "bg-lime-100 text-lime-800",
      icon: <GraduationCap size={18} />,
    },
    {
      name: "ক্লাস রুটিন",
      color: "bg-emerald-100 text-emerald-800",
      icon: <Calendar size={18} />,
    },
    {
      name: "পরীক্ষার রুটিন",
      color: "bg-green-100 text-green-800",
      icon: <ClipboardList size={18} />,
    },
  ];

  // Slider settings
  const mainSettings = {
    asNavFor: nav2,
    ref: (slider) => setNav1(slider),
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false, // hide default arrows
    fade: true,
  };

  const thumbSettings = {
    asNavFor: nav1,
    ref: (slider) => setNav2(slider),
    slidesToShow: 3,
    swipeToSlide: true,
    focusOnSelect: true,
    arrows: false,
  };

  return (
    <div className="bg-gray-50 py-6 px-4 md:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Menu */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {quickMenus.map((menu, idx) => (
              <div
                key={idx}
                className={`flex flex-col items-center justify-center rounded-md p-3 font-semibold text-sm shadow hover:shadow-md cursor-pointer ${menu.color} ${
                  menu.blink ? "animate-blink" : ""
                }`}
              >
                <div className="mb-1">{menu.icon}</div>
                <span>{menu.name}</span>
              </div>
            ))}
          </div>

          {/* Photo Gallery (Slider with Thumbnails) */}
          <div className="bg-white border shadow rounded-md mt-4">
            <h2 className="bg-[#007A55] text-white px-3 py-2 text-sm font-bold">
              প্রতিষ্ঠানের ছবি সমূহ
            </h2>
            <div className="p-3">
              {gallery.length > 0 ? (
                <>
                  {/* Main Slider */}
                  <Slider {...mainSettings} ref={mainSliderRef} className="mb-3">
                    {gallery.map((g, i) => (
                      <div key={i}>
                        <img
                          src={g.image}
                          alt={`Gallery ${i}`}
                          className="rounded-md border w-full h-72 object-cover"
                        />
                      </div>
                    ))}
                  </Slider>

                  {/* Thumbnail Slider */}
                  <Slider {...thumbSettings} className="mt-2">
                    {gallery.map((g, i) => (
                      <div key={i} className="px-1">
                        <img
                          src={g.image}
                          alt={`Thumbnail ${i}`}
                          className="rounded-md border h-20 w-full object-cover cursor-pointer"
                        />
                      </div>
                    ))}
                  </Slider>

                  {/* Next / Previous Buttons */}
                  <div className="flex justify-end mt-2 space-x-2">
                    <button
                      onClick={() => mainSliderRef.current?.slickPrev()}
                      className="flex items-center px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm"
                    >
                      <ChevronLeft size={16} className="mr-1" /> Previous
                    </button>
                    <button
                      onClick={() => mainSliderRef.current?.slickNext()}
                      className="flex items-center px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm"
                    >
                      Next <ChevronRight size={16} className="ml-1" />
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-gray-500 text-sm">No images available</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Principal Message */}
          <div className="bg-white border shadow rounded-md p-4">
            <h3 className="bg-[#007A55] text-white text-center py-1 rounded text-sm font-bold mb-5">
              অধ্যক্ষের বাণী
            </h3>
            <div className="flex flex-col items-center">
              <img
                src={principal?.photo || defaultImage}
                alt="Principal"
                className="w-32 h-32 object-cover rounded border mb-3"
                onError={(e) => (e.currentTarget.src = defaultImage)}
              />
              <h3 className="font-bold text-gray-800 text-sm">
                {principal?.full_name || "প্রধান শিক্ষকের নাম"}
              </h3>
            </div>
            <p className="text-xs text-gray-600 mt-3 text-justify leading-relaxed">
              {principal?.message ||
                "আমাদের উপর সত্য নির্ভরশীল নয়, সত্যের উপর আমরা নির্ভরশীল..."}
            </p>
          </div>

          {/* Welcome Box */}
          <div className="bg-white border shadow rounded-md p-4">
            <h3 className="bg-[#007A55] text-white text-center py-1 rounded text-sm font-bold">
              আমাদের কলেজে আপনাকে স্বাগতম
            </h3>
            <img
              src={instituteInfo?.institution_image || clgLogo}
              alt="College"
              className="w-full h-32 object-cover mt-2 rounded"
            />
            <p className="text-sm text-gray-600 mt-3 text-justify leading-relaxed">
              {instituteInfo?.history}</p>
            <p className="text-sm text-gray-600 mt-3 text-justify leading-relaxed">
              {instituteInfo?.mission}</p>
              <p className="text-sm text-gray-600 mt-3 text-justify leading-relaxed">
              {instituteInfo?.objective}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
