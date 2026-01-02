// Main App Component with Page Navigation
import HomePage from "../Pages/HomePage";
import GuideStepsPage from "../Pages/GuideStepsPage";
// import ResourcesPage from "../Pages/ResourcesPage";

import { useState } from "react";

export default function ZohoCRMGuide() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onStartGuide={() => setCurrentPage('guide')} />;
      case 'guide':
        return <GuideStepsPage onBackHome={() => setCurrentPage('home')} />;
      case 'resources':
        // return <ResourcesPage onBackHome={() => setCurrentPage('home')} />;
      default:
        return <HomePage onStartGuide={() => setCurrentPage('guide')} />;
    }
  };

  return (
    <div>
      {/* Page Content */}
      {renderPage()}
    </div>
  );
}