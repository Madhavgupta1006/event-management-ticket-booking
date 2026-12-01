let music = document.getElementById("musicBtn");
let tech = document.getElementById("techBtn");
let art = document.getElementById("artBtn");
let sports = document.getElementById("sportsBtn");

music.addEventListener("mouseover", function(event) {

    event.preventDefault();

    document.body.style.backgroundColor = "#6c63ff";

});

music.addEventListener("click", function(event) {

    alert("Welcome to Evently! Let's Explore.");

    window.location.href = music.href;

});

tech.addEventListener("mouseover", function(event) {

    event.preventDefault();

    document.body.style.backgroundColor = "#8b7cff";

});

tech.addEventListener("click", function(event) {

    alert("Welcome to Evently! Let's Explore.");

    window.location.href = tech.href;

});

art.addEventListener("mouseover", function(event) {

    event.preventDefault();

    document.body.style.backgroundColor = "#6c63ff";

});

art.addEventListener("click", function(event) {

    alert("Welcome to Evently! Let's Explore.");

    window.location.href = art.href;

});

sports.addEventListener("mouseover", function(event) {

    event.preventDefault();

    document.body.style.backgroundColor = "#8b7cff";

});

sports.addEventListener("click", function(event) {

    alert("Welcome to Evently! Let's Explore.");

    window.location.href = sports.href;

});
