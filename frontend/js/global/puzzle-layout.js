document.addEventListener('DOMContentLoaded', async () => {
    // Get original content (description and game)
    const puzzleDescriptionOriginal = document.getElementById('description');
    const puzzleGameOriginal = document.getElementById('game');
    const puzzleHintsOriginal = document.getElementById('hints');
    const messagesOriginal = document.getElementById('messages');
    
    // Import html blueprint (puzzle.html)
    const puzzleContainer = document.getElementById('puzzle-container');
    const hmtlResponse = await fetch("frontend/components/puzzle/puzzle.html");
    if (hmtlResponse.ok) {  // for index.html
        puzzleContainer.innerHTML = await hmtlResponse.text();
    } else {  // for games/?.html
        const hmtlGamesResponse = await fetch("../frontend/components/puzzle/puzzle.html");
        puzzleContainer.innerHTML = await hmtlGamesResponse.text();
    }

    // Import original content in the blueprint
    const descriptionContainer = document.getElementById('description-container');
    const gameContainer = document.getElementById('game-container');
    const hintsContainer = document.getElementById('hints-container');
    const messagesContainer = document.getElementById('messages-container');
    descriptionContainer.appendChild(puzzleDescriptionOriginal);
    gameContainer.appendChild(puzzleGameOriginal);
    hintsContainer.appendChild(puzzleHintsOriginal);
    messagesContainer.appendChild(messagesOriginal);



    // Show/hide hints
    const hintsTabs = document.getElementById('hints-tabs');
    const hintsContent = document.getElementById('hints-content');
    const tabsArray = Array.from(hintsTabs.children);
    const hintsContentArray = Array.from(hintsContent.children);

    tabsArray.forEach(hintTab => {
        hintTab.addEventListener('click', () => {
            const hintIndex = tabsArray.indexOf(hintTab);

            tabsArray.forEach(tab => {  // activate or deactivate hints tabs
                if (tabsArray.indexOf(tab) === hintIndex) {
                    tab.classList.add("active");
                } else {
                    tab.classList.remove("active");
                }
            });

            hintsContentArray.forEach(hintContent => {  // activate or deactivate hints content
                if (hintsContentArray.indexOf(hintContent) === hintIndex) {
                    hintContent.classList.add("active");
                } else {
                    hintContent.classList.remove("active");
                }
            });
        });
    });
});