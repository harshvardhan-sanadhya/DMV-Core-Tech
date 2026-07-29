/* ==========================================
   FASHION AI CLASSIFIER
   script.js (Part 1)
========================================== */

// ==========================================
// DOM ELEMENTS
// ==========================================

const dropArea = document.getElementById("drop-area");
const fileInput = document.getElementById("fileInput");
const previewContainer = document.getElementById("previewContainer");
const previewImage = document.getElementById("previewImage");
const fileName = document.getElementById("fileName");
const removeBtn = document.getElementById("removeBtn");
const predictBtn = document.getElementById("predictBtn");
const resultSection = document.getElementById("resultSection");

// ==========================================
// VARIABLES
// ==========================================

let selectedFile = null;
let predictionHistory = [];

// ==========================================
// OPEN FILE DIALOG
// ==========================================

dropArea.addEventListener("click", () => {
    fileInput.click();
});

// ==========================================
// FILE SELECT
// ==========================================

fileInput.addEventListener("change", (event) => {

    const file = event.target.files[0];

    if (file) {
        validateFile(file);
    }

});

// ==========================================
// DRAG EVENTS
// ==========================================

[
    "dragenter",
    "dragover"
].forEach(eventName => {

    dropArea.addEventListener(eventName, (e) => {

        e.preventDefault();
        e.stopPropagation();

        dropArea.classList.add("dragover");

    });

});

[
    "dragleave",
    "drop"
].forEach(eventName => {

    dropArea.addEventListener(eventName, (e) => {

        e.preventDefault();
        e.stopPropagation();

        dropArea.classList.remove("dragover");

    });

});

// ==========================================
// DROP IMAGE
// ==========================================

dropArea.addEventListener("drop", (e) => {

    const file = e.dataTransfer.files[0];

    if (file) {

        validateFile(file);

    }

});

// ==========================================
// FILE VALIDATION
// ==========================================

function validateFile(file) {

    const allowedTypes = [
        "image/png",
        "image/jpeg",
        "image/jpg"
    ];

    const maxSize = 10 * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {

        alert("Only PNG, JPG and JPEG images are allowed.");

        return;
    }

    if (file.size > maxSize) {

        alert("Maximum file size is 10MB.");

        return;
    }

    selectedFile = file;

    showPreview(file);

}

// ==========================================
// SHOW IMAGE PREVIEW
// ==========================================

function showPreview(file) {

    const reader = new FileReader();

    reader.onload = function (event) {

        previewImage.src = event.target.result;

        fileName.textContent =
            `${file.name} (${formatFileSize(file.size)})`;

        previewContainer.classList.add("active");

        dropArea.style.display = "none";

    };

    reader.readAsDataURL(file);

}

// ==========================================
// REMOVE IMAGE
// ==========================================

removeBtn.addEventListener("click", () => {

    selectedFile = null;

    fileInput.value = "";

    previewImage.src = "";

    fileName.textContent = "";

    previewContainer.classList.remove("active");

    dropArea.style.display = "flex";

    resultSection.innerHTML = "";

});

// ==========================================
// FORMAT FILE SIZE
// ==========================================

function formatFileSize(bytes) {

    if (bytes < 1024) {

        return bytes + " Bytes";

    }

    if (bytes < 1024 * 1024) {

        return (bytes / 1024).toFixed(2) + " KB";

    }

    return (bytes / (1024 * 1024)).toFixed(2) + " MB";

}

// ==========================================
// LOADING BUTTON
// ==========================================

function startLoading() {

    predictBtn.disabled = true;

    predictBtn.classList.add("loading");

    predictBtn.innerHTML = "Predicting...";

}

function stopLoading() {

    predictBtn.disabled = false;

    predictBtn.classList.remove("loading");

    predictBtn.innerHTML = `
        <i class="fa-solid fa-bolt"></i>
        Predict
    `;

}
/* ==========================================
   PREDICTION API
========================================== */

predictBtn.addEventListener("click", async () => {

    if (!selectedFile) {

        alert("Please upload an image first.");

        return;

    }

    startLoading();

    const formData = new FormData();

    formData.append("image", selectedFile);

    try {

        const response = await fetch("/predict", {

            method: "POST",

            body: formData

        });

        const data = await response.json();

        stopLoading();

        if (!data.success) {

            alert(data.message);

            return;

        }

        showResult(

            data.prediction,

            data.confidence,

            previewImage.src

        );

    }

    catch (error) {

        stopLoading();

        console.error(error);

        alert("Unable to connect to server.");

    }

});


/* ==========================================
   SHOW RESULT
========================================== */

function showResult(prediction, confidence, imageSrc) {

    resultSection.innerHTML = `

<div class="result-card active">

    <div class="result-header">

        <h2>Prediction Result</h2>

        <span class="badge-success">

            Success

        </span>

    </div>

    <div class="prediction-box">

        <img
            src="${imageSrc}"
            style="
            width:220px;
            height:220px;
            object-fit:contain;
            background:#111827;
            border-radius:20px;
            margin-bottom:25px;
            border:1px solid rgba(255,255,255,.08);
            ">

        <h1>${prediction}</h1>

        <p>

            AI detected this clothing item.

        </p>

        <div class="progress">

            <div
                id="progressBar"
                class="progress-bar">

            </div>

        </div>

        <div class="confidence">

            ${confidence}% Confidence

        </div>

    </div>

    <div class="history">

        <h2>

            Prediction History

        </h2>

        <div
            id="historyList"
            class="history-list">

        </div>

    </div>

</div>

`;

    setTimeout(() => {

        document.getElementById("progressBar").style.width =
            confidence + "%";

    }, 150);

    saveHistory(

        prediction,

        confidence,

        imageSrc

    );

    renderHistory();

    resultSection.scrollIntoView({

        behavior: "smooth"

    });

}


/* ==========================================
   SAVE HISTORY
========================================== */

function saveHistory(prediction, confidence, image) {

    predictionHistory.unshift({

        prediction,

        confidence,

        image,

        time: new Date().toLocaleTimeString()

    });

    if (predictionHistory.length > 5) {

        predictionHistory.pop();

    }

}


/* ==========================================
   RENDER HISTORY
========================================== */

function renderHistory() {

    const historyList =
        document.getElementById("historyList");

    if (!historyList) return;

    historyList.innerHTML = "";

    predictionHistory.forEach(item => {

        historyList.innerHTML += `

<div class="history-item">

    <div class="history-left">

        <img src="${item.image}">

        <div class="history-info">

            <h3>${item.prediction}</h3>

            <p>${item.time}</p>

        </div>

    </div>

    <div class="history-right">

        <h3>${item.confidence}%</h3>

        <span>Confidence</span>

    </div>

</div>

`;

    });

}


/* ==========================================
   HERO BUTTON
========================================== */

const heroButton =
document.querySelector(".primary-btn");

if (heroButton) {

    heroButton.addEventListener("click", () => {

        document
            .querySelector(".upload-section")
            .scrollIntoView({

                behavior: "smooth"

            });

    });

}


/* ==========================================
   PAGE LOADED
========================================== */

window.addEventListener("load", () => {

    console.log(
        "Fashion AI Classifier Ready 🚀"
    );

});