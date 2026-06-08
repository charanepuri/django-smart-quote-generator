let count = localStorage.getItem("quoteCount") || 0;

document.getElementById("quote-count").innerText = count;



quoteElement.innerHTML =
    "⏳ Loading...";

async function generateQuote() {

    const quoteElement =
        document.getElementById("quote");

    quoteElement.innerText =
        "Loading inspirational quote...";

    try {

        const response =
            await fetch("https://dummyjson.com/quotes/random");

        const data =
            await response.json();

        quoteElement.innerText =
            `"${data.quote}"`;

        document.getElementById("author").innerText =
            `- ${data.author}`;

    }
    catch(error){

        quoteElement.innerText =
            "Unable to load quote. Please try again.";
    }

    count++;

    localStorage.setItem(
        "quoteCount",
        count
    );

    document.getElementById("quote-count").innerText =
        count;
}

function copyQuote(){

    const quote =
        document.getElementById("quote").innerText;

    navigator.clipboard.writeText(quote);

    showToast("Quote copied successfully!");
}


function toggleDarkMode(){
    document.body.classList.toggle("dark-mode");
}


function saveQuote(){
    const quote = document.getElementById("quote").innerText;

    localStorage.setItem("savedQuote", quote);

    showToast("Quote saved successfully!");
}


function showToast(message){

    const toast =
        document.getElementById("toast");

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


window.onload = function(){

    const savedQuote =
        localStorage.getItem("savedQuote");

    if(savedQuote){

        document.getElementById("quote").innerText =
            savedQuote;
    }
}