// // This is a single line comment and is ignored by the browser 

// /* 
// This is a multi-line comment 
// */

// console.log("Name: Adau Mawein, 16")       // display value to the console
// console.warn("you gotta be careful dude")
// console.error("btw this means u have error")

// //Write a script that logs ur name, age
// // and customized warning and error messages 

// //syntax error=typing error


// //String (spoken words)
// console.log("10")
// console.log("Portland High School")

// //Numbers
// console.log(10.54)
// console.log(10)

// //Boolean (true or false)
// console.log(true)
// console.log(false)

// // checking data-types using "typeof" property
// console.log(typeof 10.5)
// console.log(typeof 10)
// console.log(typeof "hello")

// // variables are used to store values for later use
// // must choose "let" (the value may change) 
// // or "const" (the value will remain the same)

//  const schoolName = "Portland High School"
//  let middleSchool = "Lyman Moore MS"
//  console.log(schoolName)
//  console.log(middleSchool)


// middleSchool = "Lyman Moore Middle School"


//  console.log(schoolName)
//  console.log(middleSchool)


//  // Interactive User Input

//  //alert(message) --> creates a popup window with message 
// // alert("wassup")

// // const response = input(message). --> creates a popup with message and entry widget 

// //const userName = prompt("whats ur name?") 
// //const favFood = prompt("whats ur fav food?") 
    
// console.log("--- User Profile ---")
// console.log("Name: ", userName)
// console.log("Favorite Food: ", favFood)
// //alert("Thanks " + userName + ".")


// Arithmetic Operators
// Basic Operators: +, -, *(multiplication), / (division)
// console.log(5*2)
// Modulus Operator a % b -> remainder after diving by a b 
// Exponents: a ** b --> a raised to the b power
// Increment (++) & Decrement (--): Quick +1 or -1 operations


let lives = 3
lives-- //(lives = lives -1 )
// console.log(lives)

// Concatenation and Template Literals 
// Concatenation: method for combining strings by adding them


// const userName ="Sam"
// const userAge = 17
// const favoriteSubject = 'Math'

// // Method 1: Concatenation
// const message = "Hello, my name is " + userName + " and I am " + userAge + " years old."

// console.log(message)

// //Method 2: Template Literals 
// const messageTwo = `Hello, my name is ${userName} and I am ${userAge} years old.`
// console.log(messageTwo)

// // Multi-Line String \n
// const bio = `
// === USER  PROFILE ===
// Name: ${userName}
// Age: ${userAge}
// `

// console.log(bio)

// const billAmount = prompt ("What is the bill amount?")
// billAmount = Number (billAmount)
// const tipPercentage = prompt ("How much would you like to tip?")
// tipPercentage = Number (tipPercentage)
// console.log (tipPercentage*billAmount)
// const tipAmount = tipPercentage*billAmount
// const totalAmount = tipAmount+billAmount
// const receipt = 'billAmount+tipPercentage+tipAmount+totalAmount'
// console.log (receipt)

// Javascript Functions

// Standard Function

function slope(x1, y1, x2, y2) {
    const numerator = y2 - y1;
    const denominator = x2 - x1

    if (denominator === 0) {
        return NaN
    }
    

    slope = numerator / denominator

    return slope
}

// user_slope = slope(5, 17, 3, 7)
// console.log(user_slope)



// Arrow Functions
// const function_name = (params) ==> {
//      body of function
//    }
// const slope2 = (x1, y1, x2, y2) => {

// }

// const

// Basic Arrow Function
// const function_name = (params) => code to be executed

// const tipCalculator = (billAmount, tipPercent) => billAmount*tipPercent/100 

// const tip = tipCalculator(100, 20)

// console.log(`The tip is $${tip}`) // String literal

// // can include curly braces and return

// function fahrenheitToCelcius(F) {
//     return (F - 32)*5/9;
// }


// const Celcius1 = fahrenheitToCelcius(212)

// console.log(Celcius1)

// const Celcius2 = fahrenheitToCelcius(68)

// console.log(Celcius2)


// const milestoKilometers = (miles) =>  miles*1.609;


// const miles1 = milestoKilometers(5)

// console.log(miles1)

// const miles2 = milestoKilometers(26.2)

// console.log(miles2)

// const calculateTotalCost = (price, taxRate, shippingFee) => {
//     return price + taxRate + shippingFee
   
// }

// const totalcost = calculateTotalCost(50, 0.06, 8)

// console.log(totalcost)

// const myPlaylist = ["Milk", "Summertime Blue", "At The End Of The Drive", "Footsteps"];
// console.log(myPlaylist)
// console.log(myPlaylist.length)

// console.log(myPlaylist[0]);
// console.log(myPlaylist[2]);
// console.log(myPlaylist[myPlaylist.length-1]);

// myPlaylist.push("Snow Drop");
// myPlaylist.unshift("Midnight Highway");

// console.log(myPlaylist);
// console.log(myPlaylist.length);

// const last = myPlaylist.pop();

// console.log(last);

// myPlaylist[1] = "1988";

// console.log(myPlaylist);


// Standard for loop



const testScores = [88, 94, 76, 100, 82, 91];

let totalPoints = 0

let averageScore = 0

let highestScore = 0



for (let i = 0; i < testScores.length; i++) {
    totalPoints = totalPoints + testScores[i]
    if(testScores[i] > highestScore){
        highestScore = testScores[i]
    }

}

averageScore = totalPoints/testScores.length
averageScore = Math.round(averageScore)



for (let i = 0; i < testScores.length; i++) {
    console.log(`Test #${i + 1}: ${testScores[i]}%`);
}
console.log('Total Points: ' + totalPoints)
console.log('Class Average: ' + averageScore+'%')
console.log('Highest Score in Class: ' + highestScore+'%')