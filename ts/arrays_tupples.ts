/**
 * ----------------------------
 * In JS arrays we can store any types of data includes undefined strings etc which leads error on runtime
 * TypeScript fixes this issue by forcing us to define a schema for our list.
 * ---------------------------------------------------------------------------------------
 */

/**
 * 1. Array: Uniform Collection
 *     ------------------------------
 *      Arrays in TypeScript are flexible in length but strict in type. Every element must match the defined type.
 *      Two ways to define array in typeScript:- 
 *          1. Square Bracket Syntax - type[]
 *          2. Generic Syntax - Array<type>
 */

let skills: string[] = ["JavaScript", "TypeScript", "React"];
let prices: Array<number> = [10.99, 5.50, 100];
let attendance: boolean[] = [true, true, false, true, true];

/**
 * Readonly Arrays: If you want to prevent anyone from changing the list (no .push(), no .pop()).
 */
let config: readonly string[] = ["API_URL", "PORT"];

/**
 * Multidimetional Arrays
 */
let matrix: number[][] = [
    [1,2,3],
    [4,5,6]
];

/**
 * Union Type Arrays: When a list can have more than one specific type.
 */

let mixData: (string | number)[] = ["Age", 20, "Score", 100];

/**
 * ----------------------
 * Tuples (Fixed-Structure Collections)
 * Tuple** is a special type of array where you know exactly **how many** elements are in the array and **which
 * type** is at each specific position.
 * -----------------------------------------
 */
let user: [string, number] = ["Himanshu", 30];

// Practicle Use
let response: [number, string] = [400, "User not found"];

// Note: use ? to make an element optional, but it must be at the end.
let RGBColor: [number, number, number?] = [100, 125];