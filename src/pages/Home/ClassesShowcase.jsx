import React, { useEffect, useMemo, useState } from "react";
import AxiosInstance from "../../components/AxiosInstance";

/**
 * Public-facing list of classes with student counts.
 * Props:
 *  - title?: string                      // Optional section title
 *  - limit?: number                      // Optional: show only first N classes
 *  - showSearch?: boolean                // Optional: enable a simple search box (default: false)
 */
export default function ClassesShowcase({ title = "আমাদের শ্রেণিসমূহ", limit, showSearch = false }) {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const res = await AxiosInstance.get("classes/");
        if (!mounted) return;
        setClasses(Array.isArray(res.data) ? res.data : []);
      } catch (e) {
        console.error(e);
        if (!mounted) return;
        setErr("তথ্য লোড করতে সমস্যা হচ্ছে। পরে আবার চেষ্টা করুন।");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const filtered = useMemo(() => {
    const list = search
      ? classes.filter((c) =>
          c.name?.toLowerCase().includes(search.trim().toLowerCase())
        )
      : classes;
    return typeof limit === "number" ? list.slice(0, limit) : list;
  }, [classes, search, limit]);

  const { totalClasses, totalStudents } = useMemo(() => {
    const total = classes.reduce(
      (sum, c) => sum + (Number(c.number_of_students) || 0),
      0
    );
    return { totalClasses: classes.length, totalStudents: total };
  }, [classes]);

  return (
    <section className="w-full bg-white text-black">
      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Title */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
            <p className="text-sm text-gray-600">
              মোট শ্রেণি: <span className="font-semibold">{totalClasses}</span> ·
              মোট শিক্ষার্থী: <span className="font-semibold">{totalStudents}</span>
            </p>
          </div>

          {showSearch && (
            <div className="w-full sm:w-72">
              <input
                type="text"
                placeholder="শ্রেণি খুঁজুন..."
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          )}
        </div>

        {/* Loading / Error / Empty */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="p-4 border rounded-lg animate-pulse">
                <div className="h-5 w-2/3 bg-gray-200 rounded mb-2" />
                <div className="h-4 w-1/3 bg-gray-200 rounded" />
              </div>
            ))}
          </div>
        )}

        {!loading && err && (
          <div className="p-4 border rounded-lg bg-red-50 text-red-700">
            {err}
          </div>
        )}

        {!loading && !err && filtered.length === 0 && (
          <div className="p-4 border rounded-lg bg-gray-50 text-gray-700">
            কোন শ্রেণির তথ্য পাওয়া যায়নি।
          </div>
        )}

        {/* Grid */}
        {!loading && !err && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="p-5 border rounded-xl hover:shadow-md transition"
              >
                <h3 className="text-lg font-semibold text-gray-800">
                    Class : { item?.name || "Untitled Class"}
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  শিক্ষার্থীর সংখ্যা:{" "}
                  <span className="font-medium">
                    {Number(item?.number_of_students) || 0}
                  </span>
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
