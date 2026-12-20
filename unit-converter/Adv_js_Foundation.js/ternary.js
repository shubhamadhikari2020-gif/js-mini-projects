const exe_time = 20
let message=" "
if(exe_time < 10){
    message="aim for more time"
}
else{
    message="good job"
}
console.log(message)

//if-else vs ternary operator
const exe_time2= 20
const message2= exe_time2<10? "aim for more time":"doing good!"
console.log(message2)

const exe_time2= 100
const message2= exe_time2<10? "aim for more time":exe_time2 < 50 ? "very bad" :" well well"
console.log(message2)