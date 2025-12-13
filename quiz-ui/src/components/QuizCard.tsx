// src/components/QuizCard.tsx
import React, { useState } from 'react';
import bestOfLuckMessage from '../assets/Group.svg';
import pawImage from '../assets/zcXoe8rni 1.svg';

// --- Data Structures ---
interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

// Data matching the quiz structure and content
const QUIZ_DATA: Question[] = [
  {
    id: 1,
    question: "1. What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
    correctAnswer: "Meow-Meow",
  },
  {
    id: 2,
    question: "2. What would you probably find in your fridge?",
    options: ["Shoes", "Ice Cream", "Books"],
    correctAnswer: "Ice Cream",
  },
  {
    id: 3,
    question: "3. What color are bananas?",
    options: ["Blue", "Yellow", "Red"],
    correctAnswer: "Yellow",
  },
  {
    id: 4,
    question: "4. How many stars are in the sky?",
    options: ["Two", "Infinite", "One Hundred"],
    correctAnswer: "Infinite",
  },
];

// --- Sub-Components ---

const ProgressBar: React.FC<{ currentStep: number; totalSteps: number }> = ({ currentStep, totalSteps }) => {
  const segments = Array.from({ length: totalSteps }, (_, index) => {
    const isActive = index < currentStep;
    return (
      <div
        key={index}
        className={`h-1 mx-0.5 rounded-full transition-all duration-300 ${
          isActive ? 'bg-sky-500 flex-grow' : 'bg-gray-300 flex-none'
        }`}
        style={{ width: `${100 / totalSteps}%` }} 
      ></div>
    );
  });

  return <div className="flex w-full max-w-xs mx-auto mb-6">{segments}</div>; // Adjusted max-w for better centering
};

interface OptionButtonProps {
  option: string;
  isSelected: boolean;
  onSelect: (option: string) => void;
  isAnswered: boolean;
  isCorrect: boolean;
}

const OptionButton: React.FC<OptionButtonProps> = ({ option, isSelected, onSelect, isAnswered, isCorrect }) => {
  let borderColor = "#D1D5DB";
  let backgroundColor = "#FFFFFF";

  if (isSelected) {
    // Selected option highlight - green border
    borderColor = "#10B981";
  }

  if (isAnswered) {
    // Locked state after submission
    if (isCorrect) {
      // Correct answer feedback
      borderColor = "#10B981";
      backgroundColor = "rgba(16, 185, 129, 0.1)";
    } else if (isSelected) {
      // Incorrect selection feedback
      borderColor = "#EF4444";
      backgroundColor = "rgba(239, 68, 68, 0.1)";
    }
  }

  return (
    <div 
      style={{
        width: '896px',
        height: '78px',
        borderRadius: '10px',
        border: `1px solid ${borderColor}`,
        gap: '10px',
        paddingTop: '24px',
        paddingRight: '277px',
        paddingBottom: '24px',
        paddingLeft: '277px',
        background: backgroundColor,
        cursor: isAnswered ? 'default' : 'pointer',
        transition: 'all 0.2s',
        margin: '8px auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: isAnswered ? 'none' : 'auto',
      }}
      onClick={() => !isAnswered && onSelect(option)}
    >
      <p className="text-lg font-semibold text-gray-800 text-center">
        {option}
      </p>
    </div>
  );
};


// --- Main Component ---
interface QuizCardProps {
  onComplete: () => void;
}

const QuizCard: React.FC<QuizCardProps> = ({ onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);
  const [isQuizComplete, setIsQuizComplete] = useState<boolean>(false);
  
  const currentQuestion = QUIZ_DATA[currentQuestionIndex];
  const totalQuestions = QUIZ_DATA.length;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;
  // Answering is a two-step process: select option, then click next.
  const isOptionSelected = selectedOption !== null;

  const handleNext = () => {
    if (!isOptionSelected) return;

    // Check answer and update score when moving to the next question
    if (selectedOption === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }

    if (isLastQuestion) {
      setIsQuizComplete(true);
      onComplete();
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
    }
  };

  const calculateScorePercentage = (): number => {
    return Math.round((score / totalQuestions) * 100);
  };

  const handleStartAgain = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsQuizComplete(false);
  };

  // --- Score Screen UI (matches Figma's score screen) ---
  if (isQuizComplete) {
    const finalScore = calculateScorePercentage();
    
    return (
      <div className="p-8 sm:p-12 text-center" style={{ backgroundColor: '#FFFFFF', maxWidth: '100%' }}>
        <p className="text-xl text-gray-600 mb-8 ">Keep Learning!</p>
        <h1 
          className="text-4xl sm:text-6xl serif-display italic mb-12"
          style={{
            background: 'linear-gradient(90deg, #15313D 0%, #3CABDA 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Your Final Score is
        </h1>
        
        {/* Large score value consistent with the design */}
        <p className="text-9xl font-bold mb-16 italic text-blue-700" style={{
            background: 'linear-gradient(90deg, #15313D 0%, #3CABDA 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
          
            {finalScore}%
        </p>
        
        <button
          onClick={handleStartAgain}
          className="px-8 py-3 bg-sky-200/90 text-blue-700 font-semibold rounded shadow-lg hover:bg-sky-300 transition duration-300"
          style={{
            background: 'linear-gradient(90deg, #15313D 0%, #3CABDA 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Start Again
        </button>
      </div>
    );
  }

  // --- Quiz Question UI (matches Figma's question screen) ---
  return (
    <div 
      className="overflow-visible relative"
      style={{
        width: '1542px',
        maxWidth: '100%',
        height: '856px',
        maxHeight: '90vh',
        padding: '25px',
        borderRadius: '42px',
        background: 'white',
        color: '#15313D',
      }}
    >
      {/* Mascot positioned outside the card on the left */}
      <div className="absolute" style={{ zIndex: 10, bottom: '20px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <img src={bestOfLuckMessage} alt="Best of Luck!" style={{ width: '180px', marginLeft: '-80px' ,marginBottom: '-20px'}} />
        <img src={pawImage} alt="Paw" style={{ width: '120px', marginLeft: '20px', marginBottom: '5px' }} />
      </div>
      

      {/* Glassmorphism Card: rounded-3xl, bg-white/80, backdrop-blur-xl, soft shadow */}
      <div 
        className="bg-white/80 backdrop-blur-xl shadow-2xl shadow-sky-400/50 h-full flex flex-col"
        style={{ borderRadius: '42px', padding: '80px 120px' }}
      >

        {/* Header Section */}
        <div className="flex flex-col items-center mb-8">
          <div 
            className="text-center mb-4 px-8 py-4  inline-block"
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: '90px',
              lineHeight: '102px',
              letterSpacing: '-4px',
              background: 'linear-gradient(90deg, #15313D 0%, #3CABDA 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Test Your Knowledge
          </div>
          <p className="text-sm text-center text-gray-800 mt-4">
            Answer all questions to see your results
          </p>
        </div>

        {/* Progress Bar */}
        <ProgressBar currentStep={currentQuestionIndex + 1} totalSteps={totalQuestions} />

        {/* Question Card with gradient background */}
        <div 
          className="flex items-center justify-center mb-6 mx-auto"
          style={{
            width: '896px',
            height: '78px',
            borderRadius: '10px',
            border: '1px solid #D1D5DB',
            gap: '10px',
            paddingTop: '24px',
            paddingRight: '277px',
            paddingBottom: '24px',
            paddingLeft: '277px',
            background: 'linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%)',
          }}
        >
          <p className="text-xl font-semibold text-gray-800 text-center">
            {currentQuestion.question}
          </p>
        </div>

        {/* Options */}
        <div className="options-container mb-12 flex flex-col items-center">
          {currentQuestion.options.map((option, index) => (
            <OptionButton
              key={index}
              option={option}
              isSelected={selectedOption === option}
              onSelect={setSelectedOption}
              // The answer is considered 'answered' after the user clicks Next/Submit, 
              // which happens in handleNext and advances the index.
              isAnswered={false} 
              isCorrect={false}
            />
          ))}
        </div>
        

        {/* Footer/Navigation */}
        <div className="flex justify-end items-center mt-auto">
          
          {/* Navigation Buttons */}
          <div className="flex items-center space-x-2">
            {/* Previous Arrow Button (Disabled on Q1) */}
            <button
              className={`p-2 rounded transition-all duration-300 ${
                currentQuestionIndex === 0
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-sky-100 hover:bg-sky-200 text-gray-700 shadow-md'
              }`}
              onClick={() => {
                setCurrentQuestionIndex(prev => prev - 1);
                setSelectedOption(null);
              }}
              disabled={currentQuestionIndex === 0}
            >
              &larr;
            </button>
            
            {/* Next/Submit Button */}
            <button
              className={`p-2 rounded transition-all duration-300 ${
                isOptionSelected
                  ? 'bg-sky-100 hover:bg-sky-200 text-gray-700 shadow-md'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
              onClick={handleNext}
              disabled={!isOptionSelected}
            >
              {isLastQuestion ? (
                // Submit button text on the final question
                <span className="px-3 py-1 text-sm font-semibold">Submit</span>
              ) : (
                // Next arrow button
                <span>&rarr;</span>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default QuizCard;
