const ages = [1,2,3,5,6,7,89,0,55,32,19]
const adult = ages.filter(function(age){
    if(age > 18){
        return true
    } 
})
console.log(adult)

//other way of filter adults

const ages1 = [1,2,3,5,6,7,89,0,55,32,19]
const adult1 = ages1.filter(function(age){
    return age > 18
})
console.log(adult1)
const child = ages1.filter(function(age){
    return age <18
})
console.log(child)