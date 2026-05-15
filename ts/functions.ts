/**
 * ---------------------------------
 * TypeScript adds a "Contract" to your functions. we must define: 
 * 1. What goes in (Parameters and their types). 
 * 2. What comes out (Return type).
 * ------------------------------------------------------------------------
 */
function addNumbers(a: number, b: number): number {
    return a + b;
}

console.log(addNumbers(10, 20));

// arrow functions
const greet = (name: string): string => {
    return `Hello ${name} Welcome!`;
}
console.log(greet("Himanshu"));

// Optional and Default Parameters
function login(username: string, password?: string): string {
    if(password) {
        return `Logging in user: ${username} with password`;
    }
    return `Logging in user: ${username} via SSO`;
}
console.log(login("abc@123"));
console.log(login("abc@123", "123@#WAsd"));

// The void and never Types
function logMessage(msg: string): void {
    console.log(msg);
}

function throwError(msg: string): never {
    throw new Error(msg);
}

logMessage("Hello Himanshu welcome back!")
// throwError("You Have an error in your script");

// Functions with Objects (Destructuring)
function createUser({name, age}: {name: string, age: number}): void {
    console.log(`User ${name} is ${age} years old.`);
}

createUser({name: "Himanshu", age: 31});

function getDiscount(price: number, percent: number = 10): number {
    return ( price * percent ) / 100;
}
console.log(getDiscount(100, 20));
console.log(getDiscount(100));