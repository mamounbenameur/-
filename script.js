document.addEventListener('DOMContentLoaded', () => {

    // --- State ---
    const stages = {
        LANDING: 'landing',
        QUIZ: 'quiz-screen',
        GAME: 'game-screen',
        FINAL: 'final-screen'
    };

    // --- Quiz Data ---
    const quizQuestions = [
        {
            q: "Be honest... why did you open this link?",
            options: [
                "My curiosity has trust issues 👀",
                "Thought it was homework 😅",
                "I sensed chaos and clicked immediately 💥",
                "Miss me? Yeah, thought so 😏😂"
            ],
            feedback: "I knew it. But we don't have much time! 🤫"
        },
        {
            q: "What should you ACTUALLY be doing right now?",
            options: [
                "Scrolling TikTok",
                "Studying Physique ⚛️",
                "using instaaaa",
                "Sleeeeeeping"
            ],
            feedback: "Physique is calling... but one more game first! 🃏"
        }
    ];

    let currentQIndex = 0;

    // --- Game Data ---
    // Memory Game Icons
    const emojis = ['⚛️', '🍎', '🔭', '⚡', '🧠', '💡'];
    // Duplicate to make pairs
    const gameCards = [...emojis, ...emojis];
    let flippedCards = [];
    let matchedPairs = 0;
    const totalPairs = emojis.length;

    // --- DOM Elements ---
    const startBtn = document.getElementById('start-btn');
    const optionsContainer = document.getElementById('options-container');
    const feedbackEl = document.getElementById('quiz-feedback');
    const questionText = document.getElementById('question-text');
    const memoryGrid = document.getElementById('memory-grid');

    // --- Navigation ---
    function switchScreen(fromId, toId) {
        const from = document.getElementById(fromId);
        const to = document.getElementById(toId);

        from.classList.remove('active');
        from.classList.add('hidden');

        setTimeout(() => {
            to.classList.remove('hidden');
            void to.offsetWidth; // Reflow
            to.classList.add('active');
        }, 500);
    }

    // --- Init ---
    startBtn.addEventListener('click', () => {
        switchScreen(stages.LANDING, stages.QUIZ);
        loadQuestion(0);
    });

    // --- Quiz Logic ---
    function loadQuestion(index) {
        if (index >= quizQuestions.length) {
            switchScreen(stages.QUIZ, stages.GAME);
            initGame();
            return;
        }

        const data = quizQuestions[index];
        questionText.innerText = data.q;
        feedbackEl.innerText = "";
        optionsContainer.innerHTML = "";

        data.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'btn-option';
            btn.innerText = opt;
            btn.onclick = () => handleAnswer(index);
            optionsContainer.appendChild(btn);
        });
    }

    function handleAnswer(index) {
        // Disable buttons
        const btns = document.querySelectorAll('.btn-option');
        btns.forEach(b => b.style.pointerEvents = 'none');

        feedbackEl.innerText = quizQuestions[index].feedback;

        setTimeout(() => {
            currentQIndex++;
            loadQuestion(currentQIndex);
        }, 1500);
    }

    // --- Memory Game Logic ---
    function initGame() {
        // Shuffle
        gameCards.sort(() => 0.5 - Math.random());

        memoryGrid.innerHTML = "";
        flippedCards = [];
        matchedPairs = 0;

        gameCards.forEach((emoji, index) => {
            const card = document.createElement('div');
            card.className = 'card-item';
            card.dataset.value = emoji;
            card.dataset.id = index;

            // Front (hidden)
            const content = document.createElement('div');
            content.className = 'icon';
            content.innerText = emoji;
            card.appendChild(content);

            card.addEventListener('click', () => flipCard(card));
            memoryGrid.appendChild(card);
        });
    }

    function flipCard(card) {
        // Prevent clicking handled/flipped cards
        if (card.classList.contains('flipped') || flippedCards.length === 2) return;

        card.classList.add('flipped');
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            checkMatch();
        }
    }

    function checkMatch() {
        const [card1, card2] = flippedCards;
        const match = card1.dataset.value === card2.dataset.value;

        if (match) {
            matchedPairs++;
            flippedCards = [];
            if (matchedPairs === totalPairs) {
                setTimeout(() => {
                    switchScreen(stages.GAME, stages.FINAL);
                }, 1000);
            }
        } else {
            // No match, unflip after delay
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                flippedCards = [];
            }, 800);
        }
    }

});
