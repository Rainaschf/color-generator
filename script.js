// Grab HTML Elements

const randomBtn = document.getElementById("random-btn");
const modelBtn = document.getElementById("model-btn");
const modelSelect = document.getElementById("model-select");
const paletteContainer = document.getElementById("palette-container");
const saveBtn = document.getElementById("save-btn");
const savedContainer = document.getElementById("saved-palettes");
const rgbTextBox = document.getElementById("rgb-text");
const copyBtn = document.getElementById("copy-btn");

//Keep the last generated palette
let lastPalette =[];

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
    paletteContainer.innerHTML =""; //Clear previous palette
    rgbTextBox.innerHTML = ""; //Clear previous RGB
    lastPalette = colors;

    //Loop for drawing color squares/visual palette
    colors.forEach(rgb => {
        // Convert from {r, g, b} to CSS rgb (r, g, b)
        const rgbString = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
        
        // Wrapper for palette + RGB code so they line up
        const wrapper = document.createElement("div");
        wrapper.classList.add("color-wrapper");

        // Color box/Palette
        const box = document.createElement("div");
        box.style.backgroundColor = rgbString;
        box.style.display = "inline-block";
        box.style.margin = "0 10px";
        box.style.width = "80px";
        box.style.height = "80px";
        box.style.border = "1px solid #000";

        //RGB code text
        const label = document.createElement("p");
        label.textContent = rgbString;
        label.style.margin = "5px 0 0 0";
        label.style.textAlign = "center";

    wrapper.appendChild(box);
    wrapper.appendChild(label);
    paletteContainer.appendChild(wrapper);
    });

    //Add RGB text to output
    colors.forEach(rgb => {
    const rgbString = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;

    const p = document.createElement("p");
    p.textContent = rgbString;

    rgbTextBox.appendChild(p);
  });
}

function copyRGBs() {
    const text =rgbTextBox.innerText;

    if(!text) {
        alert("No RGB codes to copy");
        return;
    }

      navigator.clipboard.writeText(text)
        .then(() => {
            alert("RGB codes copied!");
        })
        .catch(() => {
            alert("Unable to copy RGB codes");
        });
}

// Saved Palettes

function savePalette() {
    if (lastPalette.length === 0) {
        alert("No palette to save!");
        return;
    }

    const container = document.createElement("div");
    container.style.margin = "15px 0";
    container.style.display = "flex";

    lastPalette.forEach(rgb => {
        const div = document.createElement("div");
        div.style.backgroundColor = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
        div.style.height = "60px";
        div.style.width = "60px";
        div.style.marginRight = "5px";
        div.style.border = "1px solid #000";
        container.appendChild(div);
    });

    savedContainer.appendChild(container);
}


// EVENT LISTENERS

randomBtn.addEventListener("click", getRandomPalette);
modelBtn.addEventListener("click", getPaletteByModel);
saveBtn.addEventListener("click", savePalette);
copyBtn.addEventListener("click", copyRGBs);

// RUN THIS WHEN THE PAGE LOADS

loadModels();

    