//template literals : to make multiple strings cleaner, easier and more redeability
//earlier we useed to concat multiple strings using '+' which makes people confusing hard to understand

let name='basu';
const DOB ='27/07/2000';

console.log(`my name is ${name} and my birthday is on ${DOB}`);


//comparison operators 
//1.(==) compares only value
let fname="5";
const lname=5;

console.log(fname==lname);//even one is variable and another is number still the answer is true bcoz its comparing value

//2.(===) compares value along with datatype
let sname="";