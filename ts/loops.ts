/**
 * for loop
 */
for(let i: number = 0; i <= 10; i++) {
    console.log(`Iterations ${i}`);
}

/**
 * for---of loop
 */
let superHeros: string[] = ["Ironman", "Batman", "Spiderman"];
for(let hero of superHeros) {
    console.log(hero.toUpperCase());
}

/**
 * for---in loop
 */
let person = {
    name: "Himanshu",
    age: 29,
    role: "Developer"
};

for(let key in person) {
    console.log(`${key}: ${person[key as keyof typeof person]}`);
}

/**
 * forEach loop
 */
let prices: number[] = [109.99, 231.31, 300];
prices.forEach((price, index) => {
    console.log(`Item ${index + 1} costs ${price}`);
});

/**
 * while and do while loop
 */
let energy: number = 3;
while(energy > 0) {
    console.log("Working...");
    energy--;
}
console.log("Out of energy");


//******************************************** */
let numArr: number[] = [10, 20, 1,4,5,69,40];
for(let num of numArr) {
    if(num > 10) {
        console.log(`Num greater than 10 is ${num}`);
    } 
}