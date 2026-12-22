document.addEventListener("DOMContentLoaded", () => {
    const allImages = document.getElementsByTagName("img");
    const allQueens = document.getElementsByClassName('queen');
    const chessboard = document.getElementById('chessboard');
    const chessboardCells = chessboard.getElementsByTagName('td');
    const piecesKeeperCells = document.getElementById('pieces-keeper').getElementsByTagName('td');
    const submitButton = document.getElementById('submit');

    const allCells = new Array;
    Array.from(chessboardCells).forEach(cell => {allCells.push(cell);});
    Array.from(piecesKeeperCells).forEach(cell => {allCells.push(cell);});

    // Deactivate "draggable" to images
    for (image of allImages) image.draggable = false;



    // // DRAGGABLE PIECES
    Array.from(allQueens).forEach(piece => {
        piece.addEventListener("mousedown", mouseDown);
        
        function mouseDown(e){
            piece.style.cursor = "grabbing";
            piece.style.zIndex = 11;
            piece.style.filter = "drop-shadow(2px 2px 2px rgba(0, 0, 0, 0.3))";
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

            // // Interactuar con las celdas del tablero (for testing)
            // Array.from(allCells).forEach(cell => {
            //     if (areColliding(cell, piece)) {
            //         cell.style.backgroundColor = "rgb(255, 255, 200)";
            //     } else {
            //         cell.style.removeProperty("background-color");
            //     }
            // });
        }

        function mouseUp(e){
            // Dejar de mover la carta al dejar de mantener pulsado el ratón
            piece.style.removeProperty("cursor");
            piece.style.removeProperty("filter");
            document.removeEventListener("mousemove", mouseMove);
            
            // Colocar carta en la celda
            let piecePlaced = false;
            Array.from(allCells).forEach(cell => {
                if (areColliding(cell, piece)) {
                    if (cell.childElementCount !== 0) {
                        return;
                    } else {
                        cell.appendChild(piece);
                        piece.style.removeProperty("left");
                        piece.style.removeProperty("top");
                        piecePlaced = true;
                    }
                }
                // cell.style.removeProperty("background-color");  // (for testing)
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



    // // CHECK QUEEN POSSIBLE MOVES
    function getQueenPossibleMoves(startCell) {
        const table  = startCell.parentNode.parentNode;  // actually it is the <tbody>, not the <table>
        const rowNum = startCell.parentNode.rowIndex;
        const cellNum = startCell.cellIndex;
        const rowsMaxIndex = table.children.length - 1;
        const markedCells = new Array;

        let prevRowNum = rowNum - 1;
        let postRowNum = rowNum + 1;
        let prevCellNum;
        let postCellNum;
        
        // same row as startCell
        Array.from(table.children[rowNum].children).forEach(cell => {
            markedCells.push(cell);
        });

        // upper rows
        prevCellNum = cellNum - 1;
        postCellNum = cellNum + 1;
        while (table.children[prevRowNum]) {
            const allRowCells = table.children[prevRowNum].children;
            let prevCell;
            let vertCell;
            let postCell;

            // previous cell (left columns respecting startCell)
            if (prevCellNum >= 0) {
                prevCell = allRowCells[prevCellNum];
                markedCells.push(prevCell);
            }
            // vertical cell (same column as startCell)
            vertCell = allRowCells[cellNum];
            markedCells.push(vertCell);
            // posterior cell (right columns respecting startCell)
            if (postCellNum <= rowsMaxIndex) {
                postCell = allRowCells[postCellNum];
                markedCells.push(postCell);
            }

            prevCellNum--;
            postCellNum++;
            prevRowNum--;
        }

        // lower rows
        prevCellNum = cellNum - 1;
        postCellNum = cellNum + 1;
        while (table.children[postRowNum]) {
            const allRowCells = table.children[postRowNum].children;
            let prevCell;
            let vertCell;
            let postCell;

            // previous cell (left columns respecting startCell)
            if (prevCellNum >= 0) {
                prevCell = allRowCells[prevCellNum];
                markedCells.push(prevCell);
            }
            // vertical cell (same column as startCell)
            vertCell = allRowCells[cellNum];
            markedCells.push(vertCell);
            // posterior cell (right columns respecting startCell)
            if (postCellNum <= rowsMaxIndex) {
                postCell = allRowCells[postCellNum];
                markedCells.push(postCell);
            }

            prevCellNum--;
            postCellNum++;
            postRowNum++;
        }

        /*
        // (for testing)
        markedCells.forEach(markedCell => {
            console.log(markedCell);
            markedCell.style.background = 'green';
        });
        */
        
        return markedCells;
    }



    // // CHECK VICTORY
    submitButton.addEventListener('click', () => {
        let victory = true;
        Array.from(allQueens).forEach(piece => {
            if (!(chessboard.contains(piece))) {  // piece not on chessboard
                console.log("Faltan piezas por colocar en el tablero.");
                victory = false;
            } else {
                getQueenPossibleMoves(piece.parentElement).forEach(cell => {
                    if (!(piece.parentElement === cell)) {  // don't count the piece it's working on
                        if (cell.childElementCount > 0) {  // cell has another piece
                            console.log("Dos piezas se interponen en el camino de la otra:");
                            console.log(piece); console.log(cell.children[0]);
                            victory = false;
                            // return;
                        }
                    }
                });
            }
        });

        if (victory) {gameWon();}
    });

    function gameWon() {
        document.querySelector('.container').classList.add('victory-background');
    }
});