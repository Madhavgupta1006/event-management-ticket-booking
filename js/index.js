
let exploreBtn = document.getElementById("exploreBtn");

let heading = document.getElementById("mainHeading");

exploreBtn.addEventListener("click", function(event) {

    event.preventDefault();

    heading.innerHTML = "Welcome to Evently!";

});

exploreBtn.addEventListener("dblclick", function(event) {

    alert("Welcome to Evently! Let's Explore Events.");

    window.location.href = exploreBtn.href;

});
