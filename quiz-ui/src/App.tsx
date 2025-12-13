import { useState } from 'react';
import QuizCard from './components/QuizCard';

function App() {
  const [isQuizComplete, setIsQuizComplete] = useState(false);

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: isQuizComplete ? '#FFFFFF' : 'linear-gradient(107.96deg, #BECFEE 0%, #71C6E2 50%, #D9F4FA 75%, #BECFEE 100%)' }}
    >
      <QuizCard onComplete={() => setIsQuizComplete(true)} />
    </div>
  );
}

export default App;
