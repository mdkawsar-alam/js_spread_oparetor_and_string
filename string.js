// let text = "Hello    World";
// console.log(text.length);
// let city = "DhaKa";
// console.log(city.toUpperCase);

// let text = "JavaScript Masterclass";
// console.log(text.slice(0, 10)); 
// console.log(text.slice(11)); 

// let fruits = "apple ,banana,mango,orange";

// console.log(fruits.split(" ,"));


// let sentence = "I love JavaScript!";

// if (sentence.includes(" hello")) {
//     console.log( " i am front end developer");
    
    
// }
// else{
//     console.log(" i am not developer");
    
// }


function checkEmail(email) {
  // Check length
  if (email.length < 10) {
    return "Email too short!";
  }

  // Check for '@'
  if (!email.includes("@")) {
    return "Invalid Email! '@' missing.";
  }

  // Split into username and domain
  let parts = email.split("@");
  let username = parts[0];
  let domain = parts[1];

  // Convert username to uppercase
  let upperUser = username.toUpperCase();

  // Extract main domain
  let mainDomain = domain.slice(0, domain.indexOf("."));

  return `
Email is valid!
Username: ${upperUser}
Domain: ${mainDomain}
Full Domain: ${domain}
Length: ${email.length}
  `;
}

// Testing the function
console.log(checkEmail("dsfdsstudent@gmail.com"));
// console.log(checkEmail("ab@bd.com"));
// console.log(checkEmail("wrongemail.com"));

