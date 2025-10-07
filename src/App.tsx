import { useState, useEffect } from 'react';
import { Clock, Trophy, BookOpen, Target, CheckCircle, XCircle, RotateCcw, Play } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
  difficulty: string;
}

interface QuizState {
  currentQuestion: number;
  score: number;
  selectedAnswers: (number | null)[];
  timeLeft: number;
  isActive: boolean;
  showResults: boolean;
}

const QUESTIONS: Question[] = [
  // JavaScript Questions - Easy
  {
    id: 1,
    question: "Which method is used to add an element to the end of an array in JavaScript?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correctAnswer: 0,
    category: "JavaScript",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "What does 'DOM' stand for?",
    options: ["Document Object Model", "Data Object Management", "Dynamic Object Manipulation", "Document Oriented Method"],
    correctAnswer: 0,
    category: "JavaScript",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "Which operator is used to compare both value and type in JavaScript?",
    options: ["==", "===", "!=", "!=="],
    correctAnswer: 1,
    category: "JavaScript",
    difficulty: "Easy"
  },
  
  // JavaScript Questions - Medium
  {
    id: 4,
    question: "What is closure in JavaScript?",
    options: [
      "A function that has access to variables in its outer scope",
      "A method to close browser windows", 
      "A way to hide variables",
      "A type of loop"
    ],
    correctAnswer: 0,
    category: "JavaScript",
    difficulty: "Medium"
  },
  {
    id: 5,
    question: "Which method is used to create a new array with elements that pass a test?",
    options: ["map()", "filter()", "reduce()", "forEach()"],
    correctAnswer: 1,
    category: "JavaScript",
    difficulty: "Medium"
  },

  // React Questions - Easy
  {
    id: 6,
    question: "What is JSX in React?",
    options: [
      "JavaScript XML syntax extension",
      "A new programming language",
      "A database query language",
      "A CSS framework"
    ],
    correctAnswer: 0,
    category: "React",
    difficulty: "Easy"
  },
  {
    id: 7,
    question: "Which hook is used to manage state in functional components?",
    options: ["useEffect", "useState", "useContext", "useReducer"],
    correctAnswer: 1,
    category: "React",
    difficulty: "Easy"
  },

  // React Questions - Medium
  {
    id: 8,
    question: "What is the purpose of useEffect hook?",
    options: [
      "To manage component state",
      "To handle side effects in functional components",
      "To create context",
      "To optimize rendering"
    ],
    correctAnswer: 1,
    category: "React",
    difficulty: "Medium"
  },

  // CSS Questions - Easy
  {
    id: 9,
    question: "Which CSS property is used to change text color?",
    options: ["text-color", "font-color", "color", "text-style"],
    correctAnswer: 2,
    category: "CSS",
    difficulty: "Easy"
  },
  {
    id: 10,
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Cascading Style Sheets", 
      "Creative Style System",
      "Coded Style Syntax"
    ],
    correctAnswer: 1,
    category: "CSS",
    difficulty: "Easy"
  }
];

const CATEGORIES = ["All", "JavaScript", "React", "CSS"];
const DIFFICULTIES = ["All", "Easy", "Medium"];

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [quizStarted, setQuizStarted] = useState(false);
  const [filteredQuestions, setFilteredQuestions] = useState<Question[]>([]);
  
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestion: 0,
    score: 0,
    selectedAnswers: [],
    timeLeft: 30,
    isActive: false,
    showResults: false
  });

  // Filter questions based on selected category and difficulty
  useEffect(() => {
    let filtered = QUESTIONS.filter(q => {
      const categoryMatch = selectedCategory === "All" || q.category === selectedCategory;
      const difficultyMatch = selectedDifficulty === "All" || q.difficulty === selectedDifficulty;
      return categoryMatch && difficultyMatch;
    });
    
    if (filtered.length === 0) {
      filtered = QUESTIONS; // Fallback to all questions if no match
    }
    
    setFilteredQuestions(filtered);
  }, [selectedCategory, selectedDifficulty]);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (quizState.isActive && quizState.timeLeft > 0 && !quizState.showResults) {
      interval = setInterval(() => {
        setQuizState(prev => ({
          ...prev,
          timeLeft: prev.timeLeft - 1
        }));
      }, 1000);
    } else if (quizState.timeLeft === 0 && quizState.isActive) {
      handleNextQuestion();
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [quizState.isActive, quizState.timeLeft, quizState.showResults]);

  const startQuiz = () => {
    setQuizStarted(true);
    setQuizState({
      currentQuestion: 0,
      score: 0,
      selectedAnswers: new Array(filteredQuestions.length).fill(null),
      timeLeft: 30,
      isActive: true,
      showResults: false
    });
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const newSelectedAnswers = [...quizState.selectedAnswers];
    newSelectedAnswers[quizState.currentQuestion] = answerIndex;
    
    setQuizState(prev => ({
      ...prev,
      selectedAnswers: newSelectedAnswers
    }));
  };

  const handleNextQuestion = () => {
    const currentQ = filteredQuestions[quizState.currentQuestion];
    const selectedAnswer = quizState.selectedAnswers[quizState.currentQuestion];
    let newScore = quizState.score;
    
    if (selectedAnswer === currentQ.correctAnswer) {
      newScore += 1;
    }

    if (quizState.currentQuestion + 1 >= filteredQuestions.length) {
      // Quiz finished
      setQuizState(prev => ({
        ...prev,
        score: newScore,
        isActive: false,
        showResults: true
      }));
    } else {
      // Next question
      setQuizState(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion + 1,
        score: newScore,
        timeLeft: 30
      }));
    }
  };

  const restartQuiz = () => {
    setQuizStarted(false);
    setQuizState({
      currentQuestion: 0,
      score: 0,
      selectedAnswers: [],
      timeLeft: 30,
      isActive: false,
      showResults: false
    });
  };

  const getTimerColor = () => {
    if (quizState.timeLeft > 20) return "text-green-500";
    if (quizState.timeLeft > 10) return "text-yellow-500";
    return "text-red-500";
  };

  const getTimerBgColor = () => {
    if (quizState.timeLeft > 20) return "bg-green-500";
    if (quizState.timeLeft > 10) return "bg-yellow-500";
    return "bg-red-500";
  };

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-800 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">QuizMaster Pro</h1>
            <p className="text-gray-600 text-lg">Test your knowledge with interactive quizzes</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center">
                <Target className="w-5 h-5 mr-2 text-purple-600" />
                Select Category
              </h3>
              <div className="space-y-2">
                {CATEGORIES.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                      selectedCategory === category
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-200 hover:border-purple-300 text-gray-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center">
                <Trophy className="w-5 h-5 mr-2 text-blue-600" />
                Select Difficulty
              </h3>
              <div className="space-y-2">
                {DIFFICULTIES.map(difficulty => (
                  <button
                    key={difficulty}
                    onClick={() => setSelectedDifficulty(difficulty)}
                    className={`w-full p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                      selectedDifficulty === difficulty
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-blue-300 text-gray-700'
                    }`}
                  >
                    {difficulty}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Ready to start? You'll have <span className="font-semibold text-purple-600">30 seconds</span> per question.
            </p>
            <p className="text-sm text-gray-500 mb-6">
              Questions available: <span className="font-semibold">{filteredQuestions.length}</span>
            </p>
            <button
              onClick={startQuiz}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 flex items-center mx-auto"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (quizState.showResults) {
    const percentage = Math.round((quizState.score / filteredQuestions.length) * 100);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl w-full">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-green-500 to-blue-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Quiz Complete!</h1>
            <p className="text-2xl text-gray-600">
              Your Score: <span className="font-bold text-blue-600">{quizState.score}/{filteredQuestions.length}</span>
            </p>
            <p className="text-lg text-gray-500 mt-2">{percentage}% Correct</p>
            
            <div className="bg-gray-200 rounded-full h-4 mt-4 max-w-md mx-auto">
              <div 
                className="bg-gradient-to-r from-green-500 to-blue-500 h-4 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Review Your Answers</h2>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {filteredQuestions.map((question, index) => {
                const userAnswer = quizState.selectedAnswers[index];
                const isCorrect = userAnswer === question.correctAnswer;
                
                return (
                  <div key={question.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-gray-800 flex-1">
                        {index + 1}. {question.question}
                      </h3>
                      {isCorrect ? (
                        <CheckCircle className="w-6 h-6 text-green-500 ml-2 flex-shrink-0" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-500 ml-2 flex-shrink-0" />
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3">
                      {question.options.map((option, optIndex) => {
                        let className = "p-2 rounded border text-sm ";
                        
                        if (optIndex === question.correctAnswer) {
                          className += "bg-green-100 border-green-300 text-green-800";
                        } else if (optIndex === userAnswer && userAnswer !== question.correctAnswer) {
                          className += "bg-red-100 border-red-300 text-red-800";
                        } else {
                          className += "bg-gray-50 border-gray-200 text-gray-600";
                        }
                        
                        return (
                          <div key={optIndex} className={className}>
                            {option}
                          </div>
                        );
                      })}
                    </div>
                    
                    {userAnswer === null && (
                      <p className="text-red-500 text-sm mt-2">⏱️ Time expired - No answer selected</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={restartQuiz}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 flex items-center mx-auto"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Take Another Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = filteredQuestions[quizState.currentQuestion];
  const progress = ((quizState.currentQuestion + 1) / filteredQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-3xl w-full">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Question {quizState.currentQuestion + 1} of {filteredQuestions.length}
            </span>
            <span className="text-sm font-medium text-gray-600">
              Score: {quizState.score}/{filteredQuestions.length}
            </span>
          </div>
          <div className="bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Timer */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center space-x-3">
            <Clock className={`w-6 h-6 ${getTimerColor()}`} />
            <div className="text-center">
              <div className={`text-3xl font-bold ${getTimerColor()}`}>
                {quizState.timeLeft}
              </div>
              <div className="text-sm text-gray-500">seconds left</div>
            </div>
            <div className="w-12 h-12 relative">
              <div className="w-full h-full bg-gray-200 rounded-full"></div>
              <div 
                className={`absolute top-0 left-0 w-full h-full ${getTimerBgColor()} rounded-full transition-all duration-1000 ease-linear`}
                style={{ 
                  background: `conic-gradient(${getTimerBgColor().replace('bg-', '')} ${(quizState.timeLeft / 30) * 360}deg, transparent 0deg)`,
                  borderRadius: '50%'
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Question */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center space-x-2 mb-4">
            <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">
              {currentQ.category}
            </span>
            <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
              {currentQ.difficulty}
            </span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 leading-relaxed">
            {currentQ.question}
          </h2>
        </div>

        {/* Options */}
        <div className="space-y-4 mb-8">
          {currentQ.options.map((option, index) => {
            const isSelected = quizState.selectedAnswers[quizState.currentQuestion] === index;
            
            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-200 transform hover:scale-[1.02] ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-lg'
                    : 'border-gray-200 hover:border-indigo-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                    isSelected ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'
                  }`}>
                    {isSelected && <div className="w-2 h-2 bg-white rounded-full"></div>}
                  </div>
                  <span className="text-lg">{option}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Next Button */}
        <div className="text-center">
          <button
            onClick={handleNextQuestion}
            disabled={quizState.selectedAnswers[quizState.currentQuestion] === null}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 disabled:transform-none"
          >
            {quizState.currentQuestion + 1 === filteredQuestions.length ? 'Finish Quiz' : 'Next Question'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
