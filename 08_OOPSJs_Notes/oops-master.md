# JavaScript Notes: Objects, Prototype Chain, Classes & Inheritance

---

## 1. Object Literal and `this`

```javascript
let car = {
    make: "toyota",
    model: "camry",
    year: 2020,
    start: function () {
        return `${this.make} car got started in ${this.year}`
    }
}
console.log(car.start()) // toyota car got started in 2020
```

- A function stored inside an object is called a **method**.
- `this` inside a method points to the **object that called it** (here `car`).
- Use **template literals** (`` `...${value}` ``) to embed values in strings.

---

## 2. Constructor Function

```javascript
function Person(name, age) {
    this.name = name
    this.age = age
}
let rahul = new Person("Biswajit", 23)
console.log(rahul.name) // Biswajit
```

- A constructor function is a normal function used with the `new` keyword.
- Convention: constructor names start with a **capital letter** (`Person`).
- The variable name (`rahul`) is just a label; the data inside is `"Biswajit"`.

### What `new` does (4 steps)

1. Creates a new empty object `{}`
2. Links that object's prototype to `Person.prototype`
3. Runs the function with `this` = the new object
4. Returns the new object (unless the function returns another object)

---

## 3. Prototype & Prototype Chain

```javascript
function Animal(type) {
    this.type = type
}
Animal.prototype.speak = function () {
    return `${this.type} makes sound`
}
let dog = new Animal("dog")
console.log(dog.speak()) // dog makes sound
```

### Key terms

| Term | Meaning |
|------|---------|
| `Animal.prototype` | An object that holds shared properties/methods for all instances |
| `dog.__proto__` | The hidden link from the instance to `Animal.prototype` |
| `Object.getPrototypeOf(dog)` | The modern, recommended way to read that link |
| Prototype chain | The chain of `__proto__` links JS follows to look up a property |

### Why use `prototype`?

If `speak` is defined **inside** the constructor, every object gets its **own copy** (wastes memory).
If it is defined on `prototype`, **one copy is shared** by all instances.

### How lookup works

When you call `dog.speak()`:

1. Look in `dog` itself, not found
2. Look in `Animal.prototype`, **found**, so run it
3. (If still not found) look in `Object.prototype`
4. (If still not found) reach `null` and get `undefined` (or a `TypeError` if you call it)

```
dog  -->  Animal.prototype  -->  Object.prototype  -->  null
```

### Verify it

```javascript
console.log(dog.__proto__ === Animal.prototype)        // true
console.log(Animal.prototype.__proto__ === Object.prototype) // true
console.log(Object.prototype.__proto__)                // null
console.log(dog.hasOwnProperty("type"))                // true  (own property)
console.log(dog.hasOwnProperty("speak"))               // false (inherited)
```

---

## 4. Extending Built-ins (Custom Array Method)

```javascript
Array.prototype.Biswajit = function () {
    return `custom method ${this}`
}

let myArray = [1, 2, 3]
console.log(myArray.Biswajit()) // custom method 1,2,3

let myNewArray = [1, 2, 3, 45, 4546]
console.log(myNewArray.Biswajit()) // custom method 1,2,3,45,4546
```

- Adding a method to `Array.prototype` makes it available on **every array**.
- `${this}` converts the array to a string (`1,2,3`).

> **Warning:** Modifying built-in prototypes is **bad practice** in real projects. It can clash with future JS features or libraries, and it shows up in `for...in` loops. Use it only for learning.

---

## 5. Classes in JavaScript

```javascript
class Vehicle {
    constructor(make, model) {
        this.make = make
        this.model = model
    }
    start() {
        return `${this.model} is a car from ${this.make}`
    }
}

let vehOne = new Vehicle("Tata", "Nexon")
console.log(vehOne.make)    // Tata
console.log(vehOne.start()) // Nexon is a car from Tata
```

- `class` is **syntactic sugar** over constructor functions and prototypes. Under the hood it still uses the prototype chain.
- `constructor()` runs automatically when you use `new`.
- Methods written inside a class (like `start`) are placed on `Vehicle.prototype`, so they are **shared**, not copied.
- Class names should start with a capital letter (`Vehicle`, not `veichle`).

### Class vs constructor function

| Feature | Constructor function | Class |
|---------|---------------------|-------|
| Methods | Added manually via `.prototype` | Written inside the class body |
| Needs `new`? | Yes (forgetting it causes bugs) | Yes (throws an error if missing) |
| Hoisted? | Yes | No (cannot use before declaration) |
| Readability | Okay | Cleaner |

---

## 6. Inheritance with `extends`

```javascript
class Car extends Vehicle {
    drive() {
        return `${this.make} this is the example of inheritance`
    }
}

let myCar = new Car("Toyota", "fortuner")
console.log(myCar.start()) // fortuner is a car from Toyota  (from Vehicle)
console.log(myCar.drive()) // Toyota this is the example of inheritance (from Car)
```

- `extends` makes `Car` a **child (subclass)** of `Vehicle` (the **parent / superclass**).
- `Car` gets all of `Vehicle`'s methods (`start`) and can add its own (`drive`).
- `Car` has no constructor of its own here, so JS automatically uses the parent's constructor.

### Prototype chain of `myCar`

```
myCar  -->  Car.prototype  -->  Vehicle.prototype  -->  Object.prototype  -->  null
```

`myCar.start()` is not on `myCar` or `Car.prototype`, so JS finds it on `Vehicle.prototype`.

---

## 7. `super` Keyword (Important Extension)

If the child needs its **own constructor**, it must call `super()` **before** using `this`.

```javascript
class Car extends Vehicle {
    constructor(make, model, color) {
        super(make, model)   // calls Vehicle's constructor
        this.color = color
    }
    drive() {
        return `${this.make} ${this.model} is driving in ${this.color}`
    }
    start() {
        return super.start() + " (Car version)" // call parent's method
    }
}
```

- `super(...)` inside the constructor calls the parent constructor.
- `super.method()` calls a parent's method (useful when **overriding**).
- Forgetting `super()` gives: `ReferenceError: Must call super constructor...`

### Method overriding

If the child defines a method with the **same name** as the parent, the child's version is found first in the chain and wins.

---

## 8. Quick Summary

- Every object has a hidden link (`__proto__`) to another object, its **prototype**.
- JS looks up properties by walking the **prototype chain** until it hits `null`.
- Methods on `prototype` are **shared** across all instances.
- `class` is a cleaner syntax for the same prototype mechanism.
- `extends` sets up inheritance; `super` accesses the parent.
- Avoid modifying built-in prototypes like `Array.prototype` in real code.

---

## 9. Common Interview Questions

1. **What is the prototype chain?**
   The chain of linked objects JS searches through to find a property or method.
2. **Difference between `__proto__` and `prototype`?**
   `prototype` is a property on **constructor functions/classes**. `__proto__` is the link on **instances** that points to that prototype.
3. **Are JS classes real classes?**
   No, they are syntactic sugar over prototype-based inheritance.
4. **What does `new` do?**
   Creates an object, links its prototype, runs the constructor with `this`, and returns the object.
5. **Why use `super()`?**
   To run the parent constructor before the child can use `this`.
