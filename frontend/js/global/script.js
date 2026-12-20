document.addEventListener("DOMContentLoaded", async () => {
    // // Add Components
    // navbar
    const navbarContainer = document.getElementById("navbar");
    const navbarResponse = await fetch("frontend/components/navbar/navbar.html");
    navbarContainer.innerHTML = await navbarResponse.text();

    const navbarScript = document.createElement('script');
    navbarScript.src = 'frontend/components/navbar/navbar-script.js';
    document.body.appendChild(navbarScript);
});