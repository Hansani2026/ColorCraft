
let lockedColors = [false, false, false, false, false];

let favoriteColors = [];

let colors = [
    "#3498DB",
    "#E74C3C",
    "#2ECC71",
    "#F1C40F",
    "#9B59B6"
];

const colorCategories = {

    pastel: [
        "#FFD1DC", "#B5EAD7", "#C7CEEA",
        "#FFDAC1", "#E2F0CB", "#F3C4FB",
        "#A0C4FF", "#FDFFB6"
    ],

    dark: [
        "#1B263B", "#2D3142", "#3D405B",
        "#22223B", "#283618", "#370617",
        "#14213D", "#212529"
    ],

    bright: [
        "#FF0000", "#FF6D00", "#FFFF00",
        "#00FF00", "#00BFFF", "#FF00FF",
        "#FF1493", "#7FFF00"
    ]

};


function randomColor() {

    return "#" + Math.floor(
        Math.random() * 16777215
    ).toString(16).padStart(6, "0").toUpperCase();

}


function generateColors() {

    let category = document.getElementById("category").value;

    for (let i = 0; i < 5; i++) {

        if (lockedColors[i]) {
            continue;
        }

        if (category === "random") {

            colors[i] = randomColor();

        } else {

            let availableColors = colorCategories[category];

            let randomIndex = Math.floor(
                Math.random() * availableColors.length
            );

            colors[i] = availableColors[randomIndex];

        }

        document.getElementById("color" + (i + 1))
            .style.backgroundColor = colors[i];

        document.getElementById("hex" + (i + 1))
            .textContent = colors[i];

    }

    document.getElementById("message").textContent =
        "New color palette generated!";

}


function toggleLock(number) {

    let index = number - 1;

    lockedColors[index] = !lockedColors[index];

    let button = document.getElementById("lock" + number);

    if (lockedColors[index]) {

        button.textContent = "Locked";

        button.style.backgroundColor = "#bfdbfe";

        document.getElementById("message").textContent =
            "Color " + number + " locked!";

    } else {

        button.textContent = "Lock";

        button.style.backgroundColor = "#e2e8f0";

        document.getElementById("message").textContent =
            "Color " + number + " unlocked!";

    }

}


function addFavorite(id) {

    let colorCode = document.getElementById(id).textContent;

    if (favoriteColors.includes(colorCode)) {

        document.getElementById("message").textContent =
            "This color is already in favorites!";

        return;

    }

    favoriteColors.push(colorCode);

    displayFavorites();

    document.getElementById("message").textContent =
        colorCode + " added to favorites!";

}


function displayFavorites() {

    let favoritesContainer = document.getElementById("favorites");

    favoritesContainer.innerHTML = "";

    if (favoriteColors.length === 0) {

        favoritesContainer.innerHTML =
            '<p class="empty-message">No favorite colors yet.</p>';

        return;

    }

    favoriteColors.forEach(function(color, index) {

        let card = document.createElement("div");

        card.className = "favorite-card";

        card.innerHTML = `
            <div class="favorite-color"
                 style="background-color: ${color}">
            </div>

            <p>${color}</p>

            <button class="remove-btn"
                    onclick="removeFavorite(${index})">
                Remove
            </button>
        `;

        favoritesContainer.appendChild(card);

    });

}


function removeFavorite(index) {

    favoriteColors.splice(index, 1);

    displayFavorites();

    document.getElementById("message").textContent =
        "Favorite color removed!";

}


function copyColor(id) {

    let colorCode = document.getElementById(id).textContent;

    navigator.clipboard.writeText(colorCode)

        .then(function() {

            document.getElementById("message").textContent =
                colorCode + " copied successfully!";

        })

        .catch(function() {

            document.getElementById("message").textContent =
                "Unable to copy color code.";

        });

}


// Display initial colors when page loads

for (let i = 0; i < 5; i++) {

    document.getElementById("color" + (i + 1))
        .style.backgroundColor = colors[i];

}
