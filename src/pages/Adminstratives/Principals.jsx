import { useEffect, useMemo, useState } from "react";
import AxiosInstance from "../../components/AxiosInstance";
import defaultImage from "../../images/person.PNG";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaChevronUp, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const PRINCIPALS_API = "principals/";

const INTRO_LABELS = [
  "জন্ম তারিখ",
  "শিক্ষাগত যোগ্যতা",
  "১ম যোগদান",
  "প্রধান শিক্ষক হিসেবে যোগদান",
  "MPO ভুক্তির তারিখ",
  "অবসর গ্রহণের তারিখ",
  "পে কোড",
  "বর্তমান ঠিকানা",
];

function formatIntroToLines(raw = "") {
  if (!raw || typeof raw !== "string") return [];
  let text = raw.replace(/\s+/g, " ").trim();

  INTRO_LABELS.forEach((lbl) => {
    const re = new RegExp(`(?:\\s|^)?(${lbl})\\s*[:：]?\\s*`, "g");
    text = text.replace(re, (m, g1, offset) => {
      const atStart = offset === 0 || text[offset - 1] === "\n";
      return `${atStart ? "" : "\n"}${g1}: `;
    });
  });

  return text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function renderIntro(lines) {
  return lines.map((line, i) => {
    const label = INTRO_LABELS.find((l) => line.startsWith(l));
    if (label) {
      const value = line.slice(label.length).replace(/^:\s*/, "");
      return (
        <p key={i} className="text-gray-700 text-xs leading-4">
          <span className="font-semibold text-[#0a3b68]">{label}:</span> {value || "—"}
        </p>
      );
    }
    return (
      <p key={i} className="text-gray-700 text-xs leading-4">
        {line}
      </p>
    );
  });
}

export default function Principals() {
  const [principals, setPrincipals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 9;

  useEffect(() => {
    const fetchPrincipals = async () => {
      try {
        setLoading(true);
        const res = await AxiosInstance.get(PRINCIPALS_API);
        setPrincipals(res.data || []);
      } catch (e) {
        console.error(e);
        setError("প্রধান শিক্ষকদের তথ্য লোড করতে সমস্যা হয়েছে।");
      } finally {
        setLoading(false);
      }
    };
    fetchPrincipals();
  }, []);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let rows = principals || [];
    if (q) {
      rows = rows.filter((p) => {
        const name = (p.full_name || "").toLowerCase();
        const subj = (p.subject || "").toLowerCase();
        const prof = (p.profile || "").toLowerCase();
        return name.includes(q) || subj.includes(q) || prof.includes(q);
      });
    }
    return rows;
  }, [principals, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="px-4 py-10 bg-gradient-to-br from-[#e7eef9] to-[#f8fafc] min-h-screen text-gray-800">
      {/* Header */}
      <div className="max-w-7xl mx-auto text-left mb-8">
        <h1 className="text-xl sm:text-2xl font-bold text-green-950 mb-2">
          প্রধান শিক্ষকবৃন্দ
        </h1>
        <p className="text-sm text-gray-500">মোট {principals.length} জন প্রধান শিক্ষক</p>
      </div>

      {/* Toolbar */}
      <div className="max-w-5xl mx-auto bg-white/80 backdrop-blur border border-gray-200 rounded-2xl shadow-sm p-4 sm:p-5 mb-8">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="নাম / বিষয় দিয়ে খুঁজুন…"
            className="flex-1 min-w-[200px] max-w-xs h-9 rounded-lg border border-gray-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-[#0a3b68]"
          />
          <button
            onClick={() => setSearch("")}
            className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-sm hover:bg-gray-50"
          >
            রিসেট
          </button>
        </div>
      </div>

      {/* Error / Loading / Grid */}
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
            {/* Principal Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {current.map((person, i) => (
                <PrincipalCard key={person.id || i} person={person} />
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

/* ------------------- Principal Card ------------------- */
function PrincipalCard({ person }) {
  const [open, setOpen] = useState(false);
  const {
    full_name,
    designation,
    contact_phone,
    contact_email,
    photo,
    subject,
    teacher_intro,
  } = person;

  const introLines = useMemo(() => formatIntroToLines(teacher_intro), [teacher_intro]);

  return (
    <motion.div
      layout
      className="border-4 border-[#0a3b68]/60 relative bg-white/80 backdrop-blur rounded-xl shadow-sm hover:shadow-md transition overflow-hidden"
    >
      <div className="p-3 flex flex-col items-center text-center">
        <img
          src={photo || defaultImage}
          alt={full_name}
          className="w-24 h-24 rounded-full border-2 border-[#0A3B68]/70 object-cover mb-2 shadow-sm"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = defaultImage;
          }}
        />
        <h3 className="text-sm font-semibold text-[#0A3B68]">{full_name || "—"}</h3>
        <p className="text-xs text-gray-600">{designation || "প্রধান শিক্ষক"}</p>
        {subject && (
          <p className="text-xs text-gray-700 mt-0.5">
            <span className="font-semibold">বিষয়:</span> {subject}
          </p>
        )}

        {/* Contact Info */}
        <div className="mt-1 text-[11px] text-gray-700 space-y-0.5">
          <p className="flex justify-center items-center gap-1">
            <FaPhoneAlt className="text-[#0A3B68] text-[10px]" /> {contact_phone || "—"}
          </p>
          <p className="flex justify-center items-center gap-1">
            <FaEnvelope className="text-[#0A3B68] text-[10px]" /> {contact_email || "—"}
          </p>
        </div>

        {/* Expand Button */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="mt-2 flex items-center gap-1 text-[11px] text-[#0A3B68] hover:underline"
        >
          {open ? (
            <>
              পরিচিতি বন্ধ করুন <FaChevronUp className="text-[10px]" />
            </>
          ) : (
            <>
              পরিচিতি দেখুন <FaChevronDown className="text-[10px]" />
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
            className="border-t border-gray-200 bg-white/90 text-left px-4 py-2 text-xs space-y-0.5"
          >
            {introLines.length > 0 ? (
              renderIntro(introLines)
            ) : (
              <p className="text-gray-500">তথ্য প্রদান করা হয়নি।</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
