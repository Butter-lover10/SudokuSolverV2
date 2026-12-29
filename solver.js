let sudoku =[
    [4,0,0,0,0,0,0,3,8],
    [0,0,2,0,0,4,1,0,0],
    [0,0,5,3,0,0,2,4,0],
    [0,7,0,6,0,9,0,0,4],
    [0,2,0,0,0,0,0,7,0],
    [6,0,0,7,0,3,0,9,0],
    [0,5,7,0,0,8,3,0,0],
    [0,0,3,9,0,0,4,0,0],
    [2,4,0,0,0,0,0,0,9]
]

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
  }else{
    sudoku[row][column] = [sudoku[row][column]]
  }
}

function visibleCells(cellRow, cellColumn, type, area, inclusive){ // type 1 = pens, type 2 = pencils, type 3 = all | area 1 = all, area 2 = columns, area 3 = rows, area 4 = boxes
  let visible = []
  if (area == 1 || area == 2){
    for (let row = 0; row < 9; row++){
      if (row == cellRow && inclusive == false){
        continue
      }else if (Array.isArray(sudoku[row][cellColumn]) && type == 1){
        continue
      }else if (!Array.isArray(sudoku[row][cellColumn]) && type == 2){
        continue
      }else{
        visible.push(sudoku[row][cellColumn])
      }
    }
  }
  if (area == 1 || area == 3){
    for (let column = 0; column < 9; column++){
      if (column == cellColumn && inclusive == false){
        continue
      }else if (Array.isArray(sudoku[cellRow][column]) && type == 1){
        continue
      }else if (!Array.isArray(sudoku[cellRow][column]) && type == 2){
        continue
      }else{
        visible.push(sudoku[cellRow][column])
      }
    }
  }
  if (area == 1 || area == 4){
    let boxRow = Math.floor(cellRow/3)
    let boxColumn = Math.floor(cellColumn/3)
    for (let row = (boxRow * 3); row < (boxRow * 3) + 3; row++){
      for (let column = (boxColumn * 3); column < (boxColumn * 3) + 3; column++){
      if (row == cellRow && column == cellColumn && inclusive == false){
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
  }
  return visible
}

function affectVisible(row,column,method){ // some methods are meant for one area, this runs them on every area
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
}

function nakedSingles(row,column){//to start, call with (0,0)
  if (column > 8){ // singles are seperate from sets because a naked single becomes a full number
    column = 0 // as opposed to an array
    row += 1
  }
  if (row == 9){
    hiddenSingles(0,0)
    return 
  }
  if (Array.isArray(sudoku[row][column]) && sudoku[row][column].length == 1){
    let visible = visibleCells(row,column,2,1,false)
    for (let cell = 0; cell < visible.length; cell++){
      remove(visible[cell], sudoku[row][column][0])
    }
    sudoku[row][column] = sudoku[row][column][0]
    nakedSingles(0,0,0)
  }else{
    nakedSingles(row,column + 1)
  }
}

function hiddenSingles(row,column,){//to start, call with (0,0)
  let offset = Math.floor(column/3)
  if (row >= 9){
    row = 0 + offset
  }
  if (column > 9){
    return // PUT NEXT FUNCTION HERE
  }
  let foundSingle = false
  for (let area = 2; area <= 4; area++){
    let visible = visibleCells(row,column,2,area,true)
    let sorted = new Map()//hashmap with locations of each number, stored with key as the number
    let unique = []
    for (let cell = 0; cell < visible.length; cell++){
      for (let cand = 0; cand < visible[cell].length; cand++){
        if (sorted.get(visible[cell][cand]) == null){
          sorted.set(visible[cell][cand], [])
        }
        sorted.get(visible[cell][cand]).push(visible[cell])
      }
    }
    for (let i = 0; i < sorted.size; i++){
      if ([...sorted][i][1].length == 1){ // if theres only one occurence of a candidate
        unique.push([...sorted][i].flat())
      }
    }// unique now holds any hidden or naked singles
    for (let cell = 0; cell < unique.length; cell++){
      let templength = unique[cell][1].length
      foundSingle = true
      unique[cell][1].unshift(unique[cell][0])
      unique[cell][1].length = 1
    }
  }
  if (foundSingle == true){
    nakedSingles(0,0)
  }else{
    hiddenSingles(row + 3 + offset, column + 1)
  }
}

function nakedSets(row,column,area){// run with affectVisible and scanGrid 
  for (let i = 2; i < 5; i++){ // runs for pairs, triples, and quads
    let valid = [] // this holds the valid numbers, (any cell with 2 candidates for pairs, 3 for triples, etc.)
    for (let cell = 0; cell < area.length; cell++){
      if (area[cell].length > i){
        continue
      }else{
        valid.push(area[cell])
      }
    }// valid now holds all cells with 'i' candidates
    
  }
}

scanGrid(pencilMarks)
nakedSingles(0,0)
printPuzzle()