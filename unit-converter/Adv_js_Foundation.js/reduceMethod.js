const rainInWinter = [12, 14, 10, 8, 15, 20]
const totalRainInWinter = rainInWinter.reduce(function(total,current_sum){  //either use function or arrow function beside the closing parenthesis beside current_sum
    return total + current_sum
})

setTimeout(() =>{
    console.log(`Total rain in winter is ${totalRainInWinter} inches`)
},2000)


export const studentsArr = [
    {
        name: 'Mike',
        grade: 75
    },
    {
        name: 'Emma',
        grade: 83
    },
    {
        name: 'Seth',
        grade: 66
    }
]

function calculateClassAverage(studentsArr) {
    const totalGrades = studentsArr.reduce(function(total, currentStudent) {
        return total + currentStudent.grade
    }, 0)
    return totalGrades / studentsArr.length
}

console.log(calculateClassAverage(studentsArr))