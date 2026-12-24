let sudoku = [
  [2, 0, 3, 0, 0, 8, 6, 0, 7], 
  [1, 4, 0, 7, 2, 6, 0, 0, 9],
  [5, 0, 7, 1, 3, 9, 4, 2, 8],
  [0, 2, 5, 0, 8, 1, 9, 0, 4],
  [4, 1, 0, 9, 0, 3, 2, 0, 5], 
  [0, 7, 9, 2, 0, 5, 0, 3, 6], 
  [6, 0, 2, 0, 1, 0, 0, 9, 3], 
  [7, 0, 0, 5, 0, 2, 0, 0, 1],
  [0, 8, 1, 3, 6, 7, 0, 4, 0]
];

function solve(){
  pencilMarks()
  printPuzzle()
}
solve()

function printPuzzle() {
  for (let row = 0; row < 9; row++){
      for (let column = 0; column < 9; column++){
        if (Array.isArray(sudoku[row][column])){
        sudoku[row][column] = "(" + sudoku[row][column] + ")"
        }
      }
    console.log(sudoku[row])
  }
}

function remove(cell, number){
  for (let i = 0; i < cell.length; i++){
    if (cell[i] == number){
      cell.splice(i, 1)
      return
    }
  }
}

function pencilMarks() {
  for (let row = 0; row < 9; row++){ // setting up the initial pencils
      for (let column = 0; column < 9; column++){
        if (sudoku[row][column] === 0){
          sudoku[row][column] = [1,2,3,4,5,6,7,8,9]
        }
      }
  }
  for (let row = 0; row < 9; row++){
    for (let column = 0; column < 9; column++){
      if (Array.isArray(sudoku[row][column])){
        let visible = visibleCells(row,column, 1)
        for (let i = 0; i< visible.length; i++){
          remove(sudoku[row][column], visible[i])
        }
      }
    }
  }

}

function visibleCells(cellRow, cellColumn, type){ // type 1 = pens, type 2 = pencils, type 3 = all
  let visible = []
  for (let row = 0; row < 9; row++){
    if (row != cellRow){
      if (Array.isArray(sudoku[row][cellColumn]) && type == 1){
        continue
      }else if (!Array.isArray(sudoku[row][cellColumn]) && type == 2){
        continue
      }else{
        visible.push(sudoku[row][cellColumn])
      }
    }
  }
  for (let column = 0; column < 9; column++){
    if (column != cellColumn){
      if (Array.isArray(sudoku[cellRow][column]) && type == 1){
        continue
      }else if (!Array.isArray(sudoku[cellRow][column]) && type == 2){
        continue
      }else{
        visible.push(sudoku[cellRow][column])
      }
    }
  }
  visible.push(11)
  let boxRow = Math.floor(cellRow/3)
  let boxColumn = Math.floor(cellColumn/3)
  for (let row = (boxRow * 3); row < (boxRow * 3) + 3; row++){
    for (let column = (boxColumn * 3); column < (boxColumn * 3) + 3; column++){
     if (row == cellRow && column == cellColumn){
      continue
     }else if (Array.isArray(sudoku[row][column]) && type == 1){
      continue
     }else if (!Array.isArray(sudoku[row][column]) && type == 2){
      continue
     }else{
      visible.push(sudoku[row][column])
     }
    }
  }
  return visible
}
