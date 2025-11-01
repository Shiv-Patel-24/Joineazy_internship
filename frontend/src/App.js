import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import AdminDashboard from "./components/Admin/AdminDashboard";
import CreateAssignment from "./components/Admin/CreateAssignment";
import ViewSubmissions from "./components/Admin/ViewSubmissions";
import StudentDashboard from "./components/Student/StudentDashboard";
import SubmitAssignment from "./components/Student/SubmitAssignment";
import GroupManagement from "./components/Student/GroupManagement"; 

function App() {
  return (
    <Router>
      <Routes>
        
      <Route path="/" element={<Login />} />
         <Route path="/register" element={<Register />} />
        
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/create-assignment" element={<CreateAssignment />} />
        {/* <Route path="/admin/view-submissions" element={<ViewSubmissions />} /> */}
        <Route
          path="/admin/submissions/:assignmentId"
          element={<ViewSubmissions />}
        />
        
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route
          path="/student/submit-assignment"
          element={<SubmitAssignment />}
        />
        <Route path="/student/groups" element={<GroupManagement />} />{" "}
        <Route path="/student/submit" element={<SubmitAssignment />} />
      </Routes>
    </Router>
  );
}

export default App;
