let sudoku =[
    [2, 0, 3, 0, 0, 8, 6, 0, 7], 
    [1, 4, 0, 7, 2, 6, 0, 0, 9],
    [5, 0, 7, 1, 3, 9, 4, 2, 8],
    [0, 2, 5, 0, 8, 1, 9, 0, 4],
    [4, 1, 0, 9, 0, 3, 2, 0, 5], 
    [0, 7, 9, 2, 0, 5, 0, 3, 6], 
    [6, 0, 2, 0, 1, 0, 0, 9, 3], 
    [7, 0, 0, 5, 0, 2, 0, 0, 1],
    [0, 8, 1, 3, 6, 7, 0, 4, 0]
]

function gridInit(){
  scanGrid(pencilMarks)
  scanGrid(pencilMarksFinish)
  nakedSingles(0,0,0)
}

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

function scanGrid(method){// some methods are meant for a single cell, this runs them on all the cells
  for (let row = 0; row < 9; row ++){
    for (let column = 0; column < 9; column++){
      method(row,column)
    }
  }
}

function remove(cell, number){// use to remove a number from the main grid
  for (let i = 0; i < cell.length; i++){
    if (cell[i] == number){
      cell.splice(i, 1)
      return
    }
  }
}

function pencilMarks(row,column) {// run with scanGrid
  if (sudoku[row][column] === 0){
    sudoku[row][column] = [1,2,3,4,5,6,7,8,9]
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

/*function runOnAreas(row,column,method){ // some methods are meant for one area, this runs them on every area
  for (let i = 0; i < 3; i++){ // runs for each area
    let area = []
    if (i == 0){
      area = sudoku[row]
    } else if(i == 1){
      for (let n = 0; n < 9; n++){
        area.push(sudoku[n][column])
      }
    }else{
      let boxRow = Math.floor(row/3)
      let boxColumn = Math.floor(column/3) 
      for (let bRow = boxRow * 3; bRow < (boxRow * 3) + 3; bRow++){
        for (let bCol = boxColumn * 3; bCol < (boxColumn * 3) + 3; bCol++){
          area.push(sudoku[bRow][bCol])
        }
      }
    }
    method(row,column,area)
  }
}*/

function pencilMarksFinish(row,column){// run with scangrid
  if (!Array.isArray(sudoku[row][column])){
    let visible = visibleCells(row,column,2)
    for (let cell = 0; cell < visible.length;cell++){
      remove(visible[cell],sudoku[row][column])
    }
  }
}

function nakedSingles(row,column){// run with scangrid
  if (column > 8){
    column = 0
    row += 1
  }
  if (row == 9){
    return // ADD NEXT METHOD HERE
  }
  if (Array.isArray(sudoku[row][column]) && sudoku[row][column].length == 1){
    let visible = visibleCells(row,column,2)
    for (let cell = 0; cell < visible.length; cell++){
      remove(visible[cell], sudoku[row][column][0])
    }
    sudoku[row][column] = sudoku[row][column][0]
    nakedSingles(0,0,0)
  }else{
    nakedSingles(row,column + 1)
  }
}

function nakedSets(row,column,area){ // run with runOnAreas
  for (let i = 2; i < 5; i++){ // runs for pairs, triples, and quads
    
  }
}


gridInit()
printPuzzle()
