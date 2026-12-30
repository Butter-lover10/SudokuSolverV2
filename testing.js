// testing naked sets
let test = [[1,2,3,5], [1,2,3], [1,2,3], [1,2],[4,6],[5,6],[4,5],[4,6]]
// testing for trtiples
let tar = []// theory: you can work with just test instead of tar to do hidden sets

for (let i = 0; i < test.length; i++){
    if (test[i].length <= 3){
        tar.push(test[i])
    }
}
let map = new Map()

for (let cell = 0; cell < tar.length; cell++){
    for (let cand = 0; cand < tar[cell].length; cand++){
        if (map.get(tar[cell][cand]) == null){
            map.set(tar[cell][cand],[])
        }
        map.get(tar[cell][cand]).push(tar[cell])
    }
}// going to sleep, current plan for when cocsious: check first number, follow all it's connecting numbers, keep going till you can't
let checked = []
let triples = []

main: for (let cell = 0; cell < tar.length; cell++){
    for (let i = 0; i < tar[cell].length; i++){
        if (checked.includes(tar[cell][i])){
            continue main
        }
    }
    if (tar[cell].length == 3){// if it's the max length, we can just add all of them
        let set = new Set()
        for(let cand = 0; cand <3; cand++){
            checked.push(tar[cell][cand])
            for (let n = 0; n < map.get(tar[cell][cand]).length; n++){
                set.add(map.get(tar[cell][cand])[n])
            }
        }
        triples.push([...set])
    }else{ // now you have to follow the candidate around
        let connections = new Set()
        connections.add(tar[cell])
        for (let i = 0; i < connections.size; i++){
            for (let n = 0; n < [...connections][i].length; n++){
                for (let a = 0; a < map.get([...connections][i][n]).length; a ++){
                   connections.add(map.get([...connections][i][n])[a])
                }
            }

        }
        for (let i = 0; i < [...connections].flat().length;i++){
            checked.push([...connections].flat()[i])
        }
        triples.push([...connections])
    }
}

console.log(triples)