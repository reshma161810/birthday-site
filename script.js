function typeMessage(text) {
    let i = 0;
    let speed = 50;
    let messageElement = document.getElementById("message");
    messageElement.innerHTML = "";

    function typing() {
        if (i < text.length) {
            messageElement.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }

    typing();
}

function showGreeting() {
    let name = document.getElementById("nameInput").value;

    if (name === "") {
        alert("Enter your name");
        return;
    }

    let message = "Happy Birthday daddyyyy🎂 thank you for everything you've done for me. MY HERO, " + name + "! 🎂";

    typeMessage(message);

    document.getElementById("surpriseBtn").style.display = "inline-block";
}

function showSurprise() {
document.getElementById("surprise").classList.remove("hidden");
document.getElementById("bgMusic").play();

    confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 }
    });    
}