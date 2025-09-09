// let detailObj = {name : "anu",
//     age:30,
//     mathsMark : 20,
//     englishMark : 63,
// }

// const {name,age,...others} = detailObj
// console.log(others)

let array = [10, 20, 30, 40, 50];
// array destructuring

let [first, second, ...others] = array;
console.log(others);
