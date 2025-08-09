// Question Generation Templates
const questionTemplates = [
    {
        category: "food",
        questions: [
            "What's your sibling's favorite comfort food?",
            "Which snack does your sibling secretly hoard?",
            "What's the first thing your sibling eats when hungry?",
            "Which cuisine does your sibling crave most?",
            "What's your sibling's guilty food pleasure?"
        ],
        answerSets: [
            [
                { text: "Mom's homemade dal and rice", points: 10 },
                { text: "Pizza and ice cream", points: 7 },
                { text: "Street food like chaat", points: 8 },
                { text: "Chocolate and cookies", points: 6 }
            ],
            [
                { text: "Chips and namkeen", points: 9 },
                { text: "Sweets and mithai", points: 10 },
                { text: "Fruits and nuts", points: 6 },
                { text: "Instant noodles", points: 8 }
            ],
            [
                { text: "Leftover curry with bread", points: 10 },
                { text: "Quick sandwich", points: 7 },
                { text: "Cereal or oats", points: 6 },
                { text: "Anything from the fridge", points: 8 }
            ]
        ]
    },
    {
        category: "entertainment",
        questions: [
            "Which movie genre does your sibling secretly love?",
            "What's your sibling's favorite way to spend weekends?",
            "Which type of content does your sibling binge-watch?",
            "What's your sibling's go-to entertainment when bored?",
            "Which social media platform is your sibling most addicted to?"
        ],
        answerSets: [
            [
                { text: "Romantic comedies", points: 8 },
                { text: "Horror movies", points: 6 },
                { text: "Action thrillers", points: 7 },
                { text: "Animated films", points: 10 }
            ],
            [
                { text: "Sleeping until noon", points: 9 },
                { text: "Hanging out with friends", points: 8 },
                { text: "Watching Netflix all day", points: 10 },
                { text: "Playing games", points: 7 }
            ],
            [
                { text: "Instagram reels and stories", points: 10 },
                { text: "YouTube videos", points: 8 },
                { text: "WhatsApp status and chats", points: 9 },
                { text: "TikTok and short videos", points: 7 }
            ]
        ]
    },
    {
        category: "personality",
        questions: [
            "What's your sibling's biggest fear?",
            "How does your sibling act when they're angry?",
            "What's your sibling's biggest weakness?",
            "How does your sibling handle compliments?",
            "What's your sibling's reaction to surprises?"
        ],
        answerSets: [
            [
                { text: "Cockroaches and lizards", points: 9 },
                { text: "Being alone in the dark", points: 7 },
                { text: "Heights and roller coasters", points: 8 },
                { text: "Running out of phone battery", points: 10 }
            ],
            [
                { text: "Silent treatment for hours", points: 10 },
                { text: "Dramatic outbursts", points: 7 },
                { text: "Passive-aggressive comments", points: 8 },
                { text: "Immediately forgives and forgets", points: 6 }
            ],
            [
                { text: "Can't resist buying unnecessary things", points: 8 },
                { text: "Procrastinates until the last minute", points: 10 },
                { text: "Gets emotional during movies", points: 7 },
                { text: "Eats the last piece of everything", points: 9 }
            ]
        ]
    },
    {
        category: "dreams",
        questions: [
            "What's your sibling's dream vacation destination?",
            "What would your sibling do if they won the lottery?",
            "What's your sibling's biggest life goal?",
            "Which superpower would your sibling choose?",
            "What's your sibling's idea of a perfect day?"
        ],
        answerSets: [
            [
                { text: "A peaceful mountain retreat", points: 8 },
                { text: "Exploring European cities", points: 9 },
                { text: "Beach resort with water sports", points: 7 },
                { text: "Adventure camping in the wilderness", points: 6 }
            ],
            [
                { text: "Buy a house for the family", points: 10 },
                { text: "Travel the world immediately", points: 7 },
                { text: "Invest everything wisely", points: 8 },
                { text: "Throw the biggest party ever", points: 6 }
            ],
            [
                { text: "Making parents proud", points: 10 },
                { text: "Becoming financially independent", points: 8 },
                { text: "Finding true love", points: 7 },
                { text: "Traveling to every country", points: 6 }
            ]
        ]
    },
    {
        category: "habits",
        questions: [
            "What's your sibling's secret talent?",
            "What's your sibling's morning routine like?",
            "How does your sibling deal with stress?",
            "What's your sibling's shopping habit?",
            "How does your sibling make important decisions?"
        ],
        answerSets: [
            [
                { text: "Can mimic anyone's voice perfectly", points: 9 },
                { text: "Makes amazing midnight snacks", points: 10 },
                { text: "Remembers every family gossip detail", points: 8 },
                { text: "Can solve any technical problem", points: 7 }
            ],
            [
                { text: "Struggles to wake up early", points: 10 },
                { text: "Has a perfect routine", points: 6 },
                { text: "Rushes everything last minute", points: 8 },
                { text: "Checks phone first thing", points: 9 }
            ],
            [
                { text: "Talks to friends or family", points: 9 },
                { text: "Listens to music", points: 8 },
                { text: "Eats comfort food", points: 10 },
                { text: "Goes for a walk", points: 7 }
            ]
        ]
    }
];

// Function to generate random questions
function generateRandomQuestions(count = 10) {
    const generatedQuestions = [];
    const usedQuestions = new Set();
    
    while (generatedQuestions.length < count && generatedQuestions.length < 25) {
        // Pick a random category
        const randomCategory = questionTemplates[Math.floor(Math.random() * questionTemplates.length)];
        
        // Pick a random question from that category
        const randomQuestionIndex = Math.floor(Math.random() * randomCategory.questions.length);
        const question = randomCategory.questions[randomQuestionIndex];
        
        // Avoid duplicate questions
        if (usedQuestions.has(question)) continue;
        usedQuestions.add(question);
        
        // Pick a random answer set from that category
        const randomAnswerSet = randomCategory.answerSets[Math.floor(Math.random() * randomCategory.answerSets.length)];
        
        generatedQuestions.push({
            question: question,
            answers: shuffleArray([...randomAnswerSet])
        });
    }
    
    return generatedQuestions;
}

// Sibling Dares
const siblingDares = [
    "Send them a funny selfie right now! 📸",
    "Make them their favorite chai today ☕",
    "Let them win the next argument 😄",
    "Give them a surprise hug when you see them 🤗",
    "Share your favorite snack with them 🍿",
    "Write them a silly thank you note 📝",
    "Do their favorite dance move together 💃",
    "Watch their favorite movie with them 🎬",
    "Cook something special for them 🍳",
    "Plan a surprise outing together 🎯"
];

// Game State
let currentQuestionIndex = 0;
let totalScore = 0;
let maxPossibleScore = 0;
let musicPlaying = false;
let shuffledQuestions = [];

// Utility function to shuffle array
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// DOM Elements
const sections = {
    landing: document.getElementById('landing'),
    quiz: document.getElementById('quiz'),
    results: document.getElementById('results')
};

// Fun interactive functions
function createMagicalParticles(element) {
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'magical-particles';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 2 + 's';
            element.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 3000);
        }, i * 100);
    }
}

function addFloatingHearts(container) {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.innerHTML = ['💖', '💝', '💕', '🧡', '💛'][Math.floor(Math.random() * 5)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 2 + 's';
            container.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 4000);
        }, i * 200);
    }
}

function addBounceEffect(element) {
    element.classList.add('bounce-element');
    setTimeout(() => {
        element.classList.remove('bounce-element');
    }, 2000);
}

function addShakeEffect(element) {
    element.classList.add('shake-element');
    setTimeout(() => {
        element.classList.remove('shake-element');
    }, 800);
}

const elements = {
    startBtn: document.getElementById('startQuiz'),
    musicToggle: document.getElementById('musicToggle'),
    backgroundMusic: document.getElementById('backgroundMusic'),
    currentQuestion: document.getElementById('currentQuestion'),
    totalQuestions: document.getElementById('totalQuestions'),
    progressFill: document.getElementById('progressFill'),
    questionText: document.getElementById('questionText'),
    answersContainer: document.getElementById('answersContainer'),
    scoreDisplay: document.getElementById('scoreDisplay'),
    compatibilityTitle: document.getElementById('compatibilityTitle'),
    greetingMessage: document.getElementById('greetingMessage'),
    siblingDare: document.getElementById('siblingDare'),
    retakeQuiz: document.getElementById('retakeQuiz'),
    shareResult: document.getElementById('shareResult'),
    confettiContainer: document.getElementById('confetti-container')
};

// Max possible score will be calculated dynamically when quiz starts

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    checkStoredResult();
});

function initializeApp() {
    elements.totalQuestions.textContent = "10"; // Always 10 questions
    
    // Set initial music volume
    elements.backgroundMusic.volume = 0.3;
    
    // Create a simple background music using Web Audio API
    createBackgroundMusic();
}

function createBackgroundMusic() {
    // Create a simple festive melody using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    function playNote(frequency, duration, startTime) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, startTime);
        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(0.1, startTime + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
        
        oscillator.start(startTime);
        oscillator.stop(startTime + duration);
    }
    
    function playMelody() {
        if (!musicPlaying) return;
        
        const notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50]; // C major scale
        const melody = [0, 2, 4, 2, 0, 4, 2, 0]; // Simple melody pattern
        const currentTime = audioContext.currentTime;
        
        melody.forEach((noteIndex, i) => {
            playNote(notes[noteIndex], 0.5, currentTime + i * 0.6);
        });
        
        // Schedule next melody
        setTimeout(playMelody, 5000);
    }
    
    // Store the play function for use with music toggle
    elements.backgroundMusic.playMelody = playMelody;
}

function setupEventListeners() {
    elements.startBtn.addEventListener('click', () => {
        addBounceEffect(elements.startBtn);
        createMagicalParticles(elements.startBtn);
        setTimeout(startQuiz, 300);
    });
    
    elements.musicToggle.addEventListener('click', () => {
        addShakeEffect(elements.musicToggle);
        toggleMusic();
    });
    
    elements.retakeQuiz.addEventListener('click', () => {
        addBounceEffect(elements.retakeQuiz);
        setTimeout(restartQuiz, 200);
    });
    
    elements.shareResult.addEventListener('click', () => {
        addBounceEffect(elements.shareResult);
        createMagicalParticles(elements.shareResult);
        setTimeout(shareResult, 200);
    });
    
    // Add hover effects to decorative elements
    document.querySelectorAll('.decoration').forEach(decoration => {
        decoration.addEventListener('click', () => {
            addBounceEffect(decoration);
            createMagicalParticles(decoration);
        });
    });
}

function toggleMusic() {
    musicPlaying = !musicPlaying;
    
    if (musicPlaying) {
        elements.musicToggle.classList.add('playing');
        elements.musicToggle.innerHTML = '<i class="fas fa-music"></i>';
        
        // Start the melody
        if (elements.backgroundMusic.playMelody) {
            elements.backgroundMusic.playMelody();
        }
    } else {
        elements.musicToggle.classList.remove('playing');
        elements.musicToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
    }
}

function startQuiz() {
    // Reset quiz state
    currentQuestionIndex = 0;
    totalScore = 0;
    
    // Generate fresh random questions for this session
    shuffledQuestions = generateRandomQuestions(10);
    
    // Calculate max possible score based on generated questions
    maxPossibleScore = shuffledQuestions.reduce((total, question) => {
        const maxQuestionScore = Math.max(...question.answers.map(answer => answer.points));
        return total + maxQuestionScore;
    }, 0);
    
    // Switch to quiz section
    switchSection('quiz');
    
    // Load first question
    loadQuestion();
}

function switchSection(targetSection) {
    // Hide all sections
    Object.keys(sections).forEach(key => {
        sections[key].classList.remove('active');
    });
    
    // Show target section with animation
    setTimeout(() => {
        sections[targetSection].classList.add('active');
    }, 300);
}

function loadQuestion() {
    if (currentQuestionIndex >= shuffledQuestions.length) {
        showResults();
        return;
    }
    
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    
    // Update progress
    elements.currentQuestion.textContent = currentQuestionIndex + 1;
    const progressPercentage = ((currentQuestionIndex + 1) / shuffledQuestions.length) * 100;
    elements.progressFill.style.width = progressPercentage + '%';
    
    // Load question text
    elements.questionText.textContent = currentQuestion.question;
    
    // Clear previous answers
    elements.answersContainer.innerHTML = '';
    
    // Create answer buttons
    currentQuestion.answers.forEach((answer, index) => {
        const answerBtn = document.createElement('button');
        answerBtn.className = 'answer-btn';
        answerBtn.textContent = answer.text;
        answerBtn.addEventListener('click', () => selectAnswer(answer.points, answerBtn));
        elements.answersContainer.appendChild(answerBtn);
    });
}

function selectAnswer(points, buttonElement) {
    // Add points to total score
    totalScore += points;
    
    // Visual feedback with fun effects
    buttonElement.classList.add('selected');
    addBounceEffect(buttonElement);
    createMagicalParticles(buttonElement);
    
    // Disable all answer buttons
    const allAnswerBtns = elements.answersContainer.querySelectorAll('.answer-btn');
    allAnswerBtns.forEach(btn => {
        btn.disabled = true;
        btn.style.cursor = 'not-allowed';
        if (btn !== buttonElement) {
            btn.style.opacity = '0.5';
        }
    });
    
    // Move to next question after a short delay
    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 1500);
}

function showResults() {
    // Calculate compatibility percentage
    const compatibilityPercentage = Math.round((totalScore / maxPossibleScore) * 100);
    
    // Store result in localStorage
    localStorage.setItem('rakhiCompatibilityScore', compatibilityPercentage);
    
    // Switch to results section
    switchSection('results');
    
    // Add fun effects to results
    setTimeout(() => {
        addFloatingHearts(elements.confettiContainer);
        createMagicalParticles(sections.results);
    }, 500);
    
    // Animate score counter
    animateScore(compatibilityPercentage);
    
    // Show compatibility title with bounce effect
    showCompatibilityTitle(compatibilityPercentage);
    
    // Show greeting message
    showGreetingMessage();
    
    // Show random sibling dare
    showSiblingDare();
    
    // Create confetti effect
    createConfetti();
}

function animateScore(targetScore) {
    let currentScore = 0;
    const increment = targetScore / 50; // Animate over 50 steps
    const duration = 2000; // 2 seconds
    const stepTime = duration / 50;
    
    const scoreAnimation = setInterval(() => {
        currentScore += increment;
        if (currentScore >= targetScore) {
            currentScore = targetScore;
            clearInterval(scoreAnimation);
        }
        elements.scoreDisplay.textContent = Math.round(currentScore);
    }, stepTime);
}

function showCompatibilityTitle(score) {
    let title = '';
    let color = '';
    
    if (score >= 80) {
        title = "Partners in Crime 💥";
        color = "#ff6b6b";
    } else if (score >= 50) {
        title = "Sibling Frenemies 😂";
        color = "#feca57";
    } else {
        title = "Sweet & Salty Duo 🍭";
        color = "#ff9ff3";
    }
    
    elements.compatibilityTitle.textContent = title;
    elements.compatibilityTitle.style.color = color;
}

function showGreetingMessage() {
    const greetings = [
        "🎭 May your sibling bond grow stronger this Raksha Bandhan! 🎭",
        "🌟 Wishing you both endless laughter and memories! 🌟",
        "💝 Here's to the beautiful chaos of siblinghood! 💝",
        "🎨 May your rakhi always remind you of this special bond! 🎨",
        "🍬 Sweet memories and sweeter fights ahead! 🍬"
    ];
    
    const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
    elements.greetingMessage.textContent = randomGreeting;
}

function showSiblingDare() {
    const randomDare = siblingDares[Math.floor(Math.random() * siblingDares.length)];
    elements.siblingDare.innerHTML = `<strong>Sibling Dare:</strong> ${randomDare}`;
}

function createConfetti() {
    const colors = ['#ff6b6b', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 2 + 's';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            
            elements.confettiContainer.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 5000);
        }, i * 100);
    }
}

function restartQuiz() {
    // Clear stored result
    localStorage.removeItem('rakhiCompatibilityScore');
    
    // Reset to landing page
    switchSection('landing');
    
    // Clear confetti
    elements.confettiContainer.innerHTML = '';
}

function shareResult() {
    const score = localStorage.getItem('rakhiCompatibilityScore') || '0';
    
    // Get the deployed URL - check if we're on a replit.app domain or use current location
    const deployedUrl = window.location.hostname.includes('replit.app') 
        ? window.location.href 
        : `https://${window.location.hostname.split('.')[0]}.replit.app`;
    
    const shareText = `🎭 I just took the Rakhi Compatibility Test and scored ${score}%! Find out how well you know your sibling too! 

Try it yourself: https://rakhimatch.netlify.app/

#RakshaBindhan #SiblingLove #RakhiTest`;
    
    // Check if Web Share API is supported
    if (navigator.share) {
        navigator.share({
            title: 'Rakhi Compatibility Test',
            text: shareText,
            url: https://rakhimatch.netlify.app
        }).catch((error) => {
            console.log('Error sharing:', error);
            fallbackShare(shareText);
        });
    } else {
        fallbackShare(shareText);
    }
}

function fallbackShare(text) {
    // Fallback: Copy to clipboard
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showShareFeedback('Result copied to clipboard!');
        }).catch(() => {
            showShareFeedback('Unable to share. Please copy manually.');
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showShareFeedback('Result copied to clipboard!');
        } catch (err) {
            showShareFeedback('Unable to share. Please copy manually.');
        }
        document.body.removeChild(textArea);
    }
}

function showShareFeedback(message) {
    // Create temporary feedback element
    const feedback = document.createElement('div');
    feedback.textContent = message;
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(45deg, #ff6b6b, #feca57);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: 600;
        z-index: 10000;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    `;
    
    document.body.appendChild(feedback);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (feedback.parentNode) {
            feedback.parentNode.removeChild(feedback);
        }
    }, 3000);
}

function checkStoredResult() {
    // Check if there's a stored result and ask user if they want to see it
    const storedScore = localStorage.getItem('rakhiCompatibilityScore');
    if (storedScore) {
        // Could implement a "View Last Result" button here if needed
        console.log('Previous score found:', storedScore);
    }
}

// Handle visibility change to pause/resume music
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        musicPlaying = false;
        elements.musicToggle.classList.remove('playing');
    }
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (sections.quiz.classList.contains('active') || sections.results.classList.contains('active')) {
            restartQuiz();
        }
    }
    
    // Number keys for answer selection
    if (sections.quiz.classList.contains('active') && e.key >= '1' && e.key <= '4') {
        const answerIndex = parseInt(e.key) - 1;
        const answerBtns = elements.answersContainer.querySelectorAll('.answer-btn');
        if (answerBtns[answerIndex] && !answerBtns[answerIndex].disabled) {
            answerBtns[answerIndex].click();
        }
    }
});

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Prevent context menu on mobile for better UX
document.addEventListener('contextmenu', (e) => {
    if (window.innerWidth <= 768) {
        e.preventDefault();
    }
});

// Add touch feedback for mobile
if ('ontouchstart' in window) {
    document.addEventListener('touchstart', () => {}, {passive: true});
}

console.log('🎭 Rakhi Compatibility Test loaded successfully! 🎭');
