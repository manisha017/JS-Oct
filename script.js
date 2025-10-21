console.log('hello JS')
console.log('hello JS')
console.log('hello JS')
console.log('hello JS')


/*
variables can be declared in 3ways-
var keyword
let keyword
const keyword

*/


/*
var
it can be updated and also re-declared
*/


var a = 'hello guys'
var a = 'Arshad'
console.log(a);

/* 
let keyword
it can be updated but cant re-declared
*/

let t = 'let keyword'
 t = 'apple'
 console.log(t)


/*
const keyword
it cant be updated but cant re-declared

*/

const l = 'const keyword'
// l = 'a' //Assignment to constant variable.
console.log(l)


//string interpolation
//it will allow you to embed expressions in a string by using back ticks (``) 
//rather then using single quotes or double quotes

//console.log('apple' + ' a' + t + l + a ) //apple a          applea

console.log(`the summary of the reports ${t} and the string interpolation ${l} and another var ${a}`)


let example = {
    name : "Yogesh",
    age : 27,
    dob : "23/10/1997"
}

let c  =
console.log(example)
//objects are key value pairs in javascript
console.log(Object.keys(example))
console.log(Object.values(example))


//JSON.stringify---convert object to string
let s = JSON.stringify(example)
console.log(s)

//JSON.parse---convert string to object
console.log(JSON.parse(example))