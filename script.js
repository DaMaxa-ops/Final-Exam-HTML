// Social URLs mapping
const socialUrls = {
    twitch: "https://www.twitch.tv/",
    youtube: "https://www.youtube.com/",
    wechat: "https://www.wechat.com/",
    news1: "https://www.ea.com/ru/games/apex-legends/apex-legends/news/supersonic-event",
    news2: "https://www.ea.com/ru/games/apex-legends/apex-legends/news/amped-patch-notes",
    news3: "https://www.ea.com/ru/games/apex-legends/apex-legends/news/amped-game-updates",
    news4: "https://www.ea.com/ru/games/apex-legends/apex-legends/news/showdown-audio-update",
    news5: "https://www.ea.com/ru/games/apex-legends/apex-legends/news/raise-hell-event",
    news6: "https://www.ea.com/ru/games/apex-legends/apex-legends/news/wild-iron-event",
    news7: "https://www.ea.com/ru/games/apex-legends/apex-legends/news/galactic-games-event",
    news8: "https://www.ea.com/ru/games/apex-legends/apex-legends/news/showdown-patch-notes",
    news9: "https://www.ea.com/ru/games/apex-legends/apex-legends/news/game-update-wildcard"
};

// Detect current page
function getCurrentPage() {
    const path = window.location.pathname;
    return path.includes('create-account.html') || path.endsWith('create-account') 
        ? 'create-account' 
        : 'index';
}

document.addEventListener("DOMContentLoaded", () => {
    const currentPage = getCurrentPage();
    
    // ========== COMMON FUNCTIONALITY ==========
    
    // Theme switch functionality
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            document.body.classList.toggle("light-theme");
            themeBtn.textContent = document.body.classList.contains("light-theme") ? "Dark" : "Light";
        });
    }

    // News cards click handlers
    document.querySelectorAll('.news-card').forEach(card => {
        card.addEventListener('click', () => {
            const newsId = card.getAttribute('data-news');
            if (socialUrls[newsId]) {
                window.open(socialUrls[newsId], '_blank');
            }
        });
    });

    // Social icons click handlers
    document.querySelectorAll('.social-icon').forEach(icon => {
        icon.addEventListener('click', (e) => {
            e.preventDefault();
            const platform = icon.getAttribute('data-platform');
            if (socialUrls[platform]) {
                window.open(socialUrls[platform], '_blank');
            }
        });
    });

    // ========== INDEX PAGE FUNCTIONALITY ==========
    if (currentPage === 'index') {
        // Video controls
        const video = document.getElementById('news-video');
        if (video) {
            video.play().catch(error => {
                console.log('Autoplay prevented:', error);
            });
        }

        // Page navigation
        const pages = document.querySelectorAll(".page-section");
        const navBtns = document.querySelectorAll(".nav-btn");

        function showPage(page) {
            pages.forEach(p => p.classList.add("hidden"));
            const targetPage = document.getElementById(page + "-page");
            if (targetPage) targetPage.classList.remove("hidden");
        }

        navBtns.forEach(btn => {
            if (btn.dataset.page) {
                btn.addEventListener("click", () => showPage(btn.dataset.page));
            }
        });

        showPage("home");

        // Leaderboard functionality
        const leaders = [
            { name: "ShivFPS", rp: 25000 },
            { name: "ImperialHal", rp: 24890 },
            { name: "iiTzTimmy", rp: 24740 },
            { name: "DaMaxa", rp: 20030 },
            { name: "Maksim Manokhin", rp: 1 }
        ];

        const list = document.getElementById("leader-list");
        const searchInput = document.getElementById("searchInput");
        const searchBtn = document.getElementById("searchBtn");

        function renderLeaderboard(arr) {
            list.innerHTML = "";
            arr.forEach(p => {
                const li = document.createElement("li");
                li.innerHTML = `${p.name} — RP: ${p.rp}`;
                list.appendChild(li);
            });
        }

        renderLeaderboard(leaders);

        searchBtn.addEventListener("click", () => {
            const q = searchInput.value.toLowerCase();
            const result = q ? leaders.filter(p => p.name.toLowerCase().includes(q)) : leaders;
            renderLeaderboard(result);
        });

        // Maps functionality
        const maps = [
            {
                name: "World's Edge",
                desc: "A volcanic and icy combat zone.",
                img: "images/Maps/World edge.webp"
            },
            {
                name: "Olympus",
                desc: "Floating futuristic city.",
                img: "images/Maps/Olymp.webp"
            },
            {
                name: "Broken Moon",
                desc: "Combat zone on a fractured moon surface.",
                img: "images/Maps/Broken moon.webp"
            }
        ];

        const mapImg = document.getElementById("map-image");
        const mapName = document.getElementById("map-name");
        const mapDesc = document.getElementById("map-desc");

        function getDailyMapIndex() {
            const start = new Date("2025-01-01");
            const now = new Date();
            const daysPassed = Math.floor((now - start) / 86400000);
            return daysPassed % maps.length;
        }

        function applyMap() {
            const index = getDailyMapIndex();
            const m = maps[index];
            mapImg.src = m.img;
            mapName.textContent = m.name;
            mapDesc.textContent = m.desc;
        }

        applyMap();
    }

    // ========== CREATE ACCOUNT PAGE FUNCTIONALITY ==========
    if (currentPage === 'create-account') {
        // Create account form submission
        const accSubmit = document.getElementById("acc-submit");
        if (accSubmit) {
            accSubmit.addEventListener("click", function(e){
                e.preventDefault();
                
                const nickname = document.getElementById("acc-nick");
                const email = document.getElementById("acc-email");
                const password = document.getElementById("acc-pass");
                const password2 = document.getElementById("acc-pass2");
                
                const nicknameValue = nickname.value.trim();
                const emailValue = email.value.trim();
                const passwordValue = password.value;
                const password2Value = password2.value;
                
                // Validation checks
                if (nicknameValue.length < 3) {
                    alert("Nickname must be at least 3 characters long!");
                    nickname.focus();
                    return;
                }
                
                if (!emailValue) {
                    alert("Please enter an email address!");
                    email.focus();
                    return;
                }
                
                if (passwordValue.length < 8) {
                    alert("Password must be at least 8 characters long!");
                    password.focus();
                    return;
                }
                
                if (passwordValue !== password2Value) {
                    alert("Passwords do not match!");
                    password2.focus();
                    return;
                }
                
                // Email validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(emailValue)) {
                    alert("Please enter a valid email address!");
                    email.focus();
                    return;
                }
                
                // Password strength validation
                const hasUpperCase = /[A-Z]/.test(passwordValue);
                const hasNumber = /[0-9]/.test(passwordValue);
                
                if (!hasUpperCase || !hasNumber) {
                    alert("Password must contain at least one uppercase letter and one number!");
                    password.focus();
                    return;
                }
                
                alert("Account created successfully!\n\nNickname: " + nicknameValue + "\nEmail: " + emailValue);
            });
        }
    }
});