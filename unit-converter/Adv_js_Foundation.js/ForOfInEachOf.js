//LoopBest ForGives Youfor...ofArrays, Strings, Sets, Maps
// for...in ObjectsKeys (property names).
// forEach()Arrays (method)Value, Index, Array

const fruits = ['apple', 'banana', 'cherry'];
for (const i of fruits){
    console.log(i);
}

//for...in

const user ={ name: 'Sipher',age:30}
for(const j in user){
    console.log(j,user[j])
}

//forEach()
fruits.forEach((fruit,index)=>{
    console.log(fruit,index)
})

const numbers =[1,2,3,4,5,6,7788]
console.log(numbers.includes(4444))