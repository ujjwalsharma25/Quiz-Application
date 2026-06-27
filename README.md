# Simple Quiz Application

A responsive, optimized, and sleek dark-themed Quiz Application built with React and Vite. This project was developed as part of a frontend assessment task, focusing on clean state management, modular component structure, and proper handling of side effects (timers) in React.

## 🚀 Features

- **Dynamic 15-Second Timer:** Each question has a countdown timer that automatically advances to the next question if time runs out.
- **Robust Timer Cleanup:** Utilizes the `useEffect` cleanup return function to prevent memory leaks and race conditions.
- **Sleek Dark Theme UI:** Styled using a custom modern dark scheme with dynamic progress bars and alert states for low time.
- **Conditional Rendering:** Dynamically switches between the active quiz view and the final score/restart view.

---

## 🛠️ Architecture & Component Structure

The application is split into highly modular components to adhere to single-responsibility principles:

1. **`QuizContainer` (State & Logic Controller):** - Manages global states: `currentIndex`, `score`, `timer`, and `isQuizOver`.
   - Houses the `useEffect` interval logic and handles sequential question rendering.
2. **`QuestionCard` (Presentational Component):** - Receives data and answer-handler callbacks via props.
   - Computes dynamic visual width for the linear timer progress bar.
3. **`ResultScreen` (End Game Component):** - Conditionally rendered at the end of the data array.
   - Displays the calculated score and fires the state reset callback via the "Restart" button.

---

## ⚙️ Setup & Installation

Follow these steps to run the project locally:

1. **Clone or open the project folder:**
   ```bash
   cd my-quiz-app