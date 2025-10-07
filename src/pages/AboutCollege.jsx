import { useEffect, useState, useMemo } from "react";
import AxiosInstance from "../components/AxiosInstance";
import AOS from "aos";
import "aos/dist/aos.css";
import Adm from "../pages/Administration";

AOS.init({ duration: 1200 });

const About = () => {
  const [schoolInfo, setSchoolInfo] = useState(null);
  const [principal, setPrincipal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingPrincipal, setLoadingPrincipal] = useState(true);

  const renderListOrText = (value) => {
    if (!value)
      return <p className="text-gray-700 text-sm">No information available.</p>;

    let parsed = value;
    if (typeof value === "string") {
      try {
        const maybeJson = JSON.parse(value);
        if (Array.isArray(maybeJson)) parsed = maybeJson;
      } catch {}
    }

    if (Array.isArray(parsed)) {
      return (
        <ul className="list-disc pl-6 space-y-1 text-gray-800 text-sm leading-relaxed">
          {parsed.map((item, idx) => (
            <li key={idx} className="text-justify">
              {String(item)}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p className="text-gray-800 text-sm text-justify">{String(parsed)}</p>
    );
  };

  useEffect(() => {
    (async () => {
      try {
        const res = await AxiosInstance.get("/institutions/");
        if (Array.isArray(res.data) && res.data.length > 0) {
          setSchoolInfo(res.data[0]);
        }
      } catch (error) {
        console.error("Failed to fetch school info:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await AxiosInstance.get("/principal-vice-principal/");
        const list = Array.isArray(res.data) ? res.data : [];
        const p = list.find(
          (x) => (x.designation || "").toLowerCase() === "principal"
        );
        setPrincipal(p || null);
      } catch (err) {
        console.error("Failed to fetch principal:", err);
      } finally {
        setLoadingPrincipal(false);
      }
    })();
  }, []);

  const missionValue = useMemo(() => {
    return (
      schoolInfo?.mission ??
      schoolInfo?.misson ??
      schoolInfo?.missions ??
      null
    );
  }, [schoolInfo]);

  const objectivesValue = useMemo(() => {
    return (
      schoolInfo?.objectives ??
      schoolInfo?.objective ??
      schoolInfo?.aims ??
      schoolInfo?.goals ??
      null
    );
  }, [schoolInfo]);

  if (loading) {
    return (
      <section className="py-12 bg-[#ffffff]">
        <div className="container mx-auto px-4 text-center text-gray-700 text-sm">
          Loading school information...
        </div>
      </section>
    );
  }

  if (!schoolInfo) {
    return (
      <section className="py-12 bg-[#ffffff]">
        <div className="container mx-auto px-4 text-center text-red-600">
          No school information available.
        </div>
      </section>
    );
  }

  return (
    <section
      id="about"
      className="py-12 bg-[#ffffff] text-black transition-colors duration-300"
    >
      <div className="container mx-auto px-4 max-w-6xl space-y-10">
        {/* Title */}
        <h2
          data-aos="fade-up"
          className="text-center text-2xl md:text-3xl font-bold text-emerald-700 mb-10"
        >
          {" "}
          <span className="text-emerald-700">{schoolInfo.name}</span>
        </h2>

        {/* Section 1: History */}
        <div
          className="rounded-lg border border-gray-200 bg-[#ffffff] shadow-md p-6 md:p-8 grid md:grid-cols-2 gap-6 items-center"
          data-aos="fade-up"
        >
          <div className="flex justify-center" data-aos="fade-right">
            {schoolInfo.institution_image ? (
              <img
                src={schoolInfo.institution_image}
                alt={schoolInfo.name}
                className="w-64 h-64 md:w-72 md:h-72 object-cover rounded-lg border border-gray-300 shadow-md"
              />
            ) : (
              <div className="w-64 h-64 md:w-72 md:h-72 bg-gray-100 flex items-center justify-center rounded-lg border border-gray-300 text-gray-500">
                No Image
              </div>
            )}
          </div>

          <div className="text-gray-800 text-sm leading-relaxed" data-aos="fade-left">
            <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">
              বিদ্যালয়ের ইতিহাস
            </h3>
            <p className="text-justify">
              {schoolInfo.history || "No history available."}
            </p>
          </div>
        </div>

        {/* Section 2: Mission & Objectives */}
        <div
          className="rounded-lg border border-gray-200 bg-[#ffffff] shadow-md p-6 md:p-8 grid md:grid-cols-2 gap-6"
          data-aos="fade-up"
        >
          <div data-aos="fade-right">
            <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">
              আমাদের মিশন
            </h3>
            {renderListOrText(missionValue)}
          </div>
          <div data-aos="fade-left">
            <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">
              আমাদের উদ্দেশ্য
            </h3>
            {renderListOrText(objectivesValue)}
          </div>
        </div>

        {/* Section 3: Principal Message */}
        <div
          className="rounded-lg border border-gray-200 bg-[#ffffff] shadow-md p-6 md:p-8"
          data-aos="fade-up"
        >
          <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-6">
            প্রধান শিক্ষকের বার্তা
          </h3>

          {loadingPrincipal ? (
            <div className="text-gray-700 text-sm">
              Loading principal info…
            </div>
          ) : principal ? (
            <div className="grid md:grid-cols-2 gap-8 items-start">
              {/* Image */}
              <div
                className="flex flex-col items-center md:items-start"
                data-aos="fade-right"
              >
                {principal.photo ? (
                  <img
                    src={principal.photo}
                    alt={principal.full_name || "Principal"}
                    className="w-52 h-52 md:w-64 md:h-64 object-cover rounded-lg border border-gray-300 shadow-md"
                  />
                ) : (
                  <div className="w-52 h-52 md:w-64 md:h-64 bg-gray-100 flex items-center justify-center rounded-lg border border-gray-300 text-gray-500">
                    No Photo
                  </div>
                )}
                <div className="mt-4 text-center md:text-left">
                  <p className="text-base font-semibold text-gray-900">
                    {principal.full_name || "—"}
                  </p>
                  <p className="text-sm text-gray-600">
                    {principal.designation
                      ? principal.designation.charAt(0).toUpperCase() +
                        principal.designation.slice(1)
                      : "Principal"}
                  </p>
                </div>
              </div>

              {/* Message */}
              <div
                className="text-gray-800 text-sm leading-relaxed text-justify"
                data-aos="fade-left"
              >
                {principal.message || "No message available."}
              </div>
            </div>
          ) : (
            <div className="text-gray-700 text-sm">Principal info not found.</div>
          )}
        </div>

        {/* Administration Section */}
        <div data-aos="fade-up">
          <Adm />
        </div>
      </div>
    </section>
  );
};

export default About;
