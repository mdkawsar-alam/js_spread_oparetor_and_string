//  const orginal=["emon", "rakib", "sakib"];
//  const orginal2=["jakir","onik"]
//  const copiedArray= [...orginal,...orginal2];

// //  console.log(orginal);
//  console.log(copiedArray);
 
//   const sum=(a,b,c,d)=>{
//     return a+b+c+d;

//   }
//   const numbers=[14,18,17,19]
//    console.log(sum(...numbers));
   

// const person= {
//     name:"sakib",
//     age:25
// }
// console.log(person);

// const update={...person, city:"dhaka"}
//  console.log(update);

// const name=" kawsar"
 
// console.log(...name);


 
// distructuring
// const person= {
//     name:"sakib",
//     age:25,
//     city:"dhaka"
// }

//  const {name, age,city } =person;
//  console.log(person.city);
//   console.log(person.name);
 
 
// console.log(city);

const numbers = [1, 2, 3, 4, 5];

const [a, ...others] = numbers;
console.log(a); // 1
console.log(others);
