const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const quoteCountElement = document.getElementById("quote-count");
const favoriteStatusElement = document.getElementById("favorite-status");
const generateButton = document.getElementById("generate-btn");
const darkModeButton = document.getElementById("dark-mode-btn");
const darkModeLabel = document.getElementById("dark-mode-label");

const INITIAL_QUOTE_TEXT = "Click the button below to get inspired.";
const LOADING_QUOTE_TEXT = "Loading inspirational quote...";
const ERROR_QUOTE_TEXT = "Unable to load quote. Please try again.";

let count = Number.parseInt(localStorage.getItem("quoteCount"), 10);
if (Number.isNaN(count) || count < 0) {
    count = 0;
}
quoteCountElement.innerText = count;

let toastTimeoutId = null;

function setLoadingState(isLoading) {
    if (generateButton) {
        generateButton.disabled = isLoading;
        generateButton.classList.toggle("is-loading", isLoading);
    }
    quoteElement.classList.toggle("is-updating", isLoading);
}

function updateFavoriteStatus(hasSaved) {
    if (!favoriteStatusElement) {
        return;
    }
    favoriteStatusElement.innerText = hasSaved ? "Saved locally" : "None saved";
}

async function generateQuote() {
    setLoadingState(true);
    quoteElement.innerText = LOADING_QUOTE_TEXT;
    authorElement.innerText = "";

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        if (!data || typeof data.quote !== "string" || !data.quote.trim()) {
            throw new Error("Invalid quote payload");
        }

        quoteElement.innerText = `"${data.quote}"`;
        authorElement.innerText = `- ${data.author || "Unknown"}`;

        count += 1;
        localStorage.setItem("quoteCount", String(count));
        quoteCountElement.innerText = count;
    } catch (error) {
        quoteElement.innerText = ERROR_QUOTE_TEXT;
        authorElement.innerText = "- Unknown";
    } finally {
        setLoadingState(false);
    }
}

async function copyQuote() {
    const quote = quoteElement.innerText.trim();
    if (!quote || quote === INITIAL_QUOTE_TEXT || quote === LOADING_QUOTE_TEXT || quote === ERROR_QUOTE_TEXT) {
        showToast("Generate a quote first!");
        return;
    }

    const author = authorElement.innerText.trim();
    const textToCopy = author ? `${quote} ${author}` : quote;

    try {
        await navigator.clipboard.writeText(textToCopy);
        showToast("Quote copied to clipboard!");
    } catch (error) {
        showToast("Unable to copy quote to clipboard.");
    }
}

function updateDarkModeLabel() {
    const target = darkModeLabel || darkModeButton;
    if (!target) {
        return;
    }
    const isDark = document.body.classList.contains("dark-mode");
    target.innerText = isDark ? "Light Mode" : "Dark Mode";
}

function toggleDarkMode() {
    const isDark = document.body.classList.toggle("dark-mode");
    localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
    updateDarkModeLabel();
}

function saveQuote() {
    const quote = quoteElement.innerText.trim();
    if (!quote || quote === INITIAL_QUOTE_TEXT || quote === LOADING_QUOTE_TEXT || quote === ERROR_QUOTE_TEXT) {
        showToast("Generate a quote before saving!");
        return;
    }

    const author = authorElement.innerText.trim() || "- Unknown";
    localStorage.setItem("savedQuote", JSON.stringify({ quote, author }));
    updateFavoriteStatus(true);
    showToast("Saved to favorites!");
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.innerText = message;
    toast.classList.add("show");

    if (toastTimeoutId !== null) {
        clearTimeout(toastTimeoutId);
    }
    toastTimeoutId = setTimeout(() => {
        toast.classList.remove("show");
        toastTimeoutId = null;
    }, 2500);
}

window.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
    }
    updateDarkModeLabel();

    const rawSaved = localStorage.getItem("savedQuote");
    if (!rawSaved) {
        updateFavoriteStatus(false);
        return;
    }

    updateFavoriteStatus(true);

    try {
        const parsed = JSON.parse(rawSaved);
        if (parsed && typeof parsed.quote === "string") {
            quoteElement.innerText = parsed.quote;
            authorElement.innerText = parsed.author || "- Unknown";
            return;
        }
    } catch (error) {
        // Fallback for legacy plain-string savedQuote entries
    }

    quoteElement.innerText = rawSaved;
});
