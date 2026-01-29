const numbers = [1, 2, 3, 4];
// The 0 is the initial value of the accumulator
const sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);

console.log(sum); // Output: 10
