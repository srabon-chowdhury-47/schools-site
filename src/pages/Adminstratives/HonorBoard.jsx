import { useEffect, useState } from "react";
import AxiosInstance from "../../components/AxiosInstance";
import defaultImage from "../../images/person.PNG";
import { motion } from "framer-motion";

const HONOR_API = "honor-board/";

export default function HonorBoard() {
  const [honors, setHonors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHonors = async () => {
      try {
        setLoading(true);
        const res = await AxiosInstance.get(HONOR_API);
        setHonors(res.data || []);
      } catch (err) {
        console.error(err);
        setError("সম্মাননা ফলকের তথ্য লোড করতে সমস্যা হয়েছে।");
      } finally {
        setLoading(false);
      }
    };
    fetchHonors();
  }, []);

  return (
    <div className="px-4 py-10 bg-gradient-to-br from-[#e7eef9] to-[#f8fafc] min-h-screen text-gray-800">
      {/* Header */}
      <div className="max-w-7xl mx-auto text-left mb-8">
        <h1 className="text-xl sm:text-2xl font-bold text-green-950 mb-2">
          সম্মাননা ফলক
        </h1>
        <p className="text-sm text-gray-500">
          মোট {honors.length} জন সম্মানিত ব্যক্তি
        </p>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto">
        {error && <p className="text-center text-red-600 text-sm">{error}</p>}

        {loading ? (
          <p className="text-center text-gray-700 text-sm">লোড হচ্ছে...</p>
        ) : honors.length === 0 ? (
          <div className="text-center text-gray-600 bg-white border border-gray-200 rounded-xl py-10 text-sm shadow-sm">
            কোনো তথ্য পাওয়া যায়নি
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {honors.map((person, i) => (
              <HonorCard key={person.id || i} person={person} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------- Honor Card ------------------- */
function HonorCard({ person }) {
  const { full_name, title, achievement, year, photo } = person;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="relative bg-white/90 backdrop-blur border-2 border-amber-600 rounded-xl shadow-sm hover:shadow-md transition overflow-hidden flex flex-col items-center text-center p-4"
    >
      <img
        src={photo || defaultImage}
        alt={full_name}
        className="w-20 h-20 rounded-full border-2 border-amber-700 object-cover mb-3 shadow-sm"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = defaultImage;
        }}
      />
      <h3 className="text-sm font-semibold text-green-950">{full_name || "—"}</h3>
      <p className="text-xs text-gray-600">{title || "—"}</p>
      <p className="text-xs mt-1 text-gray-700 leading-5">
        <span className="font-medium text-amber-700">অর্জন:</span>{" "}
        {achievement || "—"}
      </p>
      {year && (
        <p className="text-[11px] mt-1 text-gray-500">বর্ষ: {year}</p>
      )}
    </motion.div>
  );
}
