// Variables
let userProfile = "";
let currentQuestion = 0;
let score = 0;
let level = '';

//Quiz questions
const questions = [
    {
        question: "You received a random link asking for your email, what do you do ?",
        options: ["Click on the link and provide your email", "Ignore the message and delete it", "Ask for details"],
        correct: 2
    },
    {
        question: "You receive an email from your bank asking for your account details, what do you do ?",
        options: ["Provide the details as requested", "Ignore the email and contact your bank directly", "Verify sender"],
        correct: 3
    },
    {
        question: "Choose the most secure password",
        options: ["yourname000", "P@ssw0rd!", "12345678"],
        correct: 2
    }
];

// Checklists
const checklists = {
    Student: {
        Beginner: ["Use strong passwords", "Be cautious of phishing emails", "Keep software updated", "Enable MFA"],
        Intermediate: ["Use a password manager", "Regularly back up data", "Avoid public Wi-Fi", "Update software regularly"],
        Advanced: ["Use a VPN", "Regularly review account activity", "Encrypt sensitive data", "Report suspicious emails"]
    },
    Employee: {
        Beginner: ["Use company-approved devices", "Be cautious of phishing emails", "Secure your workstation", "Follow company security policies"],
        Intermediate: ["Follow BYOD policy", "Attend security trainings", "Report suspicious activity", "Use secure communication channels"],
        Advanced: ["Implement multi-factor authentication", "Monitor data access logs", "Use a VPN for remote work", "Conduct regular security audits"]
    },
    Manager: {
        Beginner: ["Understand basic cybersecurity principles", "Promote security awareness among team", "Ensure software is updated", "Set strong passwords"],
        Intermediate: ["Implement security policies", "Conduct regular security training", "Monitor team's cybersecurity practices", "Encourage use of secure communication channels"],
        Advanced: ["Lead by example in cybersecurity practices", "Conduct regular security audits", "Implement multi-factor authentication", "Promote a culture of security within the team"]
    },
    Citizen: {
        Beginner: ["Use personal antivirus", "Be cautious of suspicious links", "Don't click on unknown links", "Don't share personal information online"],
        Intermediate: ["Enable 2FA", "Avoid phishing links", "Use secure networks", "obscure personal information on social media"],
        Advanced: ["Encrypt personal data", "Educate family/freinds", "Use encrypted communication apps", "secure home network"]
    }
};

//Tips
const tips = {
    Beginner: ["Use strong passwords that include a mix of letters, numbers, and symbols.", "Be cautious of phishing emails and avoid clicking on suspicious links.", "Keep your software and devices updated to protect against vulnerabilities.", "Enable multi-factor authentication (MFA) for an extra layer of security."],
    Intermediate: ["Use a password manager to generate and store complex passwords securely.", "Regularly back up important data to prevent loss from cyber attacks.", "Avoid using public Wi-Fi for sensitive transactions and use a VPN if necessary.", "Update your software regularly to patch security vulnerabilities."],
    Advanced: ["Use a VPN to encrypt your internet connection and protect your online privacy.", "Regularly review your account activity for any unauthorized access.", "Encrypt sensitive data to protect it from unauthorized access.", "Report any suspicious emails or activities to the appropriate authorities or IT department." ]
};

// Functions
// ================== START FLOW ==================
function startJourney() {
    document.getElementById("landingPage").style.display = "none";
    document.getElementById("profileScreen").style.display = "flex";
}

function setProfile(profile) {
    userProfile = profile;
    document.getElementById("profileScreen").style.display = "none";
    document.getElementById("quizScreen").style.display = "flex";
    startQuiz();
}

// ================== QUIZ ==================
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    updateProgress();
    showQuestion();
}

function showQuestion() {
    document.getElementById("question").textContent =
        questions[currentQuestion].question;

    const buttons = document.querySelectorAll(".option-btn");

    buttons.forEach((btn, index) => {
        btn.textContent = questions[currentQuestion].options[index];
        btn.style.backgroundColor = ""; // reset color
    });

    updateProgress();
}

document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".option-btn");

    buttons.forEach((btn, index) => {
        btn.addEventListener("click", () => {
            checkAnswer(index + 1); // لأن correct يبدأ من 1
        });
    });
});

function checkAnswer(selected) {

    if (selected === questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    updateProgress();

    if (currentQuestion < questions.length) {
        setTimeout(showQuestion, 400);
    } else {
        setTimeout(finishQuiz, 400);
    }
}

function updateProgress() {
    const percentage = (currentQuestion / questions.length) * 100;
    const bar = document.getElementById("progressBar");

    bar.style.width = percentage + "%";
    bar.textContent = Math.round(percentage) + "%";
}

// ================== FINISH QUIZ ==================
function finishQuiz() {

    document.getElementById("quizScreen").style.display = "none";

    if (score === questions.length) level = "Advanced";
    else if (score >= questions.length / 2) level = "Intermediate";
    else level = "Beginner";

    showChecklist();
}

function showChecklist() {
    document.getElementById('checklistScreen').style.display = 'flex';
    const listContainer = document.getElementById('checklist');
    listContainer.innerHTML = `<h3>Checklist for ${userProfile} - ${level}</h3>`;
    checklists[userProfile][level].forEach(item => {
        listContainer.innerHTML += `<li>${item}</li>`;
    });
}

function showTips() {
    document.getElementById('checklistScreen').style.display = 'none';
    document.getElementById('tipsScreen').style.display = 'flex';
    const tipsContainer = document.getElementById('tips');
    tipsContainer.innerHTML = `<h3>Tips for ${level} Level</h3>`;
    tips[level].forEach(t => tipsContainer.innerHTML += `<li>${t}</li>`);
}

function showBadge() {
    const tipsScreen = document.getElementById("tipsScreen");
    const badgeScreen = document.getElementById("badgeScreen");
    const badge = document.getElementById("badge");

    tipsScreen.style.display = "none";
    badgeScreen.style.display = "flex";

    let badgeClass = "";
    if (level === "Beginner") {
        badgeClass = "badge-beginner";
    } else if (level === "Intermediate") {
        badgeClass = "badge-intermediate"
    } else {
        badgeClass = "badge-advanced"
    }
    badge.innerHTML = `<h2>Congratulations!</h2>
    <div class="level-badge ${badgeClass}">
            🏅 ${level} Level
        </div>

        <p>You completed the Cyber Horizon Journey as a ${userProfile}.</p>
        <p>Your score: ${score}/${questions.length}</p>

        <button onclick="downloadCertificate()" class="download-btn">
            Download Certificate
        </button>

        <a href="Security-Awareness-Kit.pdf"
           download
           class="download-btn">
           Download Full Kit
        </a>`;
}

function downloadCertificate() {
    window.open("White Simple Certificate of Appreciation.pdf", "_blank");
}

