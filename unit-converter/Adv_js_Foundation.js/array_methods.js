const dailyStepsArr = [1000, 1200, 800, 1500, 1100, 1900, 1300]

// .every() returns true if every item passes the test.
const areAllOver10k = dailyStepsArr.every(function(stepCount) {
    return stepCount >= 10000
})

// console.log(areAllOver10k)
// .some() returns true if one or more items pass the test.
const areSomeOver10k = dailyStepsArr.some(function(stepCount) {
    return stepCount >= 10000
})

console.log(areSomeOver10k)
const sentence = "I love you with all my heart!"

console.log(sentence.replaceAll(/\b(love|heart)\b/g, function(){
    return '💜'
}))

//love
//heart
//I undefined you with all my undefined!

const text = "Please switch off the WIFI before you leave."

const regex = /wifi/gi

const doesMatch = regex.test(text) //boolean

console.log(doesMatch)