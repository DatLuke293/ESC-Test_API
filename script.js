// script.js

const factText = document.getElementById('fact-text');
const btn = document.getElementById('btn-fetch');
const root = document.documentElement; 

// API URL (English)
const API_URL = "https://uselessfacts.jsph.pl/random.json?language=en";


function changeTheme() {
    
    const randomHue = Math.floor(Math.random() * 360);

    root.style.setProperty('--bg-color', `hsl(${randomHue}, 80%, 92%)`);
    
    root.style.setProperty('--button-color', `hsl(${randomHue}, 70%, 45%)`);
    
    root.style.setProperty('--text-color', `hsl(${randomHue}, 80%, 15%)`);
}

async function getFact() {
    btn.disabled = true;
    btn.innerText = "Loading...";
    factText.style.opacity = 0.5;

    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();

        factText.innerText = data.text;
        
        changeTheme();

    } catch (error) {
        console.error(error);
        factText.innerText = "Oops! Something went wrong. Please try again.";
    } finally {
        btn.disabled = false;
        btn.innerText = "Get New Fact";
        factText.style.opacity = 1;
    }
}

btn.addEventListener('click', getFact);

window.onload = getFact;