//while loop
//below is a simple syntax
//1. initialization of a variable
//2. while keyword
//3. condition to be checked
//4. body of the while loop

let i = 0;
while(i <= 10 ){
    console.log("the new value of i is: ", i)
    i++
}

//come up with a js example of map loop
const cars = new Map([
  ["honda", 500],
  ["hyundai", 300],
  ["benz", 200]
]);

for (const [key, value] of cars) {
  console.log(key + ' = ' + value);
}