import { useEffect, useState } from "react";
import AxiosInstance from "../../components/AxiosInstance";
import defaultImage from "../../images/person.PNG";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaChevronUp, FaGift } from "react-icons/fa";

const FOUNDERS_API = "founders-and-donors/";

export default function FoundersAndDonors() {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await AxiosInstance.get(FOUNDERS_API);
        setPeople(res.data || []);
      } catch (err) {
        console.error(err);
        setError("প্রতিষ্ঠাতা ও দানকারীর তথ্য লোড করতে সমস্যা হয়েছে।");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="px-4 py-10 bg-gradient-to-br from-[#e7eef9] to-[#f8fafc] min-h-screen text-gray-800">
      {/* Header */}
      <div className="max-w-7xl mx-auto text-left mb-8">
        <h1 className="text-xl sm:text-2xl font-bold text-green-950 mb-2">
          প্রতিষ্ঠাতা এবং দানকারীর তথ্য
        </h1>
        <p className="text-sm text-gray-500">
          মোট {people.length} জন সম্মানিত প্রতিষ্ঠাতা ও দানকারী
        </p>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto">
        {error && <p className="text-center text-red-600 text-sm">{error}</p>}

        {loading ? (
          <p className="text-center text-gray-700 text-sm">লোড হচ্ছে...</p>
        ) : people.length === 0 ? (
          <div className="text-center text-gray-600 bg-white border border-gray-200 rounded-xl py-10 text-sm shadow-sm">
            কোনো তথ্য পাওয়া যায়নি
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {people.map((person, i) => (
              <FounderCard key={person.id || i} person={person} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------- Founder/Donor Card ------------------- */
function FounderCard({ person }) {
  const [open, setOpen] = useState(false);
  const { full_name, role, contribution, biography, photo, year } = person;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative bg-white/90 backdrop-blur border-2 border-emerald-600 rounded-xl shadow-sm hover:shadow-md transition overflow-hidden flex flex-col items-center text-center p-4"
    >
      <img
        src={photo || defaultImage}
        alt={full_name}
        className="w-20 h-20 rounded-full border-2 border-green-800 object-cover mb-3 shadow-sm"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = defaultImage;
        }}
      />

      <h3 className="text-sm font-semibold text-green-950">
        {full_name || "—"}
      </h3>
      <p className="text-xs text-gray-600">{role || "—"}</p>

      {contribution && (
        <p className="text-xs mt-1 text-gray-700">
          <FaGift className="inline text-amber-600 text-[10px] mr-1" />
          <span className="font-medium text-amber-700">অবদান:</span> {contribution}
        </p>
      )}
      {year && (
        <p className="text-[11px] mt-1 text-gray-500">বর্ষ: {year}</p>
      )}

      {/* Expand Button */}
      {biography && (
        <button
          onClick={() => setOpen((o) => !o)}
          className="mt-2 flex items-center gap-1 text-[11px] text-green-950 hover:underline"
        >
          {open ? (
            <>
              বিস্তারিত বন্ধ করুন <FaChevronUp className="text-[10px]" />
            </>
          ) : (
            <>
              বিস্তারিত দেখুন <FaChevronDown className="text-[10px]" />
            </>
          )}
        </button>
      )}

      {/* Expandable Biography */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-200 bg-white/90 text-left px-4 py-2 text-xs mt-2 rounded-b-xl"
          >
            <p className="text-gray-700 leading-5">{biography}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
