
const phishingQuestions = [
  {
    question: "Email says: 'URGENT! Verify your password in 10 minutes or account will close!'",
    answer: "phishing"
  },
  {
    question: "Email says: 'Your invoice is attached. Please review.'",
    answer: "safe"
  },
  {
    question: "Email says: 'Click here to claim free Bitcoin reward!'",
    answer: "phishing"
  }
];

const sqlQuestions = [
  {
    question: "Which input is a SQL injection attempt?",
    options: ["admin123", "' OR '1'='1", "hello_world"],
    correct: 1
  },
  {
    question: "Which query is suspicious?",
    options: ["SELECT * FROM users;", "DROP TABLE users;", "SELECT name FROM products;"],
    correct: 1
  }
];
