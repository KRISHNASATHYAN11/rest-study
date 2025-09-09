

// output  - apple-orange-grapes
const function1 = (...args) => {
  
  //(..args oru array anu ) array to string - join
  let string = args.join("-");
  console.log(string);
};
function1("apple", "orange", "grapes");