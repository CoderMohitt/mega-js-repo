function greet() {
  console.log("hey there");
  console.log("hey there");
  console.log("hey there");
  console.log("hey there");
  console.log("hey there");
}


// greet()
// greet()

function add(c, d) {
    let ans = c + d
    return ans
}

let a = 10
const b = 20

const res = add(a, b)

// console.log(res)

// parameters
// arguments

async function sendMsg() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users")
    const data = await res.json()

    return data
}

let data = await sendMsg()

console.log(data)