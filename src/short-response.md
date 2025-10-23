# Mod 1 Assessment - Short Response Section

Write your responses directly in this file. Follow markdown formatting guidelines.

---

## Section 1: Short Response

### Question 1

 ```javascript
const react = (isReuben) => {
  if (isReuben) {
    let currentStatus = 'Everything is just fine';
  } else {
    let currentStatus = 'Time to panic.'
  }
  
  console.log(currentStatus);
}

react(true);
``` 

The function "react" is an arrow function that takes a parameter "isReuben" and uses it in an if else statement as a condition. If "isReuben" equals to true, the variable "currentStatus" value is declared with the "let" declaration, meaning the variable value can be reassigned, and is set equal to "Everything is just fine". The function then ends the if else statement with an else, indicating final condition, where it will set the previous variable "currentStatus" equal to "Time to panic." using the same "let" declaration. After the end of the if else statement, but before the end of the function "react", it logs the "currentStatus" variable to the console. Then outside the function body. "react" function is invoked. 

There are a couple of issues with this code, however. Firstly, the parameter "isReuben" is used for a condition check in the if statement, but there is not condition for it be check into, all that is being inserted is the parameter itself. This will result in a synthax error, because no condition is present, only the "isReuben" parameter. To fix this, simply add "=== true" next to the parameter used in the statement. Checking for strict equality with the three equal signs, which will not only check the data type but also the value, which we would want it to equate to "true". A second error is in the declaration of the currentStatus variable. In the if else statement, it is declared twice. While the use of the "let" declaration is correct because it will be reassigned later, using another "let" declaration in the reassignment will result in a Syntax error, as the variable has been declared previously, and in JavaScript, variables can only be declared once. A simple fix to this would be to declare the variable outside of the if else statement, where the function body begin. After it has been declared there, you can simply remove the "let" declarations inside each if and else statement. You are able to reassign the value, and each condition will change the value depending on if the condition is met.


### Question 2

```javascript
let bestPlayer = { name: "Lebron James" };
let theGOAT = bestPlayer;
bestPlayer.name = "Michael Jordan";
console.log(theGOAT.name);
```

In the code above, we have a declaration of variables "bestPlayer" and "theGOAT" with the declaration "let". The variable "bestPlayer" is equal to an object with one key and value pair, of which the key is "name" and the value "Lebron Games". The variable "theGOAT" is set equal to the variable "bestPlayer". After the declarations, the next line will be looking at "bestPlayer", going into the object key "name" using dot notation, and changing the contents from "Lebron James" to "Michael Jordan". After all this, it then uses console.log to log the "theGOAT" variable, with it also using dot notation to access the name key in "bestPlayer". This is possible because "theGOAT" is set equal to "besPlayer", which is an object. 

The code shown above, after being logged, will show "Michael Jordan". This is because the "theGOAT" is trying to access the previously changed key value pair of "name". The third line of code effectively changed the value of the key "name" from "Lebron James" to "Michael Jordan". This means that whenever the key value pair of "bestPlayer" object is accessed, it will show the newly reassigned value "Micheal Jordan"


### Question 3

```javascript
const theHustler = 'Laisha';

const shoutOut = () => {
  const theHustler = 'Paul';
  console.log(`${theHustler} is the hardest working person in the room.`);
}

shoutOut();
console.log(`${theHustler} is also the hardest working person in the room.`);
```

In the code above, a variable "theHustler" is being declared with "const", and being set equal to "Laisha". The "shoutOut" function declared with "const" is attempting to reassign the value of "theHustler" inside the body of that function, to "Paul". Afterwards it console.logs the value of "theHustler" in string interpolation, using backticks. The result being "`${theHustler} is the hardest working person in the room.`" Outside of the function, it attempts to console.log the same message. 

After logging the code above, the result would be "`Laisha is the hardest working person in the room.`" This is because of a concept called Scope, which refers to where a variable is declared. There are different types of, but the ones concerned in this code is function-scope and module-scope. Function-scope is any variables declared within a function, and module-scope is any variables declared outside any function, within a file. In this case, "const theHustler = "Paul" is function scope, as the value of "theHustler" is declared inside the function "shoutOut", limiting its reachability to only within that function. The declaration "const theHustler = "Laisha" is module-scope, as it is delared outside of any function present, meaning that it's reachability is anywhere in the file that it's created in. This all means that when logging the response outside of the function "shoutOut", the template literal will not change to "Paul", because that declaration is only function scope, only applicable in that function. It will instead remain "Laisha". If we go invoke the function "shoutOut" we will see that this is when the console.log changes from "`Laisaha is the hardest working person in the room.`" to "`Paul is the hardest working person in the room.`". This is because the value of "theHustler" was reassigned in the function "shoutOut", and since we are invoking that function, it will use the value assigned inside the function due to function-scope.
 

### Question 4

According to MDN, rest parameters in JavaScript are a syntax lets a function use as many arguments, as an array. Their main purpose is to possess more flexibility with arguments, allowing for a varaible amount of inputs. 

To convert parameters into a rest parameter, we must use three dots in succession ("...") next to and before the given parameter. When using them in functions, you use the parameters section to replace any parameter that you'd like to carry the rest parameters feature. You can also use them in the body of a function, as a collection of data due to its array-like properties. Its also important to note that there may exist other parameters along a rest parameter, and because a rest parameter is able to take in a variable amount of arguments, there can only be one rest parameter in each function, which the rest parameter would as a result be placed after all other parameters.

```javascript
const sum = (...integers) => {
  let total = 0;
  for (const nums of integers) {
    total += nums;
  }
  return total;
};
sum(1, 2, 10); // 13
sum(5); // 5
sum(100, 200, 800, 1, 1, 1); // 1103;
```

For the function above, I use rest parameters in the function sum, with the purpose of taking any number of integers as arguments, adding them up, and then returning the same of those numbers. Since we are using rest parameters ("...integers"), we are able to input as many numbers as we wish as arguments, allowing for a flexibile parameter that eliminates the need to manually make as many parameters as we would need for a prompt. 
By using rest parameter, I am able to access the array of numbers that are inputted as a result of the array-like properties that "...integers" gains, and use these in a for of loop, to iterate over the values in the array of "...integers". From this, we are able to add together the numbers passed as arguments, replacing the declaration of "total" from 0 to the sum of the numbers, with the for of loop allowing us to iterate through every number and add it to the "total". After the loop ends and before the function body ends, we end up returning "total", the sum of all the integers.

### Question 5

According to MDN, scope can be defined as the current context of execution in which values and expressions are "visible" or can be referenced.

https://developer.mozilla.org/en-US/docs/Glossary/Scope

In simpler terms, it refers to where a variable has been declared, with the different scopes including block-scope, function-scope, module-scope, global-scope.

These scopes descend from the least to most reachable:

- block-scope being reachable only through "block-statements" (if, if else, for, while, etc.)
- function-scope being reachable within a function
- module-scope refering to variables declared within a file and outside any function
- global-scope, which is the most reachable, and are variables provided within the runtime environment, such as Node, which is a runtime environment allowing developers to execute JavaScript code outside of a web browser.

You can imagine a scope as an onion. Onions have layers, and to access each layer, you would have to first peel off the skin, this being the global-scope, then peel the outmost layer, and keep peeling each layer until you reach the core, that being the block-scope.

``` javascript

const myName = "Felix";
const newName = () => {
    const myName = "Not felix!";
    console.log(myName);
}

console.log(myName); // Logs: "Felix"
console.log(newName); // Logs: "Not felix!"
```
 
In my example, I have the variable "myName" declared with "const" to equal "Felix". On the next line, I declare a function "newName" with no parameters, and in the body of the function I reassign the value of "myName" to "Not felix!", after which I will console.log the function "myName". After calling both "myName" and "newName", "myName" prints out "Felix", while "newName" prints "Not felix!". The function "newName" logs a different message compared to the variable "myName" because of function-scope. Though the body of the function "newName" has the same variable "myName", it's contents is only shown to change when you call the "newName" function, since the value change of "myName" is exclusive to the function it is in. Outside of the function, "myName" will still produce "Felix" since it has module-scope, which has more reachability compared to function-scope.


### Question 6

According to MDN, modules in JavaScript, modules are a standalone piece of code that can be imported and exported, allowing for the organization and reuse of code across different files and projects. 

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules

To put it simply, a module is a file of code that can imported and used in other parts of a system. 

Using modules in your code beneficial because it provides a way to organize and structure projects as they grow in scale and complexity. A key principle in programming is seperation of concerns, which is the idea that organizing code into distinct functions and modules that each serve their own specific, singular purpose, while still allowing each piece to work in harmony when joined together.

``` javascript
// Module name "happy.js"
const greeting = (greet) => {
    return "This is my greeting";
};

module.exports = greeting;

// In module file named "greeting.js"

const greeting = require('./happy.js')
``` 

In the example above, I have a file, or module, named "happy.js". I am trying to export the function "greeting" to the module file named "greeting.js". To do so, I must first use the "module.exports" to export our code from one file to another, so I make a "module.export" and set it equal to my "greeting" function, since that's what I want exported. In order for this to export and arrive at my module "greeting.js", I must import, via the import command "const greeting = require('./happy.js')". This essentially tells the program that I want to import a function "greeting", and that the location of that function is "happy.js" so I add it next to "require" which tells the program where to look for this function, in this case being "happy.js". The name of the import does not really matter, for simplicity I used "greeting" but you could replace it to something else if desired, the most important part is the "require()" which tells the program where to look for the function I wish to import.



### Question 7

```javascript
const removeLastPurely = (arr) => {
  const arr = [...arr];
  arrCopy.pop();
  return arrCopy;
}

const fruits = ['apple', 'banana', 'cherry', 'date'];
const fruitsMinusOne = removeLastFrom(fruits);
```

After the code runs, the values held by "fruits" will be "['apple', 'banana', 'cherry', 'date']" and the values for "fruitMinusOne" will be  "['apple', 'banana', 'cherry']". 

It is necessary to make a copy of the array in order to make it a pure function becuase by definition, a pure function is a function thats values aren't altered or changed, or can't change or alter other functions. The output of a pure function doesn't change when given the same input parameters, where impure functions output does change even with the same input parameters.

We want to avoid mutating the input array itself because we want the function's values to remain the same each time we decided to invoke it. Mutating the array would result in an increasingly shorter array. Where we simply want to use "fruitsMinusOne" to display the array fruits, while only removing the last fruit.

### Question 8

If I were a developer on an e-commerce website and I wanted to represent a single item in the cart, I'd want to use strings, numbers as data types, because I would need to first describe what the item is, then describe the price with numbers.

To represent the entire shopping cart holding all items, I would use 