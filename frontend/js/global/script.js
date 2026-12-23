document.addEventListener("DOMContentLoaded", async () => {
    // navbar
    const navbarContainer = document.getElementById("navbar");
    const navbarResponse = await fetch("frontend/components/navbar/navbar.html");
    const navbarScript = document.createElement('script');

    if (navbarResponse.ok) {  // for index.html
        navbarContainer.innerHTML = await navbarResponse.text();
        
        navbarScript.src = "frontend/components/navbar/navbar-script.js";

    } else {  // for games/?.html
        const navbarGamesResponse = await fetch("../frontend/components/navbar/navbar.html");
        navbarContainer.innerHTML = await navbarGamesResponse.text();

        navbarScript.src = "../frontend/components/navbar/navbar-script.js";
    }

    document.body.appendChild(navbarScript);
});