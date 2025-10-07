import { useEffect, useMemo, useState } from "react";
import AxiosInstance from "../../components/AxiosInstance";
import defaultImage from "../../images/person.PNG";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaChevronUp, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const COUNCIL_API = "teacher-council/";

export default function TeacherCouncil() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 12;

  useEffect(() => {
    const fetchCouncil = async () => {
      try {
        setLoading(true);
        const res = await AxiosInstance.get(COUNCIL_API);
        setMembers(res.data || []);
      } catch (e) {
        console.error(e);
        setError("শিক্ষক পরিষদের তথ্য লোড করতে সমস্যা হয়েছে।");
      } finally {
        setLoading(false);
      }
    };
    fetchCouncil();
  }, []);

  useEffect(() => {
    setPage(1);
  }, [search, role]);

  const roles = useMemo(() => {
    return Array.from(new Set((members || []).map((m) => m.role).filter(Boolean)));
  }, [members]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let rows = members || [];
    if (q) {
      rows = rows.filter((m) => {
        const name = (m.full_name || "").toLowerCase();
        const post = (m.role || "").toLowerCase();
        const desc = (m.description || "").toLowerCase();
        return name.includes(q) || post.includes(q) || desc.includes(q);
      });
    }
    if (role) {
      rows = rows.filter((m) => (m.role || "") === role);
    }
    return rows;
  }, [members, search, role]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="px-4 py-10 bg-gradient-to-br from-[#e7eef9] to-[#f8fafc] min-h-screen text-gray-800">
      {/* Header */}
      <div className="max-w-7xl mx-auto text-left mb-8">
        <h1 className="text-xl sm:text-2xl font-bold text-green-950 mb-2">
          শিক্ষক পরিষদের তথ্য ২০২৫
        </h1>
        <p className="text-sm text-gray-500">মোট {members.length} জন সদস্য</p>
      </div>

      {/* Toolbar */}
      <div className="max-w-5xl mx-auto bg-white/80 backdrop-blur border border-gray-200 rounded-2xl shadow-sm p-4 sm:p-5 mb-8">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="নাম / পদবি / দায়িত্ব দিয়ে খুঁজুন…"
            className="flex-1 min-w-[200px] max-w-xs h-9 rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#0a3b68]"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#0a3b68]"
          >
            <option value="">সকল দায়িত্ব</option>
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              setSearch("");
              setRole("");
            }}
            className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-sm hover:bg-gray-50"
          >
            রিসেট
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto">
        {error && <p className="text-center text-red-600 text-sm">{error}</p>}
        {loading ? (
          <p className="text-center text-gray-700 text-sm">লোড হচ্ছে...</p>
        ) : filtered.length === 0 ? (
          <div className="text-center text-gray-600 bg-white border border-gray-200 rounded-xl py-10 text-sm shadow-sm">
            কোনো তথ্য পাওয়া যায়নি
          </div>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {current.map((member, i) => (
                <CouncilCard key={member.id || i} member={member} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-8 gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                      page === n
                        ? "bg-[#0a3b68] text-white"
                        : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/* ------------------- Council Card Component ------------------- */
function CouncilCard({ member }) {
  const [open, setOpen] = useState(false);
  const { full_name, role, contact_phone, contact_email, photo, description } = member;

  return (
    <motion.div
      layout
      className="border-4 border-indigo-600 relative bg-white/80 backdrop-blur rounded-xl shadow-sm hover:shadow-md transition overflow-hidden"
    >
      {/* Header */}
      <div className="p-3 flex flex-col items-center text-center">
        <img
          src={photo || defaultImage}
          alt={full_name}
          className="w-20 h-20 rounded-full border-2 border-[#0A3B68]/70 object-cover mb-2 shadow-sm"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = defaultImage;
          }}
        />
        <h3 className="text-sm font-semibold text-green-950">{full_name || "—"}</h3>
        <p className="text-xs text-gray-600">{role || "—"}</p>

        {/* Contact Info */}
        <div className="mt-1 text-[11px] text-gray-700 space-y-0.5">
          <p className="flex justify-center items-center gap-1">
            <FaPhoneAlt className="text-green-950 text-[10px]" /> {contact_phone || "—"}
          </p>
          <p className="flex justify-center items-center gap-1">
            <FaEnvelope className="text-green-950 text-[10px]" /> {contact_email || "—"}
          </p>
        </div>

        {/* Expand Button */}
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
      </div>

      {/* Expandable Section */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-200 bg-white/90 text-left px-4 py-2 text-xs"
          >
            {description ? (
              <p className="text-gray-700 leading-5">{description}</p>
            ) : (
              <p className="text-gray-500">বিস্তারিত তথ্য প্রদান করা হয়নি।</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
