let user = {
    name: "Zarina",
    age: 32,
    email: "aaa@.ru",
    city: "Vld",
}
console.log(user)
user.isAdmin = true;
console.log(user)
delete user.city;
console.log(user)

for (let key in user) {
    console.log(user[key])
}





let car = {
    engine: {
        power: 98,
        type: "petrol",
    }
}
console.log("Мощность:", car.engine.power)






let products = [
    {name: "Молоко", price: 60},
    {name: "Хлеб", price: 40},
    {name: "Сыр", price: 200}
];


products.forEach((el) =>{
    if (el.price > 50)
        console.log(el)
})

let sum = 0;

products.forEach((el) => {
    sum += el.price
})

let price2 = sum / products.length;

console.log("в среднем:", price2, "руб");

products.nev = {name: "Вино", price: 1000};
for (let key in products){
    console.log(products[key]);
}
