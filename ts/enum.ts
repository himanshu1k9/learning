/**
 * don't just want a variable to be any string or any number. You want it to be a very specific set of 
 * choices (like days of the week, user roles, or order statuses).
 */

// 1. Literal Types (The Modern & Lightweight Way)
        // String Literal Types

let currentStatus: "pending" | "completed" | "failed";
currentStatus = "pending";
currentStatus = "failed";
// currentStatus = "success";
    // Error: Type '"success"' is not assignable to type '"pending" | "completed" | "failed"'

    //Numeric Literal Types
type DiceRoll = 1 | 2| 3 | 4 | 5 | 6;
let myRoll: DiceRoll = 4;
// let myRoll1: DiceRoll = 20; // Error------------------

/**
 * combining with interfaces
 */
interface UserAccount {
    username: string;
    role: "admin" | "editor" | "subscriber";
}

const staff: UserAccount = {
    username: "himanshu@1123",
    role: "admin"
}

// 2. Enums (Enumerations)
  // A. Numeric Enums (Default): By default, Enums assign an auto-incrementing number to each choice, starting at 0.

enum Directions {
    Up, // 0
    Down, // 1
    Left, // 2
    Right // 3
}

let move: Directions = Directions.Up;
console.log(move);
// let move1: Directions = Directions.Bottom; // Error: Property 'Bottom' does not exist on type 'typeof Directions'.

    // B. String Enums (Highly Recommended)
    /**
     * In real-world applications, numeric enums can be hard to debug because looking at a log that says 
     * Status: 2 isn't very helpful. String enums explicitly map a name to a readable string value.
     */
enum OrderStatus {
    Pending = "PENDING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED"
}

let currentOrderStatus: OrderStatus = OrderStatus.Pending;
console.log(currentOrderStatus);
