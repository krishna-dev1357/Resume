// ========================================
// 1. TYPING ANIMATION
// ========================================

const typingElement = document.querySelector(".typing-text");

const titles = [
    "Aspiring AI/ML Engineer",
    "Software Development Enthusiast",
    "Creative Problem Solver",
    "Future Technology Entrepreneur"
];

let titleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeAnimation() {

    const currentTitle = titles[titleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent =
        currentTitle.substring(0, characterIndex);

    let speed = deleting ? 40 : 90;

    if (!deleting && characterIndex === currentTitle.length) {
        deleting = true;
        speed = 1500;
    }

    else if (deleting && characterIndex === 0) {
        deleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        speed = 400;
    }

    setTimeout(typeAnimation, speed);
}

typeAnimation();


// ========================================
// 2. ADD NEW RECOMMENDATION
// ========================================

const submitButton = document.getElementById("submit-recommendation");

const recommendationInput =
    document.getElementById("new-recommendation");

const recommendationContainer =
    document.getElementById("recommendations-container");

submitButton.addEventListener("click", function () {

    const recommendationText = recommendationInput.value.trim();

    // Prevent empty submissions

    if (recommendationText === "") {
        alert("Please write a recommendation first!");
        return;
    }

    // Create a new recommendation card

    const newCard = document.createElement("div");

    newCard.classList.add("recommendation-card");

    const paragraph = document.createElement("p");

    paragraph.textContent = `"${recommendationText}"`;

    newCard.appendChild(paragraph);

    // Add card to recommendation section

    recommendationContainer.appendChild(newCard);

    // Clear input field

    recommendationInput.value = "";

    // Show confirmation popup

    showPopup();

});


// ========================================
// 3. SHOW CONFIRMATION POPUP
// ========================================

const popup = document.getElementById("popup");

function showPopup() {

    popup.style.display = "flex";

}


// ========================================
// 4. CLOSE CONFIRMATION POPUP
// ========================================

const closePopupButton = document.getElementById("close-popup");

closePopupButton.addEventListener("click", function () {

    popup.style.display = "none";

});


// Close popup when clicking outside the box

popup.addEventListener("click", function (event) {

    if (event.target === popup) {

        popup.style.display = "none";

    }

});