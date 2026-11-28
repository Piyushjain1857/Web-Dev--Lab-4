# Prompt Quizzer – A Quiz Game

**Course:** Web Development I  
**Lab Assignment:** Lab Assignment 4

## Project Description

Prompt Quizzer is a simple JavaScript quiz game designed to run directly inside the web browser console. It asks the user 10 general knowledge and web development questions using browser dialog boxes, checks each answer immediately, keeps track of the score, displays a final percentage and performance message, and allows the user to restart the game.

## Objective

To create an interactive console-based quiz game using pure Vanilla JavaScript that:

- Stores quiz questions and answers in an array of objects.
- Accepts user responses through `prompt()`.
- Validates and compares answers safely, ignoring letter case and extra spaces.
- Provides instant feedback and displays the final score using `alert()` and `console.log()`.
- Allows the user to replay the quiz using `confirm()`.

## Features

- 10 built-in questions stored inside a single `quizQuestions` array.
- Question counter showing current progress (for example, `Question 1 of 10`).
- Case-insensitive and whitespace-tolerant answer checking using `.toLowerCase().trim()`.
- Safe handling of empty inputs and the `Cancel` button (`null`) without crashing.
- Immediate feedback after every question (`Correct Answer!` or showing the right answer).
- Final score summary with percentage and performance message (`Excellent!`, `Great Job!`, `Good Attempt!`, or `Keep Practicing!`).
- Option to restart the quiz from the beginning with the score reset to `0`.

## Technologies Used

- **Vanilla JavaScript** (Browser Console)

No CSS, DOM manipulation, external libraries, or frameworks are used.

## JavaScript Concepts Used

- Arrays and Objects (`quizQuestions` array of `{ question, answer }` objects)
- Functions (`runQuiz()`)
- Variables (`let` and `const`)
- Loops (traditional `for` loop)
- Conditional statements (`if`, `else if`, `else`)
- Browser dialog methods (`alert()`, `prompt()`, `confirm()`)
- Console output (`console.log()`)
- String methods (`.toLowerCase()` and `.trim()`)
- Basic arithmetic and `Math.round()` for percentage calculation

## Project Structure

```text
Lab-4/
├── quiz.js
└── README.md
```

## Working Procedure

1. All 10 questions and answers are stored in the `quizQuestions` array as objects with `question` and `answer` properties.
2. Calling `runQuiz()` initializes `score` to `0` and displays a welcome `alert()`.
3. A `for` loop runs through each item in `quizQuestions` and shows the question using `prompt()`.
4. If the user clicks **Cancel**, `prompt()` returns `null`, so the program safely skips the question and shows the correct answer.
5. Otherwise, both `userAnswer` and the stored `answer` are normalized with `.toLowerCase().trim()`.
6. If the input is empty, the user is informed and shown the correct answer. If it matches the correct answer, `score` increases by `1` and `"Correct Answer!"` is shown; otherwise, the correct answer is displayed.
7. After all 10 questions are answered, the percentage is calculated and matched with a performance message using `if-else` conditions.
8. The final score summary is shown via `alert()` and logged to the console with `console.log()`.
9. `confirm()` asks whether the user wants to play again. Selecting **OK** restarts `runQuiz()` with `score` reset to `0`; selecting **Cancel** shows a thank-you message.

## Instructions to Run the Quiz

1. Open the `quiz.js` file.
2. Copy the entire JavaScript code.
3. Open Google Chrome.
4. Open Developer Tools using `Command + Option + J` on macOS or `Ctrl + Shift + J` on Windows.
5. Select the Console tab.
6. Paste the JavaScript code.
7. Press Enter.
8. Answer the questions displayed in the prompt boxes.
9. View the final score.

## Sample Output

### Alert Box (Final Result)

```text
Quiz Completed!

Your Score: 8 out of 10
Percentage: 80%

Great Job!
```

### Browser Console Output

```text
Quiz Completed!

Your Score: 8 out of 10
Percentage: 80%

Great Job!
Thank you for playing Prompt Quizzer!
```

## Learning Outcomes

- Learned how to structure quiz data using arrays of objects in JavaScript.
- Practiced iterating through arrays using traditional `for` loops.
- Understood how to collect and validate user input from `prompt()`, including handling `null` and empty strings.
- Learned how string normalization (`.toLowerCase().trim()`) makes comparisons reliable.
- Gained hands-on experience running and testing JavaScript code directly in the Google Chrome Developer Console.

## Conclusion

This project demonstrates how a complete, interactive quiz game can be built using simple and readable Vanilla JavaScript inside the browser console without using HTML, CSS, or external libraries.
