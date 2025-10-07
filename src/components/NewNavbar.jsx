import { useState, useEffect } from "react";
import { FaUserAlt, FaHome } from "react-icons/fa";
import { IoIosLogOut } from "react-icons/io";
import { MdDashboard } from "react-icons/md";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import { useUser } from "../Provider/UseProvider";
import AxiosInstance from "./AxiosInstance";

export default function Navbar() {
  const [instituteInfo, setInstituteInfo] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { user } = useUser();

  const fixUrl = (url) => {
    if (!url) return "";
    if (url.startsWith("http")) return url;
    const base = AxiosInstance?.defaults?.baseURL?.replace(/\/+$/, "");
    return `${base}/${url?.replace(/^\/+/, "")}`;
  };

  useEffect(() => {
    const fetchInstitution = async () => {
      try {
        const res = await AxiosInstance.get("institutions/");
        setInstituteInfo(res?.data?.[0] || null);
      } catch (err) {
        console.error("Failed to fetch institution info:", err);
      }
    };
    fetchInstitution();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest("li")) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // 🌿 Dropdown Menu Data
  const menus = [
    {
      title: <FaHome size={16} />,
      path: "/",
      items: [],
    },
    {
      title: "প্রতিষ্ঠান সম্পর্কিত",
      items: [
        "প্রতিষ্ঠান সম্পর্কে",
        "প্রতিষ্ঠানের পাঠদানের অনুমতি ও স্বীকৃতি",
        "এমপিও ও জাতীয়করণের তথ্য",
        "ভূমির তথ্য",
        "বিল্ডিং এবং রুম সংখ্যা",
        "ক্যাম্পাস ম্যাপ",
        "প্রাতিষ্ঠানিক যোগ্যতা",
        "এনুয়াল রিপোর্ট",
      ],
    },
    {
      title: "প্রশাসনিক তথ্য",
      items: [
        "অধ্যক্ষের তালিকা",
        "শিক্ষক-শিক্ষিকাদের তালিকা",
        "কমর্চারীদের তালিকা",
        "প্রাক্তন শিক্ষক-শিক্ষিকার তালিকা",
        "শিক্ষক-কর্মচারী কল্যাণ তহবিল",
        "শিক্ষক পরিষদের তথ্য",
        "শূন্য পদ",
        "অর্নার বোর্ড",
        "প্রতিষ্ঠাতা এবং দানকারীর তথ্য",
      ],
    },
    {
      title: "একাডেমিক তথ্য",
      items: [
        "ছাত্র-ছাত্রীদের তালিকা",
        "উপবৃত্তি প্রাপ্ত ছাত্র-ছাত্রীদের তালিকা",
        "ছাত্র-ছাত্রীর উপস্থিতি",
        "কলেজ নোটিশ",
        "বোর্ড নোটিশ",
        "বিশ্ববিদ্যালয় নোটিশ",
        "ক্লাস-রুটিন",
        "এক্সাম",
        "কেন্দ্রীয় রুটিন",
        "পরীক্ষার আসন পরিকল্পনা",
        "আভ্যন্তরীণ পরীক্ষার ফলাফলসমূহ",
        "পাবলিক পরীক্ষার ফলাফল",
        "বিগত ৩ বছরের পাবলিক পরীক্ষার ফলাফলসমূহ",
        "ভর্তির ফলাফল",
        "আসন সংখ্যা",
        "পঠিত বিষয়সমূহ",
        "সুবিধাসমূহ",
        "শিক্ষা পঞ্জিকা",
        "বাৎসরিক ছুটির তালিকা",
        "বাৎসরিক পরিকল্পনা",
        "পঞ্চ বর্ষ পরিকল্পনা",
        "সিলেবাস",
        "বিধি বিধানসমূহ",
        "প্রয়োজনীয় পদক্ষেপসমূহ",
      ],
    },
    {
      title: "তথ্যাবলী",
      items: [
        "পরিচ্ছন্নতা, শরীরচর্চা",
        "স্যানিটেশন সংক্রান্ত তথ্য",
        "ক্রীড়া ও সাংস্কৃতিক অনুষ্ঠান",
        "অন্যান্য প্রোগ্রাম",
        "কেন্দ্রের তথ্যাবলী",
        "বিভাগসমূহ",
        "উপবৃত্তি",
        "আয়-ব্যয়ের হিসাব",
        "হোস্টেলের তথ্য",
        "রোভার স্কাউটস",
        "বিএনসিসির তথ্য",
        "রেড ক্রিসেন্ট",
        "টেন্ডার",
      ],
    },
    {
      title: "ডাউনলোড",
      items: [
        "ম্যানুয়েল",
        "ই-বুক",
        "টিউটরিয়াল",
        "লেকচার শীট",
        "পাঠ পরিকল্পনা",
        "সাজেশন্স",
        "ফর্ম",
        "বুক লিস্ট",
        "উপবৃত্তিপ্রাপ্ত ছাত্র-ছাত্রীদের তালিকা",
      ],
    },
    {
      title: "ডিজিটাল ক্যাম্পাস",
      items: ["মাল্টিমিডিয়া শ্রেণীকক্ষ", "বিজ্ঞানাগার", "লাইব্রেরীর তথ্য"],
    },
    {
      title: "গ্যালারী",
      items: [
        "ক্রীড়া ও সাংস্কৃতিকর প্রতিযোগিতা ছবি",
        "সফলতার ছবি",
        "অন্যান্য অনুষ্ঠানের ছবি",
        "শিক্ষা সফরের ছবি",
        "জাতীয় দিবসসমূহের ছবি",
        "ভিডিও গ্যালারী",
      ],
    },
    { title: "যোগাযোগ", path: "/contact", items: [] },
  ];

  const bgImage = fixUrl(instituteInfo?.institution_image);

  return (
    <header>
      {/* Top Info Bar */}
      <div className="bg-emerald-900 text-white text-sm px-4 py-1 flex justify-between items-center">
        <div className="flex flex-wrap gap-4">
          <span>{instituteInfo?.eiin || " "}</span>
          <span>{instituteInfo?.code || " "}</span>
          <span>Phone: {instituteInfo?.contact_phone}</span>
          <span>Email: {instituteInfo?.contact_email}</span>
        </div>
        <div>
          {!user ? (
            <Link
              to="/login"
              className="font-semibold hover:underline flex items-center gap-1"
            >
              <FaUserAlt size={12} /> Login
            </Link>
          ) : user.role === "Admin" ? (
            <Link
              to="/dashboard"
              className="font-semibold hover:underline flex items-center gap-1"
            >
              <MdDashboard />
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="font-semibold hover:underline flex items-center gap-1"
            >
              <IoIosLogOut /> Logout
            </button>
          )}
        </div>
      </div>

      {/* Banner Section */}
      <div className="relative w-full h-[220px] md:h-[220px] overflow-hidden">
        {bgImage && (
          <img
            src={bgImage}
            alt={instituteInfo?.name}
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
        )}
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="relative z-20 flex items-center h-full text-white px-6">
          <div className="flex items-center space-x-4">
            <img
              src={fixUrl(instituteInfo?.logo)}
              alt="Logo"
              className="w-14 h-14 md:w-16 md:h-16 bg-white rounded shadow"
            />
            <div className="text-left">
              <h1 className="text-base md:text-2xl font-bold">
                {instituteInfo?.name || "Institution Name"}
              </h1>
              <p className="text-xs md:text-sm mt-1">{instituteInfo?.address}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="bg-emerald-700 text-white shadow-md">
        <ul className="max-w-7xl mx-auto flex flex-wrap justify-center relative">
          {menus.map((menu, index) => (
            <li
              key={index}
              className="relative group border-x border-emerald-600 shadow-sm hover:shadow-md transition-all duration-200 mx-[1px] rounded-sm"
            >
              {menu.items.length === 0 && menu.path ? (
                <NavLink
                  to={menu.path}
                  className={({ isActive }) =>
                    [
                      "px-2 py-2 md:px-3 md:py-2 inline-flex items-center justify-center gap-1 font-semibold transition text-sm md:text-base w-full",
                      isActive ? "bg-[#84164D]" : "hover:bg-[#941957]",
                    ].join(" ")
                  }
                >
                  {menu.title}
                </NavLink>
              ) : (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // prevent outside handler from firing
                      setActiveDropdown((prev) =>
                        prev === index ? null : index
                      );
                    }}
                    className="px-2 py-2 md:px-3 md:py-2 inline-flex items-center gap-1 font-semibold hover:bg-[#941957] transition text-sm md:text-base w-full"
                  >
                    {menu.title}
                    {menu.items.length > 0 &&
                      (activeDropdown === index ? (
                        <FaChevronUp size={10} />
                      ) : (
                        <FaChevronDown size={10} />
                      ))}
                  </button>

                  {menu.items.length > 0 && activeDropdown === index && (
                    <ul className="absolute left-0 mt-1 bg-white text-black shadow-xl rounded-md w-48 z-50 border border-gray-200 text-left">

                      {menu.items.map((item, i) => (
                        <li key={i}>
                          <Link
                            to={`/${item.replace(/\s+/g, "-")}`}
                            onClick={() => setActiveDropdown(null)}
                            className="block px-3 py-1.5 hover:bg-emerald-100 transition text-sm"
                          >
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
