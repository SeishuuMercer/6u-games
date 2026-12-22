document.addEventListener('DOMContentLoaded', async () => {
    // Get original content (description and game)
    const puzzleDescriptionOriginal = document.getElementById('description');
    const puzzleGameOriginal = document.getElementById('game');
    const puzzleHintsOriginal = document.getElementById('hints');
    
    // Import html blueprint (puzzle.html)
    const puzzleContainer = document.getElementById('puzzle-container');
    const hmtlResponse = await fetch("/frontend/components/puzzle/puzzle.html");
    puzzleContainer.innerHTML = await hmtlResponse.text();

    // Import original content in the blueprint
    const descriptionContainer = document.getElementById('description-container');
    const gameContainer = document.getElementById('game-container');
    const hintsContainer = document.getElementById('hints-container');
    descriptionContainer.appendChild(puzzleDescriptionOriginal);
    gameContainer.appendChild(puzzleGameOriginal);
    hintsContainer.appendChild(puzzleHintsOriginal);
});