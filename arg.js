// if we pass no argument into the function print hello world

// if we pass 1 arg into the function print thar argument
// if we pass multiple args into that function print only even num.

const display = (...args) => {
  if (args.length == 0) {
    console.log("hello world");
  } else if (args.length == 1) {
    console.log(args[0]);
  } else {
    let evenNumbers = args.filter((eachElement) => eachElement % 2 == 0);
    console.log(evenNumbers);
  }
};

display(1,2,3,4,6)
