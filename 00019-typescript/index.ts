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




