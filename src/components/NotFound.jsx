import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col justify-center items-center bg-gradient-to-br from-[#e9f3ee] to-[#f8fafc] text-center text-[#073b3a] px-4">
      {/* 404 Number */}
      <motion.h1
        initial={{ scale: 0.8, opacity: 0, y: -30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 12,
          duration: 0.6,
        }}
        className="text-5xl sm:text-6xl font-extrabold text-[#064420] mb-2 drop-shadow-sm"
      >
        404
      </motion.h1>

      {/* Message */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-sm sm:text-base text-[#0a3b2e] mb-6"
      >
        দুঃখিত! আপনি যে পৃষ্ঠায় যেতে চেয়েছিলেন তা খুঁজে পাওয়া যায়নি।
      </motion.p>

      {/* Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <Link
          to="/"
          className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#064420] text-white text-xs sm:text-sm font-medium hover:bg-[#086047] active:scale-95 transition-transform shadow-sm"
        >
          <FaArrowLeft className="text-[10px]" />
          হোম পৃষ্ঠায় ফিরে যান
        </Link>
      </motion.div>
    </div>
  );
}
