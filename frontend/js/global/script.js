document.addEventListener("DOMContentLoaded", async () => {
    // navbar
    const navbarContainer = document.getElementById("navbar");  // for games
    const navbarIndexContainer = document.getElementById("navbar-index");  // for index.html
    const navbarScript = document.createElement('script');
    
    if (navbarContainer) {  // for games
        const navbarResponse = await fetch("../frontend/components/navbar/navbar.html");
        navbarContainer.innerHTML = await navbarResponse.text();
        navbarScript.src = "../frontend/components/navbar/navbar-script.js";

    } else {  // for index.html
        const navbarResponse = await fetch("frontend/components/navbar/navbar-index.html");
        navbarIndexContainer.innerHTML = await navbarResponse.text();
        navbarScript.src = "frontend/components/navbar/navbar-script.js";
    }

    document.body.appendChild(navbarScript);
});