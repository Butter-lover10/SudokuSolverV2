let test = [[1,2,3,5,7],[1,2,4],[1,3],[1,2,4],[5]]
let test2 = []

test2.push(test[0])
test2[0].unshift(2)
test2[0].length = 1

console.log(test2[0])

console.log(test[0])