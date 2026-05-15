/**
 * TypeScript uses Objects and Interfaces to create strict blueprints (schemas) for your data.
 */
// Option 1 by defining theirs structures right next to the variable
let student: {id: number, name: string, isActive: boolean} = {
    id: 20,
    name: "Himanshu",
    isActive: true
}

// Type Aliases vs. Interfaces: To make your blueprints reusable, TypeScript gives you two primary tools: 
// Type Aliases (type) and Interfaces (interface).
// Option A Type Aliases (type)
type Point = {
    x: number;
    y: number;
}

const coordinates: Point = {x: 10, y: 20};

// Option B: Interfaces (interface) (Recommended for Objects)
interface User {
    id: number;
    name: string;
    email: string;
}

const customer: User = {
    id: 1,
    name: "Himanshu",
    email: "himanshu@123"
};

/**
 ***** Advanced Interface Features
 *      1. Optional Properties (?): Sometimes an object property is not mandatory. You can mark it with a ?.
 *      2. Readonly Properties (readonly): If a property should never be modified after the object is 
 *          created (like an ID or a database key), use readonly.
 */
interface Product {
    readonly id: string;
    title: string;
    price: number;
    description?: string
};

const book: Product = {
    id: "PRO_123",
    title: "A book by APJ",
    price: 299
}

book.price = 399;
// book.id = 101; // not allowed


/**
 * Extending Interfaces (Inheritance)
 */

interface Person {
    name: string;
    age: number;
}

interface Employee extends Person {
    employeeId: number;
    department: string;
}

const developer: Employee = {
    name: "Himanshu",
    age: 31,
    employeeId: 102,
    department: "Engineering"
}