const rainInWinter = [12, 14, 10, 8, 15, 20]
const totalRainInWinter = rainInWinter.reduce(function(total,current_sum){  //either use function or arrow function beside the closing parenthesis beside current_sum
    return total + current_sum
})

setTimeout(() =>{
    console.log(`Total rain in winter is ${totalRainInWinter} inches`)
},2000)