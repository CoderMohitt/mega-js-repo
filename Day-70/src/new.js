let a = [1, 2, 3, 4]

let ans = a.reduce((sum, item) => sum + item, 0)

// console.log(ans)

ans = a.find((item) => item == 20)
console.log(ans)