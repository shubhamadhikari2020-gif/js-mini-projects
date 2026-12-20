const favouriteFilm = {
    title: "Top Gun",
    year: "1986",
    genre: "action",
    star: "Tom Cruise",
    director: "Tony Scott"
}

const {title, year, genre, star, director} = favouriteFilm

// const title = favouriteFilm.title
// const year = favouriteFilm.year
// const genre = favouriteFilm.genre
// const star = favouriteFilm.star
// const director = favouriteFilm.director

console.log(`My favourite film is ${title} starring ${star}. It's an ${genre} film that was directed by ${director} and released in ${year}.`)

//destructing challenege
const dreamBike ={
    name: "xsr 900",
    year:"2020",
    color: "black",
    engine: "847cc",
    topspeed: "250lm/hr"
}

name = dreamBike.name
color = dreamBike.color
year= dreamBike.year
engine = dreamBike.engine
top_speed = dreamBike.top_speed
 message= "my dream bike is a ${name}, it's ${color}, ${top_speed} and has an engine of ${engine} and was released in ${year}"