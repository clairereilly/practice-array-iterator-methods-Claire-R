// push(), pop(), unshift(), shift(), includes(), indexOf(), lastIndexOf(),
// concat(), slice(), splice(), sort(), and reverse(). 

//Task1 Adding and Removing Elements

let fruits = ["apple", "banana", "cherry"]; //initial array 
fruits.push("orange"); //add orange to end
fruits.shift(); //remove first element
fruits.unshift("grape"); //add grape to beginning
console.log(fruits); // [ 'grape', 'banana', 'cherry', 'orange' ]

//Task2 Query and Access

let colors = ["red", "blue", "green", "blue", "yellow"]; //initial array
let includesResult = colors.includes("blue"); // check if includes blue
let firstIndex = colors.indexOf("blue"); // finds first blue index
let lastIndex = colors.lastIndexOf("blue"); //finds last blue index
let resultsArray = [includesResult, firstIndex, lastIndex]; //result array
console.log(resultsArray); // [true, 1, 3]

//Task3 Combining Arrays

let teamA = ["Alice", "Bob"]; //Initial array
let teamB = ["Charlie", "Diana"] //Initial array 2
let allTeams = teamA.concat(teamB); //combine arrays to new array
allTeams.push("Eve"); //add Eve to end of array
console.log(allTeams); //["Alice", "Bob", "Charlie", "Diana", "Eve"]

//Task4 Extracting and Splicing

let numbers = [10, 20, 30, 40, 50]; //initial array
let middleNumbers = numbers.slice(1, 3); //removes all but 2nd and 3rd element
numbers.splice(3, 2, 60, 70); //remove last two items and replace with 60 and 70
console.log(middleNumbers);// [ 20, 30 ]
console.log(numbers);// [ 10, 20, 30, 60, 70 ]


/* Task 5: Sorting and Reversing
● Start with the array:
let scores = [85, 70, 95, 60, 75];
● Sort the scores in ascending order.
● Reverse the sorted array.
● Submit the final scores array.
Expected Output:
[95, 85, 75, 70, 60]
*/
let scores = [85, 70, 95, 60, 75]; //initial array
scores.sort((a,b) => a-b); //sort in ascending order
scores.reverse(); // reverse order
console.log(scores); // [ 95, 85, 75, 70, 60 ]
