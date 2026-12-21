//Variable and function declarations are moved to the top
//  of their containing scope during the compilation phase, before code execution.
console.log(getStudentData())

function getStudentData() {
    return 'The students all failed 😢'
}