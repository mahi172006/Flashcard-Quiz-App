
// Load flashcards from Local Storage
let savedCards = localStorage.getItem("flashcards");

let flashcards = savedCards ? JSON.parse(savedCards) : [
    {
        question: "What is Python?",
        answer: "Python is a high-level programming language."
    },
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make web pages interactive."
    }
];

let currentIndex = 0;

// Save flashcards in Local Storage
function saveFlashcards() {
    localStorage.setItem("flashcards", JSON.stringify(flashcards));
}

let questionElement = document.getElementById("question");
let answerElement = document.getElementById("answer");

let showAnswerBtn = document.getElementById("showAnswer");
let nextBtn = document.getElementById("next");
let previousBtn = document.getElementById("previous");

function displayFlashcard() {

    if (flashcards.length === 0) {
        questionElement.textContent = "No Flashcards Available";
        answerElement.textContent = "";
        answerElement.style.display = "none";
        return;
    }

    questionElement.textContent = flashcards[currentIndex].question;
    answerElement.textContent = flashcards[currentIndex].answer;

    answerElement.style.display = "none";
}

// Show Answer
showAnswerBtn.addEventListener("click", function() {

    if (flashcards.length > 0) {
        answerElement.style.display = "block";
    }

});

// Next Card
nextBtn.addEventListener("click", function() {

    if (currentIndex < flashcards.length - 1) {
        currentIndex++;
        displayFlashcard();
    }

});

// Previous Card
previousBtn.addEventListener("click", function() {

    if (currentIndex > 0) {
        currentIndex--;
        displayFlashcard();
    }

});

let newQuestion = document.getElementById("newQuestion");
let newAnswer = document.getElementById("newAnswer");

let addCardBtn = document.getElementById("addCard");
let editCardBtn = document.getElementById("editCard");
let deleteCardBtn = document.getElementById("deleteCard");

// Add Flashcard
addCardBtn.addEventListener("click", function() {

    if (newQuestion.value.trim() === "" || newAnswer.value.trim() === "") {
        alert("Please enter both question and answer");
        return;
    }

    flashcards.push({
        question: newQuestion.value.trim(),
        answer: newAnswer.value.trim()
    });

    saveFlashcards();

    newQuestion.value = "";
    newAnswer.value = "";

    currentIndex = flashcards.length - 1;
    displayFlashcard();

    alert("Flashcard added successfully!");

});

// Edit Flashcard
editCardBtn.addEventListener("click", function() {

    if (flashcards.length === 0) {
        alert("No flashcards available to edit!");
        return;
    }

    if (newQuestion.value.trim() === "" || newAnswer.value.trim() === "") {
        alert("Enter new question and answer");
        return;
    }

    flashcards[currentIndex].question = newQuestion.value.trim();
    flashcards[currentIndex].answer = newAnswer.value.trim();

    saveFlashcards();

    newQuestion.value = "";
    newAnswer.value = "";

    displayFlashcard();

    alert("Flashcard updated!");

});

// Delete Flashcard
deleteCardBtn.addEventListener("click", function() {

    if (flashcards.length === 0) {
        alert("No flashcards available!");
        return;
    }

    flashcards.splice(currentIndex, 1);

    if (currentIndex >= flashcards.length) {
        currentIndex = flashcards.length - 1;
    }

    saveFlashcards();

    displayFlashcard();

    alert("Flashcard deleted!");

});

// Initial Display
displayFlashcard();
