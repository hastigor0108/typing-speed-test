const quotes = [
    "Practice makes a person perfect.",
    "JavaScript is fun to learn.",
    "Typing speed improves with daily practice.",
    "Success comes from hard work and consistency.",
    "Coding is the language of the future.",

"Technology is changing the world faster than ever before. Every day, new inventions and discoveries help people communicate, learn, and solve problems more efficiently. Computers and smartphones have become an important part of daily life, allowing students to study online, businesses to grow globally, and families to stay connected no matter where they are. Learning technology and programming today can open many opportunities for the future.",

"Success does not happen overnight. It comes from consistent effort, discipline, and patience. Every successful person once started as a beginner who made mistakes and learned from them. The key is to continue practicing even when things become difficult. Small improvements every day can lead to big achievements over time. Confidence grows through hard work and experience.",

"Typing is one of the most useful skills in the modern world. Faster typing can save time, increase productivity, and improve efficiency in school, college, and office work. Regular typing practice helps improve finger speed, hand coordination, and accuracy. With dedication and daily practice, anyone can increase their typing speed and reduce mistakes significantly.",

"Reading books is a powerful habit that improves knowledge, imagination, and communication skills. Books allow people to explore different cultures, ideas, and experiences without leaving their homes. They also help improve concentration and vocabulary. Whether reading fiction, science, history, or self improvement books, every page teaches something valuable to the reader.",

"Web development is an exciting field where creativity meets technology. Developers use HTML, CSS, and JavaScript to design interactive and beautiful websites. Modern websites include animations, games, dashboards, and responsive layouts that work on both mobile phones and computers. Building projects regularly is one of the best ways to become a skilled web developer.",

"Healthy habits are important for both physical and mental well being. Eating nutritious food, exercising regularly, drinking enough water, and sleeping properly can improve energy and concentration. Good habits also reduce stress and help people stay focused on their goals. Even small positive changes in daily routines can make a big difference in life."

];

const quoteElement = document.getElementById("quote");
const inputElement = document.getElementById("input");
const timeElement = document.getElementById("time");
const wpmElement = document.getElementById("wpm");
const mistakesElement = document.getElementById("mistakes");
const restartBtn = document.getElementById("restartBtn");
const pauseBtn = document.getElementById("pauseBtn");

let timer = 60;
let mistakes = 0;
let isTyping = false;
let interval;
let currentQuote = "";
let isPaused = false;

// Load Quote
function loadQuote() {

    currentQuote = quotes[Math.floor(Math.random() * quotes.length)];

    quoteElement.innerHTML = "";

    currentQuote.split("").forEach(char => {

        const span = document.createElement("span");

        span.innerText = char;

        quoteElement.appendChild(span);
    });
}

// Start Timer
function startTimer() {

    interval = setInterval(() => {

        if (!isPaused) {

            if (timer > 0) {

                timer--;

                timeElement.innerText = timer;

                calculateWPM();

            } else {

                clearInterval(interval);

                inputElement.disabled = true;

                alert("Time Over!\n\nWPM: " + wpmElement.innerText);
            }
        }

    }, 1000);
}

// Calculate WPM
function calculateWPM() {

    const timePassed = 60 - timer;

    if (timePassed <= 0) {

        wpmElement.innerText = 0;

        return;
    }

    const wordsTyped = inputElement.value
        .trim()
        .split(/\s+/)
        .filter(word => word.length > 0).length;

    const wpm = Math.round((wordsTyped / timePassed) * 60);

    wpmElement.innerText = wpm;
}

// Typing Event
inputElement.addEventListener("input", () => {

    if (!isTyping) {

        startTimer();

        isTyping = true;
    }

    const quoteChars = quoteElement.querySelectorAll("span");

    const typedChars = inputElement.value.split("");

    mistakes = 0;

    quoteChars.forEach((char, index) => {

        if (typedChars[index] == null) {

            char.classList.remove("correct", "wrong");
        }

        else if (typedChars[index] === char.innerText) {

            char.classList.add("correct");

            char.classList.remove("wrong");
        }

        else {

            char.classList.add("wrong");

            char.classList.remove("correct");

            mistakes++;
        }
    });

    mistakesElement.innerText = mistakes;

    // Stop when paragraph completed
    if (inputElement.value === currentQuote) {

        clearInterval(interval);

        inputElement.disabled = true;

        calculateWPM();

        alert(
            "Paragraph Completed! 🎉\n\n" +
            "WPM: " + wpmElement.innerText +
            "\nMistakes: " + mistakes
        );
    }
});

// Pause Button
pauseBtn.addEventListener("click", () => {

    isPaused = !isPaused;

    if (isPaused) {

        pauseBtn.innerText = "Resume Timer";

        inputElement.disabled = true;

    } else {

        pauseBtn.innerText = "Pause Timer";

        inputElement.disabled = false;
    }
});

// Restart Button
restartBtn.addEventListener("click", () => {

    clearInterval(interval);

    timer = 60;

    mistakes = 0;

    isTyping = false;

    isPaused = false;

    timeElement.innerText = timer;

    mistakesElement.innerText = mistakes;

    wpmElement.innerText = 0;

    inputElement.value = "";

    inputElement.disabled = false;

    pauseBtn.innerText = "Pause Timer";

    loadQuote();
});

// Initial Load
loadQuote();