/**
 * Generics and Utility Types: are exactly what turn TypeScript from a simple linting tool into a powerful, 
 * dynamic typing system. They allow you to write code that is completely reusable across different data types 
 * while keeping 100% type safety.
 */

// 1. Generics (The <T>)
    // Real-World Example 1: An API Response Wrapper

// generic Interface where data's type is determined later
interface ApiResponse<T> {
    status: "Success" | "Error";
    statusCode: number;
    data: T;
};

// // 1. Response when fetching a User profile
interface UserProfile {
    uuid: string;
    email: string;
}

const userResponse: ApiResponse<UserProfile> = {
    status: "Success",
    statusCode: 200,
    data: {uuid: "USR123", email: "himanshu@test.com"}
}

// 2. Response when fetching a list of Product IDs
const productResponse: ApiResponse<number[]> = {
    status: "Success",
    statusCode: 200,
    data: [101, 102, 103]
}

// 2. Utility Types
// TypeScript comes with built-in "type operators" that take an existing type or interface, modify its rules, 
// and output a shiny new type.
interface Product {
    id: string;
    title: string;
    price: number;
    category: string;
}

// A. Partial<Type> (Make everything optional)
    // When to use it: Perfect for update/edit forms where a user might only change one or two fields, 
    // not the whole object.

// This acts like: { id?: string; title?: string; price?: number; category?: string; }
function updateProduct(id: string, fieldsToUpdate: Partial<Product>) {
    console.log(`Updating product ${id} with:`, fieldsToUpdate);
}
updateProduct("PROD-1", { price: 19.99 });

// B. Omit<Type, Keys> (Remove specific fields)
    // Omit creates a brand new type by copying your interface but ripping out the specific keys you tell it to.
    // When to use it: Perfect for creation endpoints. When a user creates a product, they don't supply an id 
    // (because the database generates it automatically).

// Creates a type with title, price, and category (no id!)
type NewProductInput = Omit<Product, "id">;
const createNewProduct = (input: NewProductInput) => {
    const databaseId = Math.random().toString();
    const finalProduct: Product = { id: databaseId, ...input };
    return finalProduct;
};

createNewProduct({ title: "Shoes", price: 50, category: "Apparel" });

// C. Pick<Type, Keys> (Keep ONLY specific fields)
// Pick is the exact opposite of Omit. It lets you select only a handful of properties from a massive interface.
    // When to use it: Perfect for summary lists or preview cards where you don't need a huge data payload, 
    // just a title and a price tag.
// Creates a strict type with ONLY title and price
type ProductPreview = Pick<Product, "title" | "price">;
const cardDisplay: ProductPreview = {
    title: "Minimalist Watch",
    price: 120
    // category: "Watches" // Error! Category was not Picked.
};

// D. Readonly<Type> (Lock everything down)
// Transforms all properties to readonly. Once initialized, no key inside this object can be reassigned.
const frozenProduct: Readonly<Product> = {
    id: "99",
    title: "Secure Safe",
    price: 500,
    category: "Security"
};

// frozenProduct.price = 450; // Error: Cannot assign to 'price' because it is a read-only property.



