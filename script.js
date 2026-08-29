```javascript
const quizzes = [
    {
        title: "Countries of the World",
        category: "Geography",
        answers: ["united states", "canada", "mexico", "brazil", "argentina", "pakistan", "india", "china", "japan", "australia"]
    },
    {
        title: "World Capitals",
        category: "Geography",
        answers: ["islamabad", "london", "paris", "berlin", "tokyo", "beijing", "moscow", "cairo", "canberra", "ottawa"]
    },
    {
        title: "World Flags",
        category: "Geography",
        answers: ["pakistan", "india", "china", "japan", "canada", "brazil", "france", "germany", "italy", "turkey"]
    },
    {
        title: "Draw a World Map",
        category: "Maps & Borders",
        answers: ["pakistan", "india", "china", "afghanistan", "iran", "russia", "turkey", "france", "germany", "spain"]
    },
    {
        title: "Country Borders",
        category: "Maps & Borders",
        answers: ["pakistan india", "pakistan iran", "pakistan afghanistan", "india china", "china mongolia", "usa canada", "france spain", "germany france", "brazil argentina", "argentina chile"]
    },
    {
        title: "Countries by Population",
        category: "Geography",
        answers: ["india", "china", "united states", "indonesia", "pakistan", "nigeria", "brazil", "bangladesh", "russia", "mexico"]
    },
    {
        title: "Countries by Area",
        category: "Geography",
        answers: ["russia", "canada", "china", "united states", "brazil", "australia", "india", "argentina", "kazakhstan", "algeria"]
    },
    {
        title: "Asian Countries",
        category: "Geography",
        answers: ["pakistan", "india", "china", "japan", "nepal", "iran", "iraq", "bangladesh", "sri lanka", "thailand"]
    },
    {
        title: "European Countries",
        category: "Geography",
        answers: ["france", "germany", "italy", "spain", "portugal", "poland", "ukraine", "norway", "sweden", "finland"]
    },
    {
        title: "African Countries",
        category: "Geography",
        answers: ["egypt", "nigeria", "kenya", "ethiopia", "ghana", "morocco", "algeria", "tunisia", "libya", "south africa"]
    },
    {
        title: "North American Countries",
        category: "Geography",
        answers: ["canada", "united states", "mexico", "guatemala", "cuba", "jamaica", "panama", "haiti", "bahamas", "belize"]
    },
    {
        title: "South American Countries",
        category: "Geography",
        answers: ["brazil", "argentina", "chile", "peru", "colombia", "venezuela", "ecuador", "bolivia", "paraguay", "uruguay"]
    },
    {
        title: "Oceania Countries",
        category: "Geography",
        answers: ["australia", "new zealand", "fiji", "samoa", "tonga", "vanuatu", "palau", "nauru", "tuvalu", "kiribati"]
    },
    {
        title: "Middle Eastern Countries",
        category: "Geography",
        answers: ["saudi arabia", "iran", "iraq", "israel", "jordan", "lebanon", "syria", "oman", "qatar", "kuwait"]
    },
    {
        title: "Island Countries",
        category: "Geography",
        answers: ["japan", "iceland", "madagascar", "sri lanka", "maldives", "indonesia", "philippines", "fiji", "new zealand", "cuba"]
    },
    {
        title: "World Rivers",
        category: "Geography",
        answers: ["nile", "amazon", "yangtze", "mississippi", "ganges", "indus", "danube", "mekong", "volga", "congo"]
    },
    {
        title: "World Mountains",
        category: "Geography",
        answers: ["everest", "k2", "kilimanjaro", "elbrus", "denali", "aconcagua", "fuji", "mont blanc", "matterhorn", "nanga parbat"]
    },
    {
        title: "World Deserts",
        category: "Geography",
        answers: ["sahara", "gobi", "arabian desert", "kalahari", "atacama", "patagonian desert", "mojave", "sonoran", "thar", "great victoria desert"]
    },
    {
        title: "Oceans and Seas",
        category: "Geography",
        answers: ["pacific ocean", "atlantic ocean", "indian ocean", "arctic ocean", "southern ocean", "arabian sea", "mediterranean sea", "black sea", "red sea", "caribbean sea"]
    },
    {
        title: "US States",
        category: "United States",
        answers: ["california", "texas", "florida", "new york", "alaska", "hawaii", "ohio", "arizona", "nevada", "colorado"]
    },
    {
        title: "US State Capitals",
        category: "United States",
        answers: ["austin", "sacramento", "phoenix", "denver", "boston", "atlanta", "honolulu", "boise", "indianapolis", "juneau"]
    },
    {
        title: "European Capitals",
        category: "Geography",
        answers: ["london", "paris", "berlin", "rome", "madrid", "lisbon", "vienna", "warsaw", "athens", "oslo"]
    },
    {
        title: "Asian Capitals",
        category: "Geography",
        answers: ["islamabad", "new delhi", "beijing", "tokyo", "seoul", "bangkok", "tehran", "baghdad", "kathmandu", "dhaka"]
    },
    {
        title: "African Capitals",
        category: "Geography",
        answers: ["cairo", "nairobi", "abuja", "addis ababa", "accra", "rabat", "algiers", "tunis", "tripoli", "pretoria"]
    },
    {
        title: "South American Capitals",
        category: "Geography",
        answers: ["brasilia", "buenos aires", "santiago", "lima", "bogota", "quito", "caracas", "la paz", "asuncion", "montevideo"]
    },
    {
        title: "Famous World Landmarks",
        category: "General Knowledge",
        answers: ["eiffel tower", "great wall of china", "taj mahal", "statue of liberty", "colosseum", "machu picchu", "pyramids of giza", "big ben", "petra", "burj khalifa"]
    },
    {
        title: "Ancient Civilizations",
        category: "History",
        answers: ["egyptians", "romans", "greeks", "maya", "aztecs", "incas", "sumerians", "babylonians", "persians", "phoenicians"]
    },
    {
        title: "World History",
        category: "History",
        answers: ["roman empire", "ottoman empire", "mongol empire", "british empire", "ancient egypt", "ancient greece", "soviet union", "byzantine empire", "mughal empire", "inca empire"]
    },
    {
        title: "Famous Historical Leaders",
        category: "History",
        answers: ["alexander the great", "julius caesar", "napoleon", "genghis khan", "abraham lincoln", "nelson mandela", "george washington", "cleopatra", "cyrus the great", "saladin"]
    },
    {
        title: "Inventions and Discoveries",
        category: "Science",
        answers: ["telephone", "light bulb", "radio", "airplane", "internet", "printing press", "steam engine", "penicillin", "vaccination", "television"]
    },
    {
        title: "Science General Knowledge",
        category: "Science",
        answers: ["gravity", "atom", "oxygen", "water", "photosynthesis", "dna", "cell", "electricity", "evolution", "magnetism"]
    },
    {
        title: "Space and Planets",
        category: "Science",
        answers: ["mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune", "sun", "moon"]
    },
    {
        title: "Human Body",
        category: "Science",
        answers: ["heart", "brain", "lungs", "liver", "kidney", "stomach", "skin", "skeleton", "blood", "spine"]
    },
    {
        title: "Animals",
        category: "Science",
        answers: ["lion", "tiger", "elephant", "giraffe", "zebra", "panda", "kangaroo", "penguin", "dolphin", "cheetah"]
    },
    {
        title: "Football",
        category: "Sports",
        answers: ["goalkeeper", "striker", "midfielder", "defender", "penalty", "corner", "offside", "referee", "stadium", "football"]
    },
    {
        title: "FIFA World Cup",
        category: "Sports",
        answers: ["brazil", "germany", "italy", "argentina", "france", "uruguay", "england", "spain", "football", "world cup"]
    },
    {
        title: "Famous Footballers",
        category: "Sports",
        answers: ["lionel messi", "cristiano ronaldo", "pele", "diego maradona", "neymar", "zinedine zidane", "ronaldinho", "kylian mbappe", "mohamed salah", "sunil chhetri"]
    },
    {
        title: "Olympic Games",
        category: "Sports",
        answers: ["athletics", "swimming", "gymnastics", "boxing", "wrestling", "cycling", "rowing", "fencing", "judo", "archery"]
    },
    {
        title: "Movies",
        category: "Entertainment",
        answers: ["avatar", "titanic", "inception", "the godfather", "gladiator", "jaws", "rocky", "frozen", "jurassic park", "interstellar"]
    },
    {
        title: "TV Shows",
        category: "Entertainment",
        answers: ["friends", "breaking bad", "game of thrones", "the office", "sherlock", "stranger things", "the simpsons", "lost", "peaky blinders", "dark"]
    },
    {
        title: "Famous Musicians",
        category: "Music",
        answers: ["michael jackson", "elvis presley", "madonna", "freddie mercury", "bob dylan", "taylor swift", "beyonce", "eminem", "adele", "ed sheeran"]
    },
    {
        title: "General Knowledge",
        category: "General Knowledge",
        answers: ["earth", "pacific ocean", "william shakespeare", "blue", "seven", "leonardo da vinci", "gold", "oxygen", "moon", "everest"]
    },
    {
        title: "Pakistan Geography",
        category: "Pakistan",
        answers: ["islamabad", "karachi", "lahore", "peshawar", "quetta", "multan", "gilgit", "skardu", "gwadar", "faisalabad"]
    },
    {
        title: "Pakistan Provinces",
        category: "Pakistan",
        answers: ["punjab", "sindh", "balochistan", "khyber pakhtunkhwa", "gilgit baltistan", "azad kashmir"]
    },
    {
        title: "Pakistan Capitals and Cities",
        category: "Pakistan",
        answers: ["islamabad", "karachi", "lahore", "peshawar", "quetta", "multan", "faisalabad", "rawalpindi", "hyderabad", "sukkur"]
    },
    {
        title: "Pakistan History",
        category: "Pakistan",
        answers: ["1947", "muhammad ali jinnah", "allama iqbal", "lahore resolution", "independence", "14 august", "23 march", "minar e pakistan", "karachi", "pakistan"]
    },
    {
        title: "Pakistan Landmarks",
        category: "Pakistan",
        answers: ["minar e pakistan", "badshahi mosque", "faisal mosque", "mohenjo daro", "lahore fort", "hunza valley", "k2", "shalimar gardens", "makli necropolis", "margalla hills"]
    },
    {
        title: "Pakistan Rivers and Mountains",
        category: "Pakistan",
        answers: ["indus", "jhelum", "chenab", "ravi", "sutlej", "k2", "nanga parbat", "tirich mir", "rakaposhi", "salt range"]
    },
    {
        title: "Pakistan General Knowledge",
        category: "Pakistan",
        answers: ["islamabad", "pakistani rupee", "urdu", "muhammad ali jinnah", "allama iqbal", "indus river", "k2", "14 august 1947", "green and white", "karachi"]
    },
    {
        title: "Pakistan Symbols",
        category: "Pakistan",
        answers: ["crescent and star", "green", "white", "markhor", "jasmine", "chukar", "deodar", "urdu", "pakistan", "national flag"]
    }
];

const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const quizList = document.getElementById("quiz-list");
const searchInput = document.getElementById("search-input");

const quizTitle = document.getElementById("quiz-title");
const timeDisplay = document.getElementById("time");
const scoreDisplay = document.getElementById("score");
const totalDisplay = document.getElementById("total");
const answerInput = document.getElementById("answer-input");
const answerGrid = document.getElementById("answer-grid");
const message = document.getElementById("message");
const backButton = document.getElementById("back-button");

let currentQuiz = null;
let score = 0;
let timeLeft = 60;
let timerInterval = null;
let foundAnswers = [];

function displayQuizzes(list) {
    quizList.innerHTML = "";

    list.forEach((quiz) => {

        const card = document.createElement("div");
        card.className = "quiz-card";

        const title = document.createElement("h3");
        title.textContent = quiz.title;

        const info = document.createElement("p");
        info.textContent =
            quiz.category + " • " +
            quiz.answers.length + " answers";

        const button = document.createElement("button");
        button.className = "start-button";
        button.textContent = "START QUIZ";

        button.addEventListener("click", () => {
            startQuiz(quiz);
        });

        card.appendChild(title);
        card.appendChild(info);
        card.appendChild(button);

        quizList.appendChild(card);
    });
}

function startQuiz(quiz) {

    currentQuiz = quiz;

    score = 0;
    timeLeft = 60;
    foundAnswers = [];

    clearInterval(timerInterval);

    homeScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    quizTitle.textContent = quiz.title;
    scoreDisplay.textContent = "0";
    totalDisplay.textContent = quiz.answers.length;
    timeDisplay.textContent = "60";

    answerGrid.innerHTML = "";
    answerInput.value = "";
    answerInput.disabled = false;
    message.textContent = "";

    answerInput.focus();

    startTimer();
}

function startTimer() {

    timerInterval = setInterval(() => {

        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            answerInput.disabled = true;

            message.textContent =
                "Time's up! Your score is " +
                score +
                " / " +
                currentQuiz.answers.length;
        }

    }, 1000);
}

function checkAnswer() {

    if (!currentQuiz || answerInput.disabled) {
        return;
    }

    const userValue =
        answerInput.value.trim().toLowerCase();

    if (userValue === "") {
        return;
    }

    const correctAnswer = currentQuiz.answers.find(
        answer => answer.toLowerCase() === userValue
    );

    if (
        correctAnswer &&
        !foundAnswers.includes(correctAnswer.toLowerCase())
    ) {

        foundAnswers.push(correctAnswer.toLowerCase());

        score++;
        scoreDisplay.textContent = score;

        const item = document.createElement("div");

        item.className = "answer-item";
        item.textContent = correctAnswer.toUpperCase();

        answerGrid.appendChild(item);

        answerInput.value = "";

        message.textContent = "Correct!";

        if (score === currentQuiz.answers.length) {

            clearInterval(timerInterval);

            answerInput.disabled = true;

            message.textContent =
                "Congratulations! You got every answer!";
        }

    } else {

        message.textContent = "Try again!";
    }
}

answerInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        checkAnswer();
    }

});

searchInput.addEventListener("input", () => {

    const searchTerm =
        searchInput.value.trim().toLowerCase();

    const filtered = quizzes.filter(quiz =>
        quiz.title.toLowerCase().includes(searchTerm) ||
        quiz.category.toLowerCase().includes(searchTerm)
    );

    displayQuizzes(filtered);
});

backButton.addEventListener("click", () => {

    clearInterval(timerInterval);

    quizScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");

    answerInput.value = "";
    message.textContent = "";

    displayQuizzes(quizzes);
});

displayQuizzes(quizzes);
```
