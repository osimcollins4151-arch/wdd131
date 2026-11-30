const quizQuestions = [
  {
    id: "question-1",
    prompt: "Which item is an example of computer hardware?",
    options: ["A keyboard", "A web browser", "A photo-editing application"],
    answer: 0,
  },
  {
    id: "question-2",
    prompt: "What is an operating system?",
    options: [
      "A physical part inside every monitor",
      "Software that manages the computer and runs applications",
      "A website used to search the internet",
    ],
    answer: 1,
  },
  {
    id: "question-3",
    prompt: "What is a helpful way to keep project files organized?",
    options: [
      "Give every file the same name",
      "Save everything without choosing a location",
      "Create a named folder and save related files there",
    ],
    answer: 2,
  },
  {
    id: "question-4",
    prompt: "An unexpected message asks you to sign in using its link. What is the safest first step?",
    options: [
      "Pause and visit the organization's official website yourself",
      "Open the link quickly before it expires",
      "Reply with your password to confirm your identity",
    ],
    answer: 0,
  },
  {
    id: "question-5",
    prompt: "How can you check whether an online claim is trustworthy?",
    options: [
      "Trust it if it has many shares",
      "Check the publisher, evidence, date, and other reliable sources",
      "Assume the first search result is always correct",
    ],
    answer: 1,
  },
];

const quizForm = document.querySelector("#quiz-form");
const quizQuestionsContainer = document.querySelector("#quiz-questions");
const quizResults = document.querySelector("#quiz-results");
const bestScoreDisplay = document.querySelector("#best-score");
const feedbackForm = document.querySelector("#feedback-form");
const feedbackStatus = document.querySelector("#feedback-status");

function renderQuiz() {
  quizQuestionsContainer.innerHTML = quizQuestions
    .map((question, questionIndex) => {
      const optionsMarkup = question.options
        .map((option, optionIndex) => {
          const optionId = `question-${questionIndex}-option-${optionIndex}`;
          return `
            <label class="answer-option" for="${optionId}">
              <input id="${optionId}" name="${question.id}" type="radio" value="${optionIndex}" required />
              <span>${option}</span>
            </label>
          `;
        })
        .join("");

      return `
        <fieldset>
          <legend>${questionIndex + 1}. ${question.prompt}</legend>
          ${optionsMarkup}
        </fieldset>
      `;
    })
    .join("");
}

function showBestScore() {
  try {
    const savedScore = localStorage.getItem("ict-best-quiz-score");
    if (savedScore !== null && Number.isFinite(Number(savedScore))) {
      bestScoreDisplay.textContent = `Your best score on this device is ${savedScore} out of ${quizQuestions.length}.`;
    }
  } catch (error) {
    console.error("The saved quiz score could not be read from this browser.", error);
    bestScoreDisplay.textContent = `This browser is not allowing saved quiz scores. You can still take the quiz.`;
  }
}

function handleQuizSubmit(event) {
  event.preventDefault();
  const formData = new FormData(quizForm);
  const allAnswered = quizQuestions.every((question) => formData.has(question.id));

  if (!allAnswered) {
    quizResults.textContent = `Please answer each question before checking your score.`;
    return;
  }

  const score = quizQuestions.filter(
    (question) => Number(formData.get(question.id)) === question.answer,
  ).length;
  let encouragement;

  if (score === quizQuestions.length) {
    encouragement = `Excellent work—you got every answer right.`;
  } else if (score >= 3) {
    encouragement = `Good progress. Review any topics you would like to strengthen.`;
  } else {
    encouragement = `A good start. The tutorials can help you practise these topics.`;
  }

  quizResults.textContent = `${encouragement} Your score is ${score} out of ${quizQuestions.length}.`;

  try {
    const previousBest = Number(localStorage.getItem("ict-best-quiz-score")) || 0;
    const bestScore = Math.max(previousBest, score);
    localStorage.setItem("ict-best-quiz-score", `${bestScore}`);
    bestScoreDisplay.textContent = `Your best score on this device is ${bestScore} out of ${quizQuestions.length}.`;
  } catch (error) {
    console.error("The quiz score could not be saved in this browser.", error);
    bestScoreDisplay.textContent = `Your score is shown above, but this browser did not allow it to be saved.`;
  }
}

function showPreviousFeedback() {
  try {
    const previousFeedback = localStorage.getItem("ict-learning-feedback");
    if (previousFeedback !== null) {
      feedbackStatus.textContent = `Feedback was previously saved in this browser.`;
    }
  } catch (error) {
    console.error("Previously saved feedback could not be read from this browser.", error);
    feedbackStatus.textContent = `This browser is not allowing local feedback storage.`;
  }
}

function handleFeedbackSubmit(event) {
  event.preventDefault();
  const formData = new FormData(feedbackForm);
  const feedback = {
    topic: formData.get("topic"),
    message: formData.get("message").trim(),
    savedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem("ict-learning-feedback", JSON.stringify(feedback));
    feedbackStatus.textContent = `Your feedback has been saved on this device only. It has not been sent to the site owner.`;
    feedbackForm.reset();
  } catch (error) {
    console.error("The feedback could not be saved in this browser.", error);
    feedbackStatus.textContent = `Feedback could not be saved in this browser. Please try again later.`;
  }
}

renderQuiz();
showBestScore();
showPreviousFeedback();
quizForm.addEventListener("submit", handleQuizSubmit);
feedbackForm.addEventListener("submit", handleFeedbackSubmit);
