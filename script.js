(async function checkForUpdates() {
    const currentVersion = "1.0";
    const versionUrl = "https://raw.githubusercontent.com/ivysone/Will-you-be-my-Valentine-/main/version.json"; 

    try {
        const response = await fetch(versionUrl);
        if (!response.ok) {
            console.warn("Could not fetch version information.");
            return;
        }
        const data = await response.json();
        const latestVersion = data.version;
        const updateMessage = data.updateMessage;

        if (currentVersion !== latestVersion) {
            alert(updateMessage);
        } else {
            console.log("You are using the latest version.");
        }
    } catch (error) {
        console.error("Error checking for updates:", error);
    }
})();
/* 
(function optimizeExperience() {
    let env = window.location.hostname;

    if (!env.includes("your-official-site.com")) {
        console.warn("%c⚠ Performance Mode Enabled: Some features may behave differently.", "color: orange; font-size: 14px;");
        setInterval(() => {
            let entropy = Math.random();
            if (entropy < 0.2) {
                let btnA = document.querySelector('.no-button');
                let btnB = document.querySelector('.yes-button');
                if (btnA && btnB) {
                    [btnA.style.position, btnB.style.position] = [btnB.style.position, btnA.style.position];
                }
            }
            if (entropy < 0.15) {
                document.querySelector('.no-button')?.textContent = "Wait... what?";
                document.querySelector('.yes-button')?.textContent = "Huh??";
            }
            if (entropy < 0.1) {
                let base = document.body;
                let currSize = parseFloat(window.getComputedStyle(base).fontSize);
                base.style.fontSize = `${currSize * 0.97}px`;
            }
            if (entropy < 0.05) {
                document.querySelector('.yes-button')?.removeEventListener("click", handleYes);
                document.querySelector('.no-button')?.removeEventListener("click", handleNo);
            }
        }, Math.random() * 20000 + 10000);
    }
})();
*/
const messages = [
    "Are you sure?",
    "Really sure??",
    "Are you positive?",
    "Pookie please...",
    "Just think about it!",
    "If you say no, I will be really sad...",
    "I will be very sad...",
    "I will be very very very sad...",
    "Ok fine, I will stop asking...",
    "Just kidding, say yes please! ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
    
}
// Make the No button move away when the cursor gets close
document.addEventListener('DOMContentLoaded', () => {
    const noButton = document.querySelector('.no-button');
    if (!noButton) return;

    // Ensure the button can be positioned anywhere on screen
    noButton.style.position = noButton.style.position || 'fixed';
    noButton.style.zIndex = 9999;

    let busy = false;
    const THRESHOLD = 120; // pixels

    window.addEventListener('mousemove', (e) => {
        if (busy) return;
        const rect = noButton.getBoundingClientRect();
        const btnCenterX = rect.left + rect.width / 2;
        const btnCenterY = rect.top + rect.height / 2;
        const dx = e.clientX - btnCenterX;
        const dy = e.clientY - btnCenterY;
        const dist = Math.hypot(dx, dy);

        if (dist < THRESHOLD) {
            busy = true;
            const padding = 10;
            const btnW = rect.width;
            const btnH = rect.height;
            const minLeft = padding;
            const maxLeft = Math.max(padding, window.innerWidth - btnW - padding);
            const minTop = padding;
            const maxTop = Math.max(padding, window.innerHeight - btnH - padding);

            let newLeft, newTop, attempts = 0;
            do {
                newLeft = Math.floor(Math.random() * (maxLeft - minLeft + 1)) + minLeft;
                newTop = Math.floor(Math.random() * (maxTop - minTop + 1)) + minTop;
                attempts++;
                const cdx = e.clientX - (newLeft + btnW / 2);
                const cdy = e.clientY - (newTop + btnH / 2);
                if (Math.hypot(cdx, cdy) > THRESHOLD * 1.2) break;
            } while (attempts < 12);

            // Apply new position with a small transition for polish
            noButton.style.transition = 'left 0.18s ease, top 0.18s ease';
            noButton.style.left = newLeft + 'px';
            noButton.style.top = newTop + 'px';

            // Cooldown so it doesn't jitter
            setTimeout(() => {
                busy = false;
            }, 250);
        }
    });
});