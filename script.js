// Grab HTML Elements

const randomBtn = document.getElementById("random-btn");
const modelBtn = document.getElementById("model-btn");
const modelSelect = document.getElementById("model-select");
const paletteContainer = document.getElementById("palette");

// Load available models from the list
async function loadModels() {
    try {
        const response = await fetch("http://colormind.io/list/");
        const data = await response.json();
        // Add each model to the dropdown
        data.result.forEach(model => { 
            const option = document.createElement("option");
            option.value = model;
            option.textContent = model;
            modelSelect.appendChild(option);
        });
    } catch (error) {
        console.error("Error loading models:", error);
        alert("Could not load models. Please try again later.");
    }
}

// Fetch a random generated palette from the API

async function getRandomPalette() {
    try { 
        const response = await fetch("http://colormind.io/api/", {
            method: "POST",
            body: JSON.stringify({model: "default"})
        });

        const data = await response.json();
        displayPalette(data.result);
    } catch (error) {
        console.error("Error fetching random palette:", error);
        alert("Could not fetch random palette.");
    }
    }


// Fetched palette based on selected model

async function getPaletteByModel() {
    const selectedModel = modelSelect.value;

    try {
        const response = await fetch("http://colormind.io/api/", {
            method: "POST",
            body: JSON.stringify({model: selectedModel})
        });

        const data = await response.json();
        displayPalette(data.result);
    } catch (error) {
        console.error("Error fetching model palette:", error);
        alert("Could not fetch palette for that model.");
    }
}

//Display physical palette on the page
 
function displayPalette(colors) {
    colors.forEach(rgb => {
        // Convert from {r, g, b} to CSS rgb (r, g, b)
        const rgbString = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;

         const div = document.createElement("div");
    div.style.backgroundColor = rgbString;
    div.style.height = "80px";
    div.style.width = "80px";
    div.style.display = "inline-block";
    div.style.margin = "5px";
    div.style.border = "1px solid #000";

    paletteContainer.appendChild(div);
  });
}


// EVENT LISTENERS

randomBtn.addEventListener("click", getRandomPalette);
modelBtn.addEventListener("click", getPaletteByModel);

// RUN THIS WHEN THE PAGE LOADS

loadModels();

    