// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAN1H9qleBwUYffZ3l05nzGtKPDIysiYQc",
  authDomain: "quiz-app-database-8161b.firebaseapp.com",
  databaseURL: "https://quiz-app-database-8161b-default-rtdb.firebaseio.com",
  projectId: "quiz-app-database-8161b",
  storageBucket: "quiz-app-database-8161b.firebasestorage.app",
  messagingSenderId: "738331707582",
  appId: "1:738331707582:web:48eaa6a949ea6b395976ef",
  measurementId: "G-KBT2XN1BZD"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const database = firebase.database();
// Quiz Data
const questions = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    answer: "C"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: "B"
  },
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    answer: "B"
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Van Gogh", "Picasso", "Da Vinci", "Michelangelo"],
    answer: "C"
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: "D"
  },
  {
    question: "Which element has the chemical symbol 'O'?",
    options: ["Gold", "Oxygen", "Silver", "Iron"],
    answer: "B"
  },
  {
    question: "What year did World War II end?",
    options: ["1944", "1945", "1946", "1947"],
    answer: "B"
  },
  {
    question: "Which country is known as the Land of the Rising Sun?",
    options: ["China", "Japan", "Thailand", "India"],
    answer: "B"
  },
  {
    question: "What is the square root of 16?",
    options: ["2", "3", "4", "5"],
    answer: "C"
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Shakespeare", "Dickens", "Austen", "Hemingway"],
    answer: "A"
  }
];

// DOM Elements
const authScreen = document.getElementById('auth-screen');
const signupForm = document.getElementById('signup-form');
const loginForm = document.getElementById('login-form');
const authMessage = document.getElementById('auth-message');
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const saveBtn = document.getElementById('save-btn');
const restartBtn = document.getElementById('restart-btn');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const scoreDisplay = document.getElementById('score-display');
const nameInput = document.getElementById('name-input');

// Quiz State
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

// Auth State Listener
auth.onAuthStateChanged((user) => {
  if (user) {
    authScreen.classList.add('hidden');
    welcomeScreen.classList.remove('hidden');
  } else {
    authScreen.classList.remove('hidden');
    welcomeScreen.classList.add('hidden');
    quizScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
  }
});

// Event Listeners
signupForm.addEventListener('submit', handleSignup);
loginForm.addEventListener('submit', handleLogin);
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
saveBtn.addEventListener('click', saveScore);
restartBtn.addEventListener('click', restartQuiz);

// Functions
function startQuiz() {
  welcomeScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  showQuestion();
}

function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionEl.textContent = currentQuestion.question;
  optionsEl.innerHTML = '';
  currentQuestion.options.forEach((option, index) => {
    const optionLetter = String.fromCharCode(65 + index);
    const button = document.createElement('button');
    button.classList.add('option-btn');
    button.textContent = `${optionLetter}. ${option}`;
    button.dataset.option = optionLetter;
    button.addEventListener('click', selectAnswer);
    optionsEl.appendChild(button);
  });
  nextBtn.classList.add('hidden');
  selectedAnswer = null;
}

function selectAnswer(e) {
  const selectedOption = e.target.dataset.option;
  selectedAnswer = selectedOption;
  const correctAnswer = questions[currentQuestionIndex].answer;

  // Highlight answers
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.classList.remove('selected');
    if (btn.dataset.option === selectedOption) {
      btn.classList.add('selected');
    }
    if (btn.dataset.option === correctAnswer) {
      btn.classList.add('correct');
    } else if (btn.dataset.option === selectedOption && selectedOption !== correctAnswer) {
      btn.classList.add('incorrect');
    }
  });

  if (selectedAnswer === correctAnswer) {
    score++;
  }

  nextBtn.classList.remove('hidden');
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  scoreDisplay.textContent = `Your Score: ${score}/${questions.length}`;
}

function saveScore() {
  const name = nameInput.value.trim();
  if (name) {
    const scoreData = {
      name: name,
      score: score,
      timestamp: new Date().toISOString()
    };
    database.ref('scores').push(scoreData)
      .then(() => {
        alert('Score saved successfully!');
        nameInput.value = '';
      })
      .catch((error) => {
        console.error('Error saving score:', error);
        alert('Error saving score. Please try again.');
      });
  } else {
    alert('Please enter your name.');
  }
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultScreen.classList.add('hidden');
  welcomeScreen.classList.remove('hidden');
}

// Auth Functions
function handleSignup(e) {
  e.preventDefault();
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;
  auth.createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
      authMessage.textContent = 'Signup successful!';
      authMessage.style.color = 'green';
    })
    .catch((error) => {
      authMessage.textContent = error.message;
      authMessage.style.color = 'red';
    });
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      authMessage.textContent = 'Login successful!';
      authMessage.style.color = 'green';
    })
    .catch((error) => {
      authMessage.textContent = error.message;
      authMessage.style.color = 'red';
    });
}
