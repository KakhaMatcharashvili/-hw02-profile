//  ჩემი პროფილის მოკლე ბარათი რომელიც იბეჭდება კონსოლში.

const firstName = "Kakha";
const lastName = "Matcharashvili";
const city = "Tbilisi";
const isLearning = true;
let age = 21;
let sessionsDone = 2;

sessionsDone = sessionsDone + 1;





console.log(`
===== MY PROFILE =====
Name: ${firstName}
LastName: ${lastName}
Age: ${age}
City: ${city}
Completed Lectures: ${sessionsDone}
Is Learning: ${isLearning}
======================
`);


console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isLearning);