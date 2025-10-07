import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";

import Root from "./components/Root.jsx";
import NotFound from "./components/NotFound.jsx"; // ✅ 404 page
import ErrorPage from "./components/ErrorPage.jsx";

import Contact from "./pages/Contacts.jsx";
import Home from "./pages/Home/Home.jsx";
import Academic from "./pages/Academic.jsx";
import Notice from "./pages/Notice/Notice.jsx";
import Gallery from "./pages/Gallery.jsx";
import Admission from "./pages/Admission.jsx";
import AboutCollege from "./pages/AboutCollege.jsx";
import Routine from "./pages/Academic/Routine.jsx";
import Acknowledgment from "./pages/Acknowledgment/Acknowledgment.jsx";
import Result from "./pages/Academic/Result.jsx";
import TeachersList from "./pages/Adminstratives/TeachersList.jsx";
import StaffList from "./pages/Adminstratives/StaffList.jsx";
import ExTeachers from "./pages/Adminstratives/Ex-Teachers.jsx";
import Principals from "./pages/Adminstratives/Principals.jsx";
import TeachersStaffWelfareFund from "./pages/Adminstratives/TeachersStaffWelfareFund.jsx";
import TeachersCouncilInfo from "./pages/Adminstratives/TeachersCouncil.jsx";
import HonorBoard from "./pages/Adminstratives/HonorBoard.jsx";
import FoundersAndDonors from "./pages/Adminstratives/FoundersAndDonors.jsx";

import { UserProvider } from "./Provider/UseProvider.jsx";
import Authentication from "./pages/Authentication/Authentication.jsx";
import ProtectedRoute from "./Provider/ProtectedRoute.jsx";

import Dashboard from "./Layout/Dashboard.jsx";
import AddNotice from "./pages/DashboardPages/Notice/Notice.jsx";
import GalleryUpload from "./pages/DashboardPages/Master/GalleryUpload.jsx";
import AddClass from "./pages/DashboardPages/Master/AddClass.jsx";
import CollegeInfo from "./pages/DashboardPages/Master/CollegeInfo.jsx";
import PrincipalForms from "./pages/DashboardPages/Master/PrincipalForms.jsx";
import AddSubject from "./pages/DashboardPages/Master/AddSubject.jsx";
import StaffInfo from "./pages/DashboardPages/Default/StaffInfo.jsx";
import TeacherInfo from "./pages/DashboardPages/Default/TeacherInfo.jsx";
import StudentInfo from "./pages/DashboardPages/Default/StudentInfo.jsx";
import ClassRoutine from "./pages/DashboardPages/academics/ClassRoutine.jsx";
import CommitteeMember from "./pages/DashboardPages/Master/CommitteeMember.jsx";
import ContactList from "./pages/DashboardPages/Master/ContactList.jsx";
import AdminAcknowledgment from "./pages/DashboardPages/Master/AdminAcknowledgment.jsx";
import ResultManager from "./pages/DashboardPages/academics/ResultManager.jsx";

// ✅ Define the router
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "contact", element: <Contact /> },
      { path: "login", element: <Authentication /> },
      { path: "notice", element: <Notice /> },
      { path: "academic", element: <Academic /> },

      { path: "/শিক্ষক-শিক্ষিকাদের-তালিকা", element: <TeachersList /> },
      { path: "/কমর্চারীদের-তালিকা", element: <StaffList /> },
      { path: "/প্রাক্তন-শিক্ষক-শিক্ষিকার-তালিকা", element: <ExTeachers /> },
      { path: "/অধ্যক্ষের-তালিকা", element: <Principals /> },
      { path: "/শিক্ষক-কর্মচারী-কল্যাণ-তহবিল", element: <TeachersStaffWelfareFund /> },
      { path: "/শিক্ষক-পরিষদের-তথ্য", element: <TeachersCouncilInfo /> },
      { path: "/অর্নার-বোর্ড", element: <HonorBoard /> },
      { path: "/প্রতিষ্ঠাতা-এবং-দানকারীর-তথ্য", element: <FoundersAndDonors /> },
      
      { path: "gallery", element: <Gallery /> },
      { path: "admission", element: <Admission /> },
      { path: "/প্রতিষ্ঠান-সম্পর্কে", element: <AboutCollege /> },
      { path: "routine", element: <Routine /> },
      { path: "result", element: <Result /> },
      { path: "acknowledgment", element: <Acknowledgment /> },

      // 🚨 Add this catch-all route inside Root layout
      { path: "*", element: <NotFound /> },
    ],
  },

  // Dashboard routes (still protected)
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
    children: [
      { path: "college-info", element: <CollegeInfo /> },
      { path: "notices", element: <AddNotice /> },
      { path: "contact-info", element: <ContactList /> },
      { path: "gallery-upload", element: <GalleryUpload /> },
      { path: "principal-info", element: <PrincipalForms /> },
      { path: "student-info-form", element: <StudentInfo /> },
      { path: "teacher-info-form", element: <TeacherInfo /> },
      { path: "staff-info-form", element: <StaffInfo /> },
      { path: "class-routine", element: <ClassRoutine /> },
      { path: "add-class", element: <AddClass /> },
      { path: "add-subject", element: <AddSubject /> },
      { path: "committee-member", element: <CommitteeMember /> },
      { path: "add-acknowledgement", element: <AdminAcknowledgment /> },
      { path: "add-result", element: <ResultManager /> },
    ],
  },
]);

// ✅ Render to root
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserProvider>
      <RouterProvider router={router} />
    </UserProvider>
  </StrictMode>
);
