import React, { useState } from 'react';
import Header from './components/Header';
import Landing from './components/Landing';
import Questionnaire from './components/Questionnaire';
import Results from './components/Results';
import { getRecommendations } from './utils/recommendationEngine';

function App() {
  const [view, setView] = useState('landing'); // landing, questionnaire, results
  const [recommendations, setRecommendations] = useState(null);

  const startAdvisor = () => {
    setView('questionnaire');
  };

  const handleQuestionnaireComplete = (answers) => {
    const results = getRecommendations(answers);
    setRecommendations(results);
    setView('results');
  };

  const handleBackToLanding = () => {
    setView('landing');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Header />

      <main>
        {view === 'landing' && (
          <Landing onStart={startAdvisor} />
        )}

        {view === 'questionnaire' && (
          <Questionnaire
            onComplete={handleQuestionnaireComplete}
            onBack={handleBackToLanding}
          />
        )}

        {view === 'results' && (
          <Results
            recommendations={recommendations}
            onRestart={handleBackToLanding}
          />
        )}
      </main>
    </div>
  );
}

export default App;
