//inference 
// let a = 10 ;
// a="g" //error

// annotations
// let a : number ;
// a ='d' ;
// a =9 ;

// let product : any = {
//     name : "fan",
//     price : 100,
// }

// product.name = 2;//no error
// product.description.toLowerCase(); //no error

//-------------------------array in ts----------------------------- 

// let arr : string[] = ["s","ram","ravi"] 
// let rr  :number[] =[4,5,5,5,5,5,] 


// let inferredTags = ["genai", "langchain"]; // inferred: string[]
// inferredTags.push("mistral");  // fine
 //inferredTags.push(42);      // ❌ Error: number is not assignable to string
//  let random  :readonly string[] = ["ravi","arav"]
// random.push("jp") //error

// Allows both strings and numbers
// let myArr  :(string | number)[]  = [2,3,4,"sam","rab",38743,5,453,453] ; 

// -----------tuple ---------------------
// let location: [number, number] = [23.2599, 77.4126];      // [lat, lng] for Bhopal
// location.push(3) ;
// location[2] //error


// let ex  :[string , number] = ["savi",43]

//type alias 
//ek bar object ka type define krdo aur future me jitne object banaoge sabka bar bar type define krne ki jaurut ni h 

//  type Person = {
//     name : string ;
//     age : number ;
//     gender : string;
//  }

//  let user1 : Person = {
//     name : "raj" ,
//     age :6 ,
//     gender :"male"
//  }

//  let user2 : Person = {
//     name : "ram" ,
//     age :5 ,
//     gender :"male"
//  }


// const applyDiscount = (price :number , discount : number) : number  =>{
//     return price - (price*discount) ;
// }
// console.log(applyDiscount(100,0.1)); //90

// //classic function 
//  function add(a:number , b:number):number{
//     return a+b ;
//  }
//  console.log(add(3,4))

//default parameters
// function greet(name : string , greeting:string = "Hello") : string {
//     return `${greeting}, ${name}!`;
// }

// console.log(greet("Alice")); // "Hello, Alice!"
// console.log(greet("Bob", "Hi")); // "Hi, Bob!"

//optional parameters
// function userInfo(name: string, age?: number): string {
//  if (age){
//     return `Name: ${name}, Age: ${age}`;
//  } 
//  return `Name: ${name}, Age: Not provided`;
// }

// console.log(userInfo("Alice")); // "Name: Alice, Age: Not provided"
// console.log(userInfo("Bob", 30)); // "Name: Bob, Age: 30"

//void return type
// function logMessage(message: string): void {
//     console.log(message);
// }    
// logMessage("This is a log message."); // Logs: "This is a log message."

//throws error
// function throwError(message: string): never {
//     throw new Error(message);
// }
// throwError("This is an error."); // Throws an error and never returns

//functio with rest parameters

// function sumAll(...numbers:number[]):number{
//     return numbers.reduce((acc,curr)=> acc + curr, 0)
// }
// console.log(sumAll(2,3,4,5,6,7))
// type CreateUserInput = {
//   name: string;
//   email: string;
//   age: number;
//   isMentor: boolean;
//   batch: string;
// };


// function createUser(input : CreateUserInput){
//     const{name,email} = input ; 
//     return {name,email}
// }
// console.log(createUser({ name: "Aman", email: "aman@example.com", age: 21, isMentor: false, batch: "Kodr" }));

// //Union & literal types
// let userId: string | number;
// userId = "abc123"; // valid
// userId = 456;      // also valid
// // userId = true;   // ❌ Error: boolean is not assignable to string | number


// type PassCode = string | number;
// function logPasscode(code: PassCode) {
//     if(typeof code === "string") {
//         console.log(code.toUpperCase()); // ✅ Works fine
//     }
//     if(typeof code === "number") {
//         console.log(code.toFixed(2)); // ✅ Works fine
//     }
// }

//literal types
// let status: "success" | "error" | "pending";
// status = "success";
// status = "error";
// status = "pending";
// status = "completed"; // ❌ Error: Type '"completed"' is not assignable to type '"success" | "error" | "pending"'.

// type HttpMethod = "GET" | "POST" | "PUT" | "DELETE"|2;

// let method: HttpMethod;
// method = "GET";    // ✅ Valid
// method = "POST";   // ✅ Valid
// method = "PATCH";  // ❌ Error: Type '"PATCH"' is not assignable to type 'HttpMethod'.
// method = 2 ; // ✅ Valid



//object example union of literal types
 
// type User = {
//     id : number ;
//     name : string ;
// }

// type FetchData = 
// {status :200 , user : User} |
// {status :401 , message : string} 

// const response: FetchData = {
//     status: 200,
//     user: { id: 1, name: "John Doe" }
// };

// const response2: FetchData = {
//     status: 401,
//     message: "User not found"
// };


// function getUserData(response :FetchData): FetchData {
//     // Simulating a successful fetch
//     if(response.status=== 200) {
//     return {    
//     status: 200,
//     user: { id: 1, name: "John Doe" }
//   };
// } 
// // Simulating an unsuccessful fetch
//  return {
//     status: 401,
//     message: "User not found"
//   };   
// }

// console.log(getUserData(response2)) ; 


//----------------------extends example by interface--------------------------------
// interface User {
//     readonly id: number;
//     name: string;
//     email : string; 
// }

// interface Admin extends User {
//     role:"admin" ,
//     permissions : string[],
// }

// let adminUser: Admin  ; 
//let adminUser: {
//  role: "admin";
//  permissions: string[];
//  readonly id: number;
//  name: string;
//  email: string;
// }


//----------------------extends example by type alias--------------------------------
// type User = {
//     readonly id: number;
//     name: string;
//     email : string; 
// }

// type Admin = User & {
//     role:"admin" ,
//     permissions : string[],
//     name : number //overriding name property from string to number abhi error ni de rha kyuki type alias me override allowed h
// }
// //but 
// let user1: Admin ; 
// user1.name = 123 ; // now error because name is now a number in Admin type
// user1.name = "John"; // ❌ Error: Type 'string' is not assignable to type 'number' because we overrode the name property to be a number in Admin type

// //so, prefer interface because it immediately throws an error when you try to override a property, while type alias allows it.


//------------------------------any vs unknown--------------------------------
// let data : any = JSON.parse('{"status":"ok"}');
// data.status //no error no check 
// let data : unknown= JSON.parse('{"status":"ok"}');
//we have to check before using its property 
// if(typeof data == "object" && data!=null && "status" in data)
//     console.log(data.status)


//------------------------as---------------------------
//without as 
//  function fetchResponse1(){
//     return JSON.parse('{"status":"ok"}') ; //return type is any
//  }

//  function fetchResponse2(){
//     return JSON.parse('{"status":"ok"}') as {status:string} ; //return type is {status:string}
//  }

//-----------------------------satiesfie-------------------------------------

// interface User {
//     id: number;
//     name: string;
//     email: string;
//     role : "admin" | "user" | "guest";
// }


// let user : User= {
//     id: 1,
//     name: "John Doe",
//     email: "john@gmail.com",
//     role: "admin"
// }

// let user = {
//     id: 1,
//     name: "John Doe",
//     email: "john@gmail.com",
//     role: "admin"
// } satisfies User ; 
//let user: {
//     id: number;
//     name: string;
//     email: string;
//     role: "admin";
// }

//------------------------keyof------------------------------------
// interface User {
//     id: number;
//     name: string;
//     email: string;
//     role : "admin" | "user" | "guest";
// }
//type Keys = keyof User ; // "id" | "name" | "email" | "role" its a union of string literal types representing the keys of the User interface

//let key: Keys = "name"; // ✅ Valid`
//key = "role"; // ✅ Valid
// key = "age"; // ❌ Error: Type '"age"' is not assignable to type 'Keys' because "age" is not a key of the User interface 



//------------------------typeof------------------------------------
//it s used to get the type of a variable or expression. It can be used in type annotations to refer to the type of an existing variable or expression.

// let user = {
//     _id : '1',
//     name : "John Doe",
//     role : "employee"
// }

// type User = typeof user ; // User is now of type { _id: string; name: string; role: string; }

// let newUser : User  ; 
//if typeof present in rightside of assignment then its use in Typescript
//or agar left side me present h to its use in javascript 

//------------------------as const------------------------------------
//similar to object freeze
// let user = {
//     id: 1,
//     name: "John Doe",
//     age :33 ,
// } as const ; //user is now of type { readonly id: 1; readonly name: "John Doe"; readonly age: 33; } and all properties are readonly and their values are literal types

// user.name = "Jane Doe"; // ❌ Error: Cannot assign to 'name' because it is a read-only property

// delete user.age ; // ❌ Error: Cannot delete property 'age' because it is a read-only property  

// let num = 10 as const ; //num is now of type 10 and its value cannot be changed
// num = 20 ; // ❌ Error: Cannot assign to 'num' because it is a constant

// let userName = ["John", "Doe"] as const ; //userName is now of type readonly ["John", "Doe"] and its values cannot be changed
// userName[0] = "Jane" ; // ❌ Error: Cannot assign to '0' because it is a read-only property

//Generics 

// function getFirstElement(arr : number[]) {
//     return arr[0];
// }
// let firstNumber = getFirstElement([1, 2, 3]); // firstNumber is inferred as number

// function getAllElemnent(arr : (string | number)[]) {
//     return arr[0];
// }
// let firstElement = getAllElemnent([1, 2, 3, "fduj"]); // firstElement is inferred as string | number

//here we can use generics to make the function more flexible and type-safe

// function getFirstElement<T>(arr: T[]): T | undefined {
//     return arr[0];
// }

// let firstNumber = getFirstElement([1, 2, 3]); // firstNumber is inferred as number
// let firstString = getFirstElement(["a", "b", "c"]); 

//promise example with generics

// interface User  {
//     readonly id: number;
//     name: string;
//     email: string;
//     role : "admin" | "user" | "guest";  
// }
// function getUserData(id:number):Promise<User>{
//     return  Promise.resolve({
//         id: 1,
//         name: "John Doe",
//         email: " frf",
//         role: "admin"
//     })
// }
// type UserType = Awaited<ReturnType<typeof getUserData>> ; //promise ke andar jo type h usko extract krne k liye Awaited use hota h and ReturnType se function ka return type milta h
// //we will not generally use it but its good to know about it

//------------------------utility types------------------------------------
// interface User {
//     readonly id: number;
//     name: string;
//     email: string;
//     hashedPassword: string;
//     createdAt: Date;
//     updatedAt: Date;
// }

// these are DTO joki User se derive hue hai 
// type UserRequestBody = Pick<User, "name" | "email" | "id"> ; //only name and email properties are required in the request body

// type UserResponseBody = Omit<User, "hashedPassword" | "createdAt" | "updatedAt" | "id" | "dob"> ; //all properties except hashedPassword are required in the response body

// type UpdateUser = Partial<User>
//   //readonly id?: number;
//     // name?: string;
//     // email?: string;
//     // hashedPassword?: string;
//     // createdAt?: Date;
//     // updatedAt?: Date;

// type ReadOnlyUser = Readonly<User> 
//     // readonly id: number;
//     // readonly name: string;
//     // readonly email: string;
//     // readonly hashedPassword: string;
//     // readonly createdAt: Date;
//     // readonly updatedAt: Date;

//  type RequiredUser = Required<User>
//  //optional key bhi required hojati hai isme 
// // const user: RequiredUser = {
// //     _id: "1",
// //     email: "alice@example.com",
// //     hashedPassword: "hashedpassword",
// //     name: "Alice",
// //     createdAt: new Date(),
// //     updatedAt: new Date()
// // }


// const userCache: Record<string, User> = {
//     //key - string and its value is User type 
//     "user_1": {
//         id: 1,
//         email: "alice@example.com",
//         hashedPassword: "hashedpassword",
//         name: "Alice",
//         createdAt: new Date(),
//         updatedAt: new Date()
//     }
// }

//=============NonNullable======================
//union literal use case it wil remove null and undefined
// type Username = string | null | undefined | number | { firstName: string, lastName: string }

// type DefiniteUsername = NonNullable<Username>



// interface User {
//     email: string,
//     name: string,
//     getName(): string | undefined
// }

// class UserClass implements User {
//     readonly email: string
//     name: string
//     private readonly role: "admin" | "manager" | "employee"

//     getName(): string | undefined {
//         console.log(this.role)
//         return this.name
//     }

//     constructor(email: string, name: string, role: "admin" | "manager" | "employee") {
//         this.email = email
//         this.name = name
//         this.role = role
//     }
// }

// const user = new UserClass("alice@example.com", "Alice", "admin")
// user.getName() ; 
