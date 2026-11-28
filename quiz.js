// Array storing all quiz questions and their correct answers
const quizQuestions = [
  {
    question: "What is the capital of India?",
    answer: "New Delhi",
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "Mars",
  },
  {
    question: "What is 5 + 7?",
    answer: "12",
  },
  {
    question: "Which language is used to style web pages?",
    answer: "CSS",
  },
  {
    question: "What does HTML stand for?",
    answer: "HyperText Markup Language",
  },
  {
    question: "How many days are there in a week?",
    answer: "7",
  },
  {
    question: "Which language adds interactivity to web pages?",
    answer: "JavaScript",
  },
  {
    question: "What is the largest planet in our solar system?",
    answer: "Jupiter",
  },
  {
    question: "What is 10 multiplied by 5?",
    answer: "50",
  },
  {
    question: "Who created the Python programming language?",
    answer: "Guido van Rossum",
  },
];

// Main function to run the quiz game
function runQuiz() {
  // Initialize the player's score to zero
  let score = 0;
  let totalQuestions = quizQuestions.length;

  // Show welcome message
  alert(
    "Welcome to Prompt Quizzer!\n\n" +
      "You will be asked " +
      totalQuestions +
      " questions.\n" +
      "Type your answer in the prompt box and click OK.",
  );

  // Loop through each question one by one
  for (let i = 0; i < totalQuestions; i++) {
    let currentQuestion = quizQuestions[i];

    // Ask the question using prompt() and show the question number
    let userAnswer = prompt(
      "Question " +
        (i + 1) +
        " of " +
        totalQuestions +
        ":\n" +
        currentQuestion.question,
    );

    // Check if the user clicked the Cancel button (prompt returns null)
    if (userAnswer === null) {
      alert(
        "Question skipped! The correct answer is: " + currentQuestion.answer,
      );
    } else {
      // Normalize both the user's answer and the correct answer
      let normalizedUserAnswer = userAnswer.toLowerCase().trim();
      let normalizedCorrectAnswer = currentQuestion.answer.toLowerCase().trim();

      // Check for empty input or compare the answers
      if (normalizedUserAnswer === "") {
        alert(
          "No answer entered! The correct answer is: " + currentQuestion.answer,
        );
      } else if (normalizedUserAnswer === normalizedCorrectAnswer) {
        score = score + 1;
        alert("Correct Answer!");
      } else {
        alert("Wrong Answer! The correct answer is: " + currentQuestion.answer);
      }
    }
  }

  // Calculate percentage score
  let percentage = Math.round((score / totalQuestions) * 100);

  // Decide performance message based on percentage
  let performanceMessage = "";
  if (percentage === 100) {
    performanceMessage = "Excellent!";
  } else if (percentage >= 70) {
    performanceMessage = "Great Job!";
  } else if (percentage >= 50) {
    performanceMessage = "Good Attempt!";
  } else {
    performanceMessage = "Keep Practicing!";
  }

  // Build and display the final result message
  let finalResult =
    "Quiz Completed!\n\n" +
    "Your Score: " +
    score +
    " out of " +
    totalQuestions +
    "\n" +
    "Percentage: " +
    percentage +
    "%\n\n" +
    performanceMessage;

  alert(finalResult);
  console.log(finalResult);

  // Ask the user if they want to play again
  let playAgain = confirm("Do you want to play the quiz again?");
  if (playAgain) {
    runQuiz();
  } else {
    alert("Thank you for playing Prompt Quizzer! Goodbye!");
    console.log("Thank you for playing Prompt Quizzer!");
  }
}

// Start the quiz when the code is pasted and run in the console
runQuiz();
