document.addEventListener('DOMContentLoaded', async () => {
    // Get original content (description and game)
    const puzzleDescriptionOriginal = document.getElementById('description');
    const puzzleGameOriginal = document.getElementById('game');
    
    // Import html blueprint (puzzle.html)
    const puzzleContainer = document.getElementById('puzzle-container');
    const response = await fetch("/frontend/components/puzzle/puzzle.html");
    puzzleContainer.innerHTML = await response.text();

    // Import original content in the blueprint
    const descriptionContainer = document.getElementById('description-container');
    const gameContainer = document.getElementById('game-container');
    descriptionContainer.innerHTML = puzzleDescriptionOriginal.innerHTML;
    gameContainer.innerHTML = puzzleGameOriginal.innerHTML;
});