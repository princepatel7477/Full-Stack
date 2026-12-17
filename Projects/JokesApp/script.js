
let currentJoke = "";
let favorites = [];

async function getNewJoke() {

    try {

        document.getElementById("setup").innerText = "Loading joke...";
        document.getElementById("delivery").innerText = "";

        document.getElementById("message").innerText = "";

        const response = await fetch(
            "https://v2.jokeapi.dev/joke/Any?blacklistFlags=sexist,explicit&type=twopart"
        );

        const data = await response.json();

        console.log(response.status, response.statusText);
        console.log(response.ok);

        if (!response.ok || data.error) {
            throw new Error("Unable to load joke");
        }

        currentJoke = data.setup + "\n" + data.delivery;

        document.getElementById("setup").innerText = data.setup;

        document.getElementById("delivery").innerText = data.delivery;

        document.getElementById("jokeActions").innerHTML = `
            <button class="btn btn-outline-primary m-1"
                onclick="copyJoke()">
                <i class="bi bi-copy"></i> Copy
            </button>

            <button class="btn btn-outline-danger m-1"
                onclick="addFavorite()">
                <i class="bi bi-heart"></i> Favorite
            </button>

            <button class="btn btn-outline-success m-1"
                onclick="shareJoke()">
                <i class="bi bi-share"></i> Share
            </button>
        `;

    }
    catch (e) {

        document.getElementById("setup").innerText =
            "Oops! Something went wrong.";

        document.getElementById("delivery").innerText =
            "Please try again.";

        console.log(e.message);

    }
    finally {

        console.log("API calling Done");

    }

}


// Copy Joke
function copyJoke() {

    navigator.clipboard.writeText(currentJoke);

    document.getElementById("message").innerText =
        "Joke copied successfully! 😎";

}


// Add Favorite
function addFavorite() {

    if (favorites.includes(currentJoke)) {

        document.getElementById("message").innerText =
            "Already added to favorites ❤️";

        return;

    }

    favorites.push(currentJoke);

    document.getElementById("message").innerText =
        "Added to favorites! ❤️";

}


// Share Joke
async function shareJoke() {

    try {

        if (navigator.share) {

            await navigator.share({
                title: "Funny Joke",
                text: currentJoke
            });

        } else {

            await navigator.clipboard.writeText(currentJoke);

            document.getElementById("message").innerText =
                "Joke copied! You can share it now.";

        }

    }
    catch (e) {

        if (e.name !== "AbortError") {
            console.log(e.message);
        }

    }

}


// First joke automatically load
getNewJoke();
