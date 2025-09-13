import { useState } from "react";
import "./tailwind.css";

// Composants de mise en page
import Layout from "./components/layout/Layout";

// Pages principales
import UploadPage from "./components/upload/UploadPage";
import StudentsPage from "./components/students/StudentsPage";
import TeachersPage from "./components/teachers/TeachersPage";

function App() {
  const [activeTab, setActiveTab] = useState("upload");

  // Rendu de la page active
  const renderActivePage = () => {
    switch (activeTab) {
      case "upload":
        return <UploadPage />;
      case "students":
        return <StudentsPage />;
      case "teachers":
        return <TeachersPage />;
      default:
        return <UploadPage />;
    }
  };

  return (
    <>
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        {renderActivePage()}
      </Layout>
    </>
  );
}

export default App;
