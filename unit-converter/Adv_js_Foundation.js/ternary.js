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

//complex ternaryy operator
const exe_time3= 100
const message3= exe_time3<10? "aim for more time":exe_time3 < 50 ? "very bad" :" well well"
console.log(message3)

//short mini game

const playergame =3
const correctanswer=90
const message4= playergame === correctanswer ? " you are correct" 
: playergame < correctanswer ? "think of a bigger number"
: playergame > correctanswer ? "your answer is too high": "you fool"
console.log(message4)