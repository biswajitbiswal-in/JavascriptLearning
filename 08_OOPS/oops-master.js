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
// console.log(rahul.name);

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
// A class is a blueprint or template for creating objects. It defines the properties and methods that objects created from it can have.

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
// console.log(vehOne.make);

//*************Encapluslation******************
// Encapsulation is an OOP concept that combines data (properties) and methods into a single unit (class) and restricts direct access to some data to protect it from unauthorized modification.

class BankAccount{
    #balance =67770
    deposite(ammount){
        ammount = this.#balance
        return this.#balance
    }
    getBalance(){
        return this.#balance
    }
}
let acc = new BankAccount()
// console.log(acc.getBalance());

//************Abstraction************
// Abstraction is an OOP concept that hides complex implementation details and shows only the essential features of an object to the user.

// In simple words: Abstraction means showing what an object does rather than how it does it.

class coffeeMachine {
    start(){
        return `coffee machine is started`
    }
    brewCoffee(){
        //complex calculation
        return `brewing coffee`
    }

    pressStartButton(){
       let msg1 =  this.start()
        let msg2 = this.brewCoffee()
        return `${msg1}+${msg2}`
    }
}
let myMachine = new coffeeMachine()
// console.log(myMachine.start());
// console.log(myMachine.brewCoffee());


// console.log(myMachine.pressStartButton());



//****************polymorphisim*********************
// Polymorphism is an OOP concept in which a single method or interface can perform different tasks depending on the object using it.
class Bird{
    fly(){
        return `Flying..........`
    }
}
class penguin extends Bird{
    fly(){
        return `penguin cannot fly.........`
    }
}
let newBird = new Bird()
let peng = new penguin()

// console.log(newBird.fly());
// console.log(peng.fly());



//static method

// A static method is a method defined inside a class using the static keyword. It belongs to the class itself rather than its individual objects.

class Calculator{
    static add(a,b){
        return a+b
    }
}
// let sum = new Calculator()
// console.log(sum.add(3,4));

// console.log(Calculator.add(23,34));



// Getters and Setters

class Employee{
    #Salary;
    constructor(Name,Salary){
        if(Salary < 0){
            throw new Error("Salary not in negative ");
            
        }
        this.Name = Name
        this.#Salary = Salary
    }
    get Salary(){
        return `you are not allowed to see the salary `
    }
    set Salary(value){
        if(value < 0){
            console.error("Invalid Salary")
        }else{
            this.#Salary = value
        }
    }
}
let emp = new Employee("Biswajit",-70000)
console.log(emp.Salary);

