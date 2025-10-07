import { motion } from "framer-motion";

export default function TeachersStaffWelfareFund() {
  return (
    <div className="px-4 py-10 bg-gradient-to-br from-[#f0f7ff] to-[#ffffff] min-h-screen text-gray-800">
      {/* Header */}
      <div className="max-w-5xl mx-auto text-left mb-8">
        <h1 className="text-xl sm:text-2xl font-bold text-green-950 mb-1">
          শিক্ষক-কর্মচারী কল্যাণ তহবিল
        </h1>
        <p className="text-xs sm:text-sm text-gray-600">
          (Teachers & Staff Welfare Fund — Example Reference: Govt. College, Dhaka)
        </p>
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto bg-white/80 backdrop-blur border border-gray-200 rounded-xl shadow-sm p-5 sm:p-7 leading-relaxed space-y-5 text-left"
      >
        {/* Section 1: Introduction */}
        <section>
          <h2 className="text-base sm:text-lg font-semibold text-green-950 mb-1.5">
            🌿 ভূমিকা
          </h2>
          <p className="text-gray-700 text-xs sm:text-sm">
            শিক্ষক-কর্মচারী কল্যাণ তহবিল প্রতিষ্ঠানের একটি মানবিক উদ্যোগ, যার লক্ষ্য
            হলো শিক্ষকমণ্ডলী ও কর্মচারীদের আর্থিক সহায়তা, চিকিৎসা, অবসরকালীন সঞ্চয়
            ও জরুরি অবস্থায় সহযোগিতা প্রদান। <br />
            <br />
            এই তহবিল শিক্ষাপ্রতিষ্ঠানের নিজস্ব সম্পদ, অনুদান, এবং শিক্ষক-কর্মচারীদের
            মাসিক সদস্য ফি দ্বারা পরিচালিত হয়। এটি প্রতিষ্ঠান পরিবারের সদস্যদের মাঝে
            একতা, সহানুভূতি ও নিরাপত্তার একটি প্রতীক।
          </p>
        </section>

        {/* Section 2: Objectives */}
        <section>
          <h2 className="text-base sm:text-lg font-semibold text-green-950 mb-1.5">
            🎯 তহবিলের উদ্দেশ্য
          </h2>
          <ul className="list-disc list-inside text-gray-700 text-xs sm:text-sm space-y-1">
            <li>অসুস্থতা বা দুর্ঘটনাজনিত আর্থিক সহায়তা প্রদান।</li>
            <li>শিক্ষক-কর্মচারীর মৃত্যুর পর পরিবারকে আর্থিক অনুদান প্রদান।</li>
            <li>অবসরপ্রাপ্ত শিক্ষক ও কর্মচারীদের সম্মাননা ও প্রণোদনা।</li>
            <li>প্রয়োজনে সদস্যদের ঋণ বা অনুদান প্রদান।</li>
            <li>শিক্ষক-কর্মচারীদের কল্যাণে অন্যান্য সামাজিক উদ্যোগ।</li>
          </ul>
        </section>

        {/* Section 3: Membership */}
        <section>
          <h2 className="text-base sm:text-lg font-semibold text-green-950 mb-1.5">
            🧾 সদস্যপদ ও চাঁদা
          </h2>
          <p className="text-gray-700 text-xs sm:text-sm">
            প্রতিষ্ঠানের সকল স্থায়ী ও অস্থায়ী শিক্ষক এবং কর্মচারী এই তহবিলের সদস্য
            হতে পারেন। সদস্যরা মাসিক একটি নির্দিষ্ট চাঁদা প্রদান করবেন (যেমন ৫০-১০০
            টাকা), যা তহবিলের আয় হিসাবে সংরক্ষিত হবে।
          </p>
          <ul className="list-disc list-inside text-gray-700 text-xs sm:text-sm mt-2 space-y-1">
            <li>চাঁদার পরিমাণ: সদস্যদের সিদ্ধান্ত অনুযায়ী নির্ধারিত।</li>
            <li>প্রতিমাসে অফিসের মাধ্যমে কেটে নেওয়া হবে।</li>
            <li>নতুন সদস্যদের নাম তহবিল রেজিস্টারে অন্তর্ভুক্ত করা হবে।</li>
          </ul>
        </section>

        {/* Section 4: Fund Management */}
        <section>
          <h2 className="text-base sm:text-lg font-semibold text-green-950 mb-1.5">
            💼 তহবিল পরিচালনা কমিটি
          </h2>
          <p className="text-gray-700 text-xs sm:text-sm">
            তহবিলের পরিচালনা একটি নির্বাহী কমিটি দ্বারা করা হয়। সাধারণত কমিটি গঠিত হয়:
          </p>
          <ul className="list-disc list-inside text-gray-700 text-xs sm:text-sm mt-2 space-y-1">
            <li>সভাপতি — অধ্যক্ষ</li>
            <li>সাধারণ সম্পাদক — একজন শিক্ষক প্রতিনিধি</li>
            <li>কোষাধ্যক্ষ — হিসাব রক্ষক বা মনোনীত সদস্য</li>
            <li>সদস্য — শিক্ষক ও কর্মচারী প্রতিনিধি</li>
          </ul>
          <p className="text-gray-700 text-xs sm:text-sm mt-2">
            কমিটি বছরে একবার সভা করে তহবিলের আয়-ব্যয় নিরীক্ষণ করে এবং নতুন নীতিমালা
            অনুমোদন করে।
          </p>
        </section>

        {/* Section 5: Financial Info (Example) */}
        <section>
          <h2 className="text-base sm:text-lg font-semibold text-green-950 mb-1.5">
            📊 আর্থিক বিবরণ (উদাহরণ)
          </h2>
          <div className="bg-[#f8fafc] border border-gray-200 rounded-xl p-3 sm:p-4 text-xs sm:text-sm text-gray-700">
            <p>বর্তমান তহবিলের মূলধন: <strong>৳ ১,২০,০০০</strong></p>
            <p>বার্ষিক চাঁদা আয়: <strong>৳ ৬০,০০০</strong></p>
            <p>সহায়তা প্রদান (২০২৪ সালে): <strong>৳ ৩০,০০০</strong></p>
            <p>অবশিষ্ট তহবিল: <strong>৳ ৯০,০০০</strong></p>
          </div>
          <p className="text-gray-600 text-[11px] mt-2">
            *উপরের তথ্যটি উদাহরণস্বরূপ প্রদর্শিত হয়েছে। প্রকৃত তথ্য প্রশাসনিক দপ্তরে পাওয়া যাবে।
          </p>
        </section>

        {/* Section 6: Closing Note */}
        <section>
          <h2 className="text-base sm:text-lg font-semibold text-green-950 mb-1.5">
            🤝 উপসংহার
          </h2>
          <p className="text-gray-700 text-xs sm:text-sm">
            শিক্ষক-কর্মচারী কল্যাণ তহবিল আমাদের প্রাতিষ্ঠানিক ঐক্য, সহানুভূতি ও মানবিকতার
            প্রতীক। আমরা বিশ্বাস করি, এই তহবিলের মাধ্যমে একটি নিরাপদ ও সহযোগিতাপূর্ণ
            পরিবেশ গড়ে তোলা সম্ভব — যা প্রতিষ্ঠান ও সমাজ উভয়ের কল্যাণে ভূমিকা রাখবে।
          </p>
        </section>
      </motion.div>
    </div>
  );
}
