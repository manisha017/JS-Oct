//variables & types
//var,let,const
//commonly used-const

const greeting = 'Hello'
// greeting = "hi"
console.log(greeting)


let fullname = "Manisha"
fullname = 24
console.log(fullname)

//const--cannot reassign values to variables
//let--can reassign values

var lastName = 23
lastName= "pk"
console.log(lastName)

//var--can reassign values
//diff between var and let?
//var is function scoped and let is block scoped

var message = 'h'
function example(){
    if(true){
        message = 'hello var'
        console.log(message)
    }
    console.log(message)
}
console.log(message)
example()
//var is function scoped, meaning it belongs to entire function not just if block
//even though message was declared inside the if, its visible everywhere inside the function


function testLet(){
    if(true){
        let Letmessage = "hello let"
        console.log(Letmessage)
    }
   // console.log(Letmessage)
}
testLet()

//let is block scoped, so it exists only inside the {} where it was declared
//outside the block, it doesnt exists, thats why you are getting reference error



function testLet(){
    if(true){
        const constMessage = "hello const"
        console.log(constMessage)
    }
    console.log(constMessage)
}
testLet()

//const is also block scoped


//const constMessage ---this line will error --> const values should be initialised
function testLet(){
    if(true){
        constMessage = "hello const"
        console.log(constMessage)
    }
    console.log(constMessage)
}
testLet()


//21st Oct--Objects--will hold key value pairs
let acc  = {
    name : 'Girish',
    Industry : 'IBM'
}

let k = Object.keys(acc) //Object is a class, keys is a method
console.log('keys ---' + k)
//utility methods
//Object.keys(obj)--return an array of all keys
//Object.values(obj)---return an array of all values
//Object.entries(obj)--return key value pairs as arrays

console.log(Object.keys(acc));
console.log(Object.values(acc));
console.log(Object.entries(acc));

//1. dot notation
acc.location = 'Hyd'
console.log(acc)

//2.Bracket notation
acc['rollNumber'] = 12//object[key]
console.log(acc)

//3.spread operator--------if you want to create a new object instead of modifying exisitng one
//and it is also used to add a key value pair
acc = {...acc,companyName : 'HCL'}
console.log(acc)

//4.Using Object.assign()
Object.assign(acc, {revenue:10000})
console.log(acc)




//Loops and iteration-- used to repeat actions on arrays or list
//Adding key value pair dynamically
//suppose you want to add Key and value dynamically in account Object from extraData Object
let account = {name:'Vaibhav'}
let extraData = {industry:'CloudData', location:'Hyd'}

for(let key in extraData){
    account[key] = extraData[key]
}
console.log(account)



let arrayOfNames = ['Abhi','Vaibhav','Girish']
for(let i=0; i<arrayOfNames.length; i++ )
{
        console.log(arrayOfNames[i])
}

for(let count in arrayOfNames ){
    console.log(arrayOfNames[count])
}



//assignments on For loop
//1.write a for loop to print number from 1 to 10 and 10 to 1
//2.Object Let student = {name:'Abhi', grade: 'A'}
//Output
//name : Abhi
//grade : A
//3.write a for loop to increate salary by 100 and print values..lets say initialy salary is 10