const ages = [1,2,3,5,6,7,89,0,55,32,19]
const adult = ages.filter(function(age){
    if(age > 18){
        return true
    } else{
        return false
    }
})
console.log(adult)