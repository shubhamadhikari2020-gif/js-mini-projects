const dateSnapshot = new Date();

const year = dateSnapshot.getFullYear();
const month = String(dateSnapshot.getMonth() + 1).padStart(2, '0');
const day = String(dateSnapshot.getDate()).padStart(2, '0');
const hours = String(dateSnapshot.getHours()).padStart(2, '0');
const minutes = String(dateSnapshot.getMinutes()).padStart(2, '0');

console.log(`${year}-${month}-${day} ${hours}:${minutes}`);
// Output: 2026-12-21 16:00

function checkUsername(username){
    if (username){
        console.log(`Welcome, ${username}!`)

    } else {
        console.log("Please provide a username.")
        throw new Error("Username is required.")

    console.log("This line will not be executed if an error is thrown.")
    }
}
console.log(checkUsername())x