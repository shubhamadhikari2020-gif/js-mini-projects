const ages = [1,2,3,5,6,7,89,0,55,32,19]
const adult = ages.filter(function(age){
    if(age > 18){
        return true
    } 
})
console.log(adult)

//other way of filter adults

const ages1 = [1,2,3,5,6,7,89,0,55,32,19]
const adult1 = ages1.filter(function(i){
    return i > 18
})
console.log(adult1)
const child = ages1.filter(function(i){
    return i < 18
})
console.log(child)

const series = [
    {
        name: 'The Wire',
        location: 'Baltimore',
        lengthInHours : 60,
        genres: ['action', 'thriller', 'detective', 'suspense']
    },
    {
        name: 'Game of Thrones',
        location: 'Westeros and Essos',
        lengthInHours : 70.25,
        genres: ['fantasy', 'action', 'tragedy']
    },
    {
        name: 'Friends',
        location: 'New York',
        lengthInHours : 85,
        genres: ['comedy', 'romance', 'drama']
    },
    {
        name: 'The Walking Dead',
        location: 'Atlanta',
        lengthInHours : 131,
        genres: ['zombie', 'apocalypse', 'thriller', 'suspense']
    },
    {
        name: 'The Big Bang Theory',
        location: 'Pasadena',
        lengthInHours : 139,
        genres: ['comedy', 'romance', 'sitcom']
    }
]

const ans =series.filter(function(i){
    return i.genres.includes('thriller')
})
console.table(ans)