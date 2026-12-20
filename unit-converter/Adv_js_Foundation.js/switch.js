export function selectItem(item){
    let price =0
    switch(item){
        case "prawns":
            price = 350
            break
        case "roopchand":
            price = 140
            break
        case "rohu":
            price = 150
            break
        case "hilsha":
            price = 400
            break
        default:
            price =0
            return `sorry we dont sell that ${item}`
            break
        }
    return `you selected ${item} and the price is ${price}`
}
console.log(selectItem("hilsha"))