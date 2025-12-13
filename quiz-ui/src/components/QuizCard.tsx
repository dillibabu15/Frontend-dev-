import React, { useState } from 'react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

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

  return <div className="flex w-1/2 mx-auto mb-6">{segments}</div>;
};

const OptionButton: React.FC<{
  option: string;
  isSelected: boolean;
  onSelect: (option: string) => void;
  isAnswered: boolean;
  isCorrect: boolean;
}> = ({ option, isSelected, onSelect, isAnswered, isCorrect }) => {
  let classes = "p-4 my-2 text-lg rounded-xl text-left cursor-pointer transition-all duration-200 border-2 border-transparent hover:border-sky-300";

  if (isSelected) {
    classes += " border-sky-500 bg-sky-100/70";
  }

  if (isAnswered) {
    if (isCorrect) {
      classes = "p-4 my-2 text-lg rounded-xl text-left border-2 border-emerald-500 bg-emerald-100/70 pointer-events-none";
    } else if (isSelected) {
      classes = "p-4 my-2 text-lg rounded-xl text-left border-2 border-red-500 bg-red-100/70 pointer-events-none";
    } else {
      classes = "p-4 my-2 text-lg rounded-xl text-left text-gray-500 pointer-events-none";
    }
  }

  return (
    <div className={classes} onClick={() => !isAnswered && onSelect(option)}>
      {option}
    </div>
  );
};

const QuizCard: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);
  const [isQuizComplete, setIsQuizComplete] = useState<boolean>(false);
  
  const currentQuestion = QUIZ_DATA[currentQuestionIndex];
  const totalQuestions = QUIZ_DATA.length;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;
  const isOptionAnswered = selectedOption !== null;

  const handleNext = () => {
    if (selectedOption === null) return;

    if (selectedOption === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }

    if (isLastQuestion) {
      setIsQuizComplete(true);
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

  if (isQuizComplete) {
    const finalScore = calculateScorePercentage();

    return (
      <div className="p-8 sm:p-12 text-center">
        <p className="text-xl text-gray-600 mb-8">Keep Learning!</p>
        <h1 className="text-4xl sm:text-6xl serif-display mb-12">Your Final Score is</h1>
        <p className="text-9xl font-bold mb-16 text-blue-700">
          {finalScore}%
        </p>
        <button
          onClick={handleStartAgain}
          className="px-8 py-3 bg-sky-200/90 text-blue-700 font-semibold rounded-full shadow-lg hover:bg-sky-300 transition duration-300"
        >
          Start Again
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
      <div className="p-6 sm:p-12 rounded-3xl bg-white/80 backdrop-blur-xl shadow-2xl shadow-sky-400/50">
        <h1 className="text-4xl sm:text-5xl text-center serif-display mb-2">
          Test Your Knowledge
        </h1>
        <p className="text-md text-center text-gray-600 mb-8">
          Answer all questions to see your results
        </p>

        <ProgressBar currentStep={currentQuestionIndex + 1} totalSteps={totalQuestions} />

        <div className="relative p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-sky-100 to-blue-100 shadow-md mb-6">
          <p className="text-xl font-semibold text-gray-800">
            {currentQuestion.question}
          </p>
        </div>

        <div className="options-container mb-12">
          {currentQuestion.options.map((option, index) => (
            <OptionButton
              key={index}
              option={option}
              isSelected={selectedOption === option}
              onSelect={setSelectedOption}
              isAnswered={isOptionAnswered}
              isCorrect={currentQuestion.correctAnswer === option}
            />
          ))}
        </div>

        <div className="flex justify-between items-end relative h-20">
          <div className="absolute left-0 bottom-0 flex items-center">
            <div className="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
              <span className="text-2xl">🐾</span>
            </div>
            <div className="ml-2 px-3 py-1 bg-white border border-gray-200 rounded-lg text-sm shadow-md absolute left-10 bottom-8 transform -rotate-2">
              Best of Luck!
            </div>
          </div>
          
          <div className="ml-auto flex items-center space-x-2">
            <button
              className={`p-3 rounded-full transition-all duration-300 ${
                currentQuestionIndex === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'bg-white hover:bg-gray-100 text-blue-500 shadow-md'
              }`}
              onClick={() => {
                setCurrentQuestionIndex(prev => prev - 1);
                setSelectedOption(null);
              }}
              disabled={currentQuestionIndex === 0}
            >
              &larr;
            </button>
            
            <button
              className={`p-3 rounded-full transition-all duration-300 ${
                isOptionAnswered
                  ? 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
              onClick={handleNext}
              disabled={!isOptionAnswered}
            >
              {isLastQuestion ? (
                <span className="px-3 py-1 text-sm font-semibold">Submit</span>
              ) : (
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
