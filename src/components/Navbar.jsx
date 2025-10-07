import { useState, useEffect } from "react";
import { FaUserAlt } from "react-icons/fa";
import { IoIosLogOut } from "react-icons/io";
import { MdDashboard } from "react-icons/md";
import { FaHome } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import { useUser } from "../Provider/UseProvider";
import AxiosInstance from "./AxiosInstance";

export default function Navbar() {
  const [instituteInfo, setInstituteInfo] = useState(null);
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

  // ✅ keep your original nav items
  const navItems = [
    { path: "/", label: "হোম", icon: <FaHome /> },
    { path: "/about", label: "আমাদের সম্পর্কে" },
    { path: "/acknowledgment", label: "স্বীকৃতি পত্র" },
    { path: "/routine", label: "রুটিন" },
    { path: "/result", label: "ফলাফল" },
    { path: "/facnstaff", label: "শিক্ষক ও কর্মচারী", long: true },
    { path: "/gallery", label: "গ্যালারি" },
    { path: "/notice", label: "নোটিশ" },
    { path: "/contact", label: "যোগাযোগ" },
  ];

  const bgImage = fixUrl(instituteInfo?.institution_image);

  return (
    <header className="">
      {/* Top Info Bar */}
      <div className="bg-emerald-900 text-white text-sm px-4 py-1 flex justify-between items-center">
        <div className="flex flex-wrap gap-4">
          <span> {instituteInfo?.eiin || " "}</span>
          <span>  {instituteInfo?.code || " "}</span>
          <span>Phone : {instituteInfo?.contact_phone}</span>
          <span>Email:  {instituteInfo?.contact_email}</span>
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
      {/* Logo */}
      <img
        src={fixUrl(instituteInfo?.logo)}
        alt="Logo"
        className="w-14 h-14 md:w-16 md:h-16 bg-white rounded shadow"
      />

      {/* Info */}
      <div className="text-left">
        <h1 className="text-base md:text-2xl font-bold">
          {instituteInfo?.name || "Institution Name"}
        </h1>
        <p className="text-xs md:text-sm mt-1">{instituteInfo?.address}</p>
        
      </div>
    </div>
  </div>
</div>



      {/* Navigation Menu (keep original navItems) */}
      <nav className="bg-emerald-700 text-white">
  <ul className="max-w-7xl mx-auto flex flex-wrap justify-center">
    {navItems.map(({ path, label, long, icon }) => (
      <li key={path}>
        <NavLink
          to={path}
          className={({ isActive }) =>
            [
              "px-4 py-3 inline-flex items-center gap-2 font-semibold transition",
              isActive ? "bg-[#84164D]" : "hover:bg-[#941957]",
              long ? "min-w-[10rem] justify-center" : "",
            ].join(" ")
          }
        >
          {icon && <span className="w-5 h-5">{icon}</span>}
          <span>{label}</span>
        </NavLink>
      </li>
    ))}
  </ul>
</nav>

    </header>
  );
}
