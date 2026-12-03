let car = {
    make:"toyota",
    model:"camry",
    year:2020,
    start : function () {
        return `${this.make} car got started in ${this.year}`
    }
}
// console.log(car.start())

function Person(name,age){
    this.name = name
    this.age  = age

}
let rahul = new Person("Biswajit",23)
console.log(rahul.name);

//*************************Prototype chain************************************
function Animal(type){
    this.type = type
}
Animal.prototype.speak = function(){
    return `${this.type} makes sound`
}
let dog = new Animal("dog")
// console.log(dog.speak());


Array.prototype.Biswajit = function() {
    return `custom method ${this} `
    
}

let myArray = [1,2,3]
// console.log(myArray.Biswajit());

let myNewArray = [1,2,3,45,4546]
// console.log(myNewArray.Biswajit());



//***********class in js**************/

class veichle{
    constructor(make,model){
        this.make = make
        this.model  = model
    }
    start(){
        return `${this.model} is a car from ${this.make}`
    }
}
class Car extends veichle{
    drive(){
        return `${this.make}this is the example of inheritance`
    }
}
let myCar = new Car("Toyota","fortuner")
// console.log(myCar.start());
// console.log(myCar.drive());


let vehOne = new veichle("Tata","Nexon")
console.log(vehOne.make);

