//Datatypes
//1. string
function strings()
{
    let name='basu';
    const lname="N";
    console.log(typeof name, typeof lname)
    console.log(name, lname);
}
strings();

//2. number can print both number and decimal
function numbers()
{
    let age=25;
    const DOB=27.94;
    console.log(age,DOB);
}
numbers();

//Boolean 
function booleann()
{
    let age=25;
    if(age==25)
    {
        console.log(true);
    }
    else
    {
        console.log(false);
    }
    
}
booleann()

//undefined
let g; //declares a variable but not assigned any value for that 
console.log(g);

//null
let h=null;
console.log(h); //when we dont know the value as of now but u wanted use it in the future

//symbol 
let bags=Symbol("geek"); 
let bag=Symbol("geek");

console.log (bags===bag); //even both looks same they are diffarent because when use symbol it creates unique value
//when we go for Symbol : for large/conflicts projects/frameworks when multiple dev use the same variable for
//same value but u want diffarence them using symbol we can achieve 

//bigint
let bignum=45683773298473867268374923n; //when u want to send big nums and dont want decimal values we go for it
console.log(bignum);         //n is mandatory

 
