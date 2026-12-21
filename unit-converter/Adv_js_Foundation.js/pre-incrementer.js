//THE PRE -INCREMENTER OPERATOR INCREMENETS THE VARIABLES VALUE 
//bEFORE THE RESULT OF THE INCREMENT IS USED IN AN EXPRESSION.

let curr =0
function getTicket(){
    return ++curr
}
console.log(`Guest 1, your ticket number is : ${getTicket()}`)
console.log(`Guest 2, your ticket number is : ${getTicket()}`)
console.log(`Guest 3, your ticket number is : ${getTicket()}`)