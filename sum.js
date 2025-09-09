// wa function to calculate sum of its argument

const add = (...args) => {
  let sum = args.reduce((a, b) => a + b);
  console.log(sum);
};

add(10, 20, 30, 40, 50, 60, 70, 80, 90);



