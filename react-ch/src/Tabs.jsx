import { useState } from 'react';

function Tabs() {

  const [activeTab, setActiveTab] = useState("overview");

  function renderContent() {
    if (activeTab === "overview") return <p>This is Overview content</p>;
    if (activeTab === "lessons") return <p>This is Lessons content</p>;
    if (activeTab === "reviews") return <p>This is Reviews content</p>;
  }

  return (
    <div>

      <h1>Tabs Component</h1>

      {/* Tabs Buttons */}
      <div>
        <button
          onClick={() => setActiveTab("overview")}
          style={{ fontWeight: activeTab === "overview" ? "bold" : "normal" }}
        >
          Overview
        </button>

        <button
          onClick={() => setActiveTab("lessons")}
          style={{ fontWeight: activeTab === "lessons" ? "bold" : "normal" }}
        >
          Lessons
        </button>

        <button
          onClick={() => setActiveTab("reviews")}
          style={{ fontWeight: activeTab === "reviews" ? "bold" : "normal" }}
        >
          Reviews
        </button>
      </div>

      {/* Content */}
      <div>
        {renderContent()}
      </div>

    </div>
  );
}

export default Tabs;