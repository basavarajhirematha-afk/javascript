//coercion : converts one datatype to another datatype
// two types in 
// 1.implicit works internally/automatically by js and 
// 2.explicit manully we have to convert datatype


// 1.implicit
console.log("10"+5);//before its concat converting 5 as a string 

console.log("10"-3);//here its considering as operator thats the reason 10 converting as integer

console.log("25"*8);

// 1.explicit
let age=45;
console.log(String(age));

const name=76384;
console.log(BigInt(name));



