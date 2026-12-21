document.addEventListener("DOMContentLoaded", () => {
    const allImages = document.getElementsByTagName("img");
    const allQueens = document.getElementsByClassName('queen');
    const chessboard = document.getElementById('chessboard');
    const chessboardCells = chessboard.getElementsByTagName('td');

    // Deactivate "draggable" to images
    for (image of allImages) image.draggable = false;



    // // Draggable pieces
    Array.from(allQueens).forEach(piece => {
        console.log(piece);
        piece.addEventListener("mousedown", mouseDown);
        
        function mouseDown(e){
            piece.style.cursor = "grabbing";
            piece.style.zIndex = 11;
            // Guardar coordenadas al hacer clic
            startX = e.clientX;
            startY = e.clientY;

            document.addEventListener("mousemove", mouseMove);
            document.addEventListener("mouseup", mouseUp);
        }

        function mouseMove(e){
            // Mover carta mientras el ratón se mantenga pulsado
            newX = startX - e.clientX;
            newY = startY - e.clientY;

            startX = e.clientX;
            startY = e.clientY;

            piece.style.left = (piece.offsetLeft - newX) + "px";
            piece.style.top  = (piece.offsetTop  - newY) + "px";

            // Interactuar con las celdas del tablero
            Array.from(chessboardCells).forEach(cell => {
                if (areColliding(cell, piece)) {
                    cell.style.backgroundColor = "rgb(255, 255, 200)";
                } else {
                    cell.style.removeProperty("background-color");
                }
            });
        }

        function mouseUp(e){
            // Dejar de mover la carta al dejar de mantener pulsado el ratón
            piece.style.removeProperty("cursor");
            document.removeEventListener("mousemove", mouseMove);
            
            // Colocar carta en la celda
            let piecePlaced = false;
            Array.from(chessboardCells).forEach(cell => {
                if (areColliding(cell, piece)) {
                    if (cell.childElementCount !== 0) {
                        return;
                    } else {
                        cell.style.removeProperty("background-color");
                        cell.appendChild(piece);
                        piece.style.removeProperty("left");
                        piece.style.removeProperty("top");
                        piecePlaced = true;
                    }
                }
            });
            if (!(piecePlaced)) {
                piece.style.removeProperty("left");
                piece.style.removeProperty("top");
            }

            piece.style.removeProperty("z-index");

        }
        
        function areColliding(el1, el2) {
            let a = el1.getBoundingClientRect();
            let b = el2.getBoundingClientRect();
            return !(
                ((a.y + (a.height / 2)) < (b.y)) ||
                (a.y > (b.y + (b.height / 2))) ||
                ((a.x + (a.width / 2)) < b.x) ||
                (a.x > (b.x + (b.width / 2)))
            );
        }
    });

    
});