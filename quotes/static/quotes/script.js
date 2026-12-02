const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const generateButton = document.getElementById("generate-btn");
const prevButton = document.getElementById("prev-btn");
const darkModeButton = document.getElementById("dark-mode-btn");
const darkModeLabel = document.getElementById("dark-mode-label");

const INITIAL_QUOTE_TEXT = "Click the button below to get inspired.";
const LOADING_QUOTE_TEXT = "Loading inspirational quote...";
const ERROR_QUOTE_TEXT = "Unable to load quote. Please try again.";

const quoteHistory = [];
let historyIndex = -1;
let toastTimeoutId = null;

function isPlaceholderQuote(text) {
    return (
        !text ||
        text === INITIAL_QUOTE_TEXT ||
        text === LOADING_QUOTE_TEXT ||
        text === ERROR_QUOTE_TEXT
    );
}

function setLoadingState(isLoading) {
    if (generateButton) {
        generateButton.disabled = isLoading;
        generateButton.classList.toggle("is-loading", isLoading);
    }
    quoteElement.classList.toggle("is-updating", isLoading);
}

function updatePrevButton() {
    if (prevButton) {
        prevButton.disabled = historyIndex <= 0;
    }
}

function renderQuote(quote, author) {
    quoteElement.innerText = quote;
    authorElement.innerText = author;
}

async function fetchExternalQuote() {
    const response = await fetch("https://dummyjson.com/quotes/random");
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    if (!data || typeof data.quote !== "string" || !data.quote.trim()) {
        throw new Error("Invalid quote payload");
    }

    return {
        quote: `"${data.quote.trim()}"`,
        author: `- ${data.author || "Unknown"}`,
    };
}

async function fetchLocalQuoteFallback(currentRawQuote) {
    const query = currentRawQuote ? `?exclude=${encodeURIComponent(currentRawQuote)}` : "";
    const response = await fetch(`/api/quote/${query}`);
    if (!response.ok) {
        throw new Error(`Local API error: ${response.status}`);
    }

    const data = await response.json();
    if (!data || typeof data.quote !== "string" || !data.quote.trim()) {
        throw new Error("Invalid local quote payload");
    }

    return {
        quote: `"${data.quote.trim()}"`,
        author: `- ${data.author || "Unknown"}`,
    };
}

async function generateQuote() {
    if (generateButton && generateButton.disabled) {
        return;
    }

    const previousRaw = quoteElement.innerText.replace(/^"|"$/g, "").trim();
    setLoadingState(true);
    quoteElement.innerText = LOADING_QUOTE_TEXT;
    authorElement.innerText = "";

    try {
        let entry;
        try {
            entry = await fetchExternalQuote();
        } catch (externalError) {
            entry = await fetchLocalQuoteFallback(previousRaw);
        }

        if (historyIndex < quoteHistory.length - 1) {
            quoteHistory.splice(historyIndex + 1);
        }
        quoteHistory.push(entry);
        historyIndex = quoteHistory.length - 1;

        renderQuote(entry.quote, entry.author);
    } catch (error) {
        quoteElement.innerText = ERROR_QUOTE_TEXT;
        authorElement.innerText = "- Unknown";
    } finally {
        setLoadingState(false);
        updatePrevButton();
    }
}

function previousQuote() {
    if (historyIndex <= 0) {
        return;
    }
    historyIndex -= 1;
    const entry = quoteHistory[historyIndex];
    renderQuote(entry.quote, entry.author);
    updatePrevButton();
}

async function copyQuote() {
    const quote = quoteElement.innerText.trim();
    if (isPlaceholderQuote(quote)) {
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

function wrapCanvasText(ctx, text, maxWidth) {
    const words = text.split(/\s+/);
    const lines = [];
    let currentLine = "";

    for (const word of words) {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        if (ctx.measureText(testLine).width > maxWidth && currentLine) {
            lines.push(currentLine);
            currentLine = word;
        } else {
            currentLine = testLine;
        }
    }
    if (currentLine) {
        lines.push(currentLine);
    }
    return lines;
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
}

function downloadQuoteCard() {
    const quote = quoteElement.innerText.trim();
    if (isPlaceholderQuote(quote)) {
        showToast("Generate a quote first!");
        return;
    }

    const author = authorElement.innerText.trim() || "- Unknown";
    const isDark = document.body.classList.contains("dark-mode");

    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 675;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
        showToast("Canvas export is not supported in this browser.");
        return;
    }

    const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    if (isDark) {
        bgGrad.addColorStop(0, "#0b0f17");
        bgGrad.addColorStop(1, "#1b2138");
    } else {
        bgGrad.addColorStop(0, "#f5f2eb");
        bgGrad.addColorStop(1, "#e8e6f8");
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawRoundedRect(ctx, 70, 70, 1060, 535, 32);
    ctx.fillStyle = isDark ? "rgba(20, 26, 38, 0.92)" : "rgba(255, 255, 255, 0.94)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = isDark ? "rgba(255, 255, 255, 0.12)" : "rgba(15, 23, 42, 0.09)";
    ctx.stroke();

    const accent = isDark ? "#818cf8" : "#4f46e5";
    ctx.fillStyle = accent;
    ctx.font = "600 84px Georgia, serif";
    ctx.fillText("“", 130, 185);

    ctx.fillStyle = isDark ? "#f1f5f9" : "#141824";
    ctx.font = "500 38px Georgia, serif";
    const lines = wrapCanvasText(ctx, quote, 920).slice(0, 6);
    let y = 245;
    for (const line of lines) {
        ctx.fillText(line, 135, y);
        y += 54;
    }

    ctx.fillStyle = isDark ? "#cbd5e1" : "#4b5563";
    ctx.font = "600 24px sans-serif";
    ctx.fillText(author, 135, Math.min(y + 24, 515));

    ctx.fillStyle = accent;
    ctx.font = "700 18px sans-serif";
    ctx.fillText("SMART QUOTE GENERATOR", 135, 555);

    const link = document.createElement("a");
    link.download = "smart-quote.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("Quote card downloaded!");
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

document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }
    const tag = event.target && event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || (event.target && event.target.isContentEditable)) {
        return;
    }

    const key = event.key.toLowerCase();
    if (key === "n") {
        event.preventDefault();
        generateQuote();
    } else if (key === "p") {
        event.preventDefault();
        previousQuote();
    } else if (key === "c") {
        event.preventDefault();
        copyQuote();
    } else if (key === "d") {
        event.preventDefault();
        downloadQuoteCard();
    } else if (key === "t") {
        event.preventDefault();
        toggleDarkMode();
    }
});

window.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
    }
    updateDarkModeLabel();
    updatePrevButton();
});
