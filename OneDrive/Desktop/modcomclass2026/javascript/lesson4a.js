//parameters are values thatget passed as arguments when we invoke a function
//they help us to create functions that ca be reusable through out a program


function greeting(name){
    console.log("Hello", name, "How have you been?" )
}
greeting("Abigael Mwango")
greeting("Yvonne Standa")
greeting("Serena Hilda")

console.log("====================")
// below is a function to calculate the sum of two numbers
function addition(number1, number2){
    sum = number1 + number2
    console.log("The sum of the numbers is: ", sum)
}

addition(45, 60)
addition(90, 50)
console.log("======================")
//by use of a function that accepts parameters: calculate the area of a triangle whose base is 20cm and height is 12cm
function multiply(base, height){
    product = 1/2 * base * height
    console.log("the area is: ", product)
}

multiply(20, 12)