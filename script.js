const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        themeBtn.innerHTML = "☀️";
    }else{
        themeBtn.innerHTML = "🌙";
    }
});

document.querySelector(".play-btn").addEventListener("click", () => {
    document.getElementById("games").scrollIntoView({
        behavior: "smooth"
    });
});

document.querySelector(".join-btn").addEventListener("click", () => {
    alert("Welcome to Gaming Zone Community!");
});