# JavaScript OOP Notes (Beginner + Interview Focused)

Topics covered: **Encapsulation, Abstraction, Polymorphism, Static Methods, Getters & Setters**

---

## 1. Encapsulation

**Definition:** Bundling data (properties) and methods into one unit (a class) and **restricting direct access** to some data so it can't be changed by mistake.

**In simple words:** Keep data private, give controlled access through methods.

### Your code

```js
class BankAccount{
    #balance = 67770
    deposite(ammount){
        ammount = this.#balance
        return this.#balance
    }
    getBalance(){
        return this.#balance
    }
}
let acc = new BankAccount()
```

### Line by line

| Line | Meaning |
|---|---|
| `class BankAccount{` | Creates a class (a blueprint for objects). |
| `#balance = 67770` | `#` makes the property **private**. It can only be used *inside* the class. Starting value is 67770. |
| `deposite(ammount){` | A method that is supposed to add money. |
| `ammount = this.#balance` | ⚠️ **Bug.** This overwrites the input with the balance. It should be `this.#balance += ammount`. |
| `return this.#balance` | Returns the balance. |
| `getBalance(){ return this.#balance }` | A public method to **read** the private balance. |
| `let acc = new BankAccount()` | Creates an object (instance) of the class. |

### Corrected version

```js
class BankAccount {
  #balance = 67770;

  deposit(amount) {
    if (amount <= 0) throw new Error("Invalid amount");
    this.#balance += amount;   // add money
    return this.#balance;
  }

  getBalance() {
    return this.#balance;
  }
}

const acc = new BankAccount();
acc.deposit(1000);
console.log(acc.getBalance()); // 68770
console.log(acc.#balance);     // ❌ SyntaxError: private field
```

**Key points**
- `#` = true privacy (enforced by the language).
- Outside code can't touch `#balance`; it must use methods.
- Methods can add **validation** (e.g., no negative deposits).

---

## 2. Abstraction

**Definition:** Hiding complex implementation details and showing only the essential features.

**In simple words:** Show **what** an object does, not **how** it does it.

**Real-life example:** You press one button on a coffee machine. You don't see the heating, grinding, or pumping.

### Your code

```js
class coffeeMachine {
    start(){
        return `coffee machine is started`
    }
    brewCoffee(){
        //complex calculation
        return `brewing coffee`
    }
    pressStartButton(){
       let msg1 = this.start()
       let msg2 = this.brewCoffee()
       return `${msg1}+${msg2}`
    }
}
let myMachine = new coffeeMachine()
```

### Line by line

| Line | Meaning |
|---|---|
| `start()` | Internal step: starts the machine. |
| `brewCoffee()` | Internal step: the "complex" part is hidden here. |
| `pressStartButton()` | The **simple public interface**. It calls both steps for the user. |
| `this.start()` | `this` = the current object, so it calls its own method. |
| `` `${msg1}+${msg2}` `` | Template literal: joins both messages. Output: `coffee machine is started+brewing coffee`. |
| `new coffeeMachine()` | Creates the machine object. |

**Usage**

```js
console.log(myMachine.pressStartButton());
// coffee machine is started+brewing coffee
```

💡 *Tip:* Class names are conventionally **PascalCase** → `CoffeeMachine`.

---

## 3. Polymorphism

**Definition:** One method name/interface behaves **differently** depending on the object using it.

**In simple words:** "Many forms." Same method name, different behavior.

In JavaScript this is mainly done with **method overriding** (a child class redefines a parent's method).

### Your code

```js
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
```

### Line by line

| Line | Meaning |
|---|---|
| `class Bird` | Parent (base) class. |
| `fly()` | Default behavior: flying. |
| `class penguin extends Bird` | `extends` = inheritance. Penguin gets everything Bird has. |
| `fly()` (in penguin) | **Overrides** the parent's `fly()` with new behavior. |
| `new Bird()` / `new penguin()` | Create one object of each. |

**Output**

```js
console.log(newBird.fly()); // Flying..........
console.log(peng.fly());    // penguin cannot fly.........
```

Same call `.fly()`, different result → **polymorphism**.

---

## 4. Static Methods

**Definition:** A method defined with the `static` keyword. It belongs to the **class itself**, not to objects.

### Your code

```js
class Calculator{
    static add(a,b){
        return a+b
    }
}
```

### Line by line

| Line | Meaning |
|---|---|
| `static add(a,b)` | A static method; call it on the class. |
| `return a+b` | Returns the sum. |

```js
console.log(Calculator.add(23, 34)); // 57  ✅

let sum = new Calculator();
console.log(sum.add(3, 4));          // ❌ TypeError: sum.add is not a function
```

**Why the second one fails:** static methods are *not* available on instances.

**When to use:** utility/helper functions that don't need object data (e.g., `Math.max()`, `Array.isArray()`, `Date.now()`).

---

## 5. Getters and Setters

**Definition:** Special methods that let you **read** (`get`) and **write** (`set`) a property while controlling how it happens.

### Your code

```js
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
```

### Line by line

| Line | Meaning |
|---|---|
| `#Salary;` | Declares a private field (no value yet). |
| `constructor(Name, Salary)` | Runs automatically on `new Employee(...)`. Sets up the object. |
| `if(Salary < 0) throw new Error(...)` | Validation: stops creation if salary is negative. |
| `this.Name = Name` | Public property. |
| `this.#Salary = Salary` | Stores salary in the private field. |
| `get Salary()` | Runs when you **read** `emp.Salary`. Here it hides the real salary. |
| `set Salary(value)` | Runs when you **assign** `emp.Salary = 5000`. Validates before saving. |
| `new Employee("Biswajit", -70000)` | ⚠️ Salary is negative → constructor **throws an error**, so the program stops here. |
| `console.log(emp.Salary)` | Never reached because of the error above. |

### Fixed example

```js
let emp = new Employee("Biswajit", 70000);
console.log(emp.Salary);   // you are not allowed to see the salary
emp.Salary = 90000;        // setter runs, valid → saved
emp.Salary = -5;           // setter runs → "Invalid Salary"
```

**Notes**
- Getters/setters are used like properties: `emp.Salary`, **not** `emp.Salary()`.
- Getter/setter name (`Salary`) differs from the private field (`#Salary`). That's required; the same name would clash.

---

## 6. Bugs Found in the Code (Quick Summary)

| Where | Problem | Fix |
|---|---|---|
| `BankAccount.deposite` | `ammount = this.#balance` overwrites the input; no money is added. | `this.#balance += amount` |
| `Calculator` | `new Calculator().add()` fails. | Use `Calculator.add()` |
| `Employee` | Negative salary in constructor throws error. | Pass a positive salary. |
| Naming | `deposite`, `ammount`, `coffeeMachine`, `penguin` | `deposit`, `amount`, `CoffeeMachine`, `Penguin` |

---

## 7. Interview Questions & Short Answers

### General OOP

**Q1. What are the four pillars of OOP?**
Encapsulation, Abstraction, Inheritance, Polymorphism.

**Q2. What is a class?**
A blueprint for creating objects. In JS it's syntactic sugar over prototypes.

**Q3. What is an object / instance?**
A real item created from a class using `new`.

**Q4. What is a constructor?**
A special method that runs automatically when an object is created, used to initialize properties.

**Q5. What does `this` mean in a class?**
The current object calling the method.

**Q6. What is inheritance?**
A child class reusing properties/methods of a parent using `extends`.

### Encapsulation

**Q7. What is encapsulation?**
Wrapping data and methods together and restricting direct access to the data.

**Q8. How do you make a property private in JS?**
Prefix with `#` (e.g., `#balance`). Older convention: `_balance` (not truly private).

**Q9. `#private` vs `_underscore`?**
`#` is enforced by the language. `_` is only a naming convention; it can still be accessed.

**Q10. Why use encapsulation?**
Protects data, allows validation, and makes code easier to maintain.

**Q11. Can you access `#balance` outside the class?**
No. It causes a SyntaxError.

### Abstraction

**Q12. What is abstraction?**
Hiding complex details and exposing only what's necessary.

**Q13. Difference between abstraction and encapsulation?**
- **Abstraction:** hides *complexity* (design level, "what it does").
- **Encapsulation:** hides *data* (implementation level, "protecting data").

**Q14. Real-life example of abstraction?**
Car steering, ATM, coffee machine button.

**Q15. Does JS have abstract classes?**
Not built-in. You can simulate one by throwing an error if `new.target === ClassName`.

### Polymorphism

**Q16. What is polymorphism?**
One method name, different behavior depending on the object.

**Q17. How is polymorphism achieved in JS?**
Mainly **method overriding** via inheritance.

**Q18. Does JS support method overloading?**
Not natively. A later method with the same name replaces the earlier one. Use default params or check `arguments`/rest params instead.

**Q19. Overriding vs overloading?**
Overriding: child redefines parent's method. Overloading: same name, different parameters (not native in JS).

**Q20. What is `super`?**
Keyword to call the parent's constructor (`super()`) or methods (`super.fly()`).

### Static Methods

**Q21. What is a static method?**
A method that belongs to the class, called as `ClassName.method()`.

**Q22. Can an object call a static method?**
No. Only the class can.

**Q23. Can a static method access `this`?**
Yes, but `this` refers to the **class**, not an instance. So it can't access instance properties.

**Q24. Give built-in static examples.**
`Math.random()`, `Object.keys()`, `Array.isArray()`, `Date.now()`.

**Q25. When should you use static?**
For utilities/helpers that don't depend on object data.

### Getters and Setters

**Q26. What are getters and setters?**
Methods that run when a property is read (`get`) or assigned (`set`).

**Q27. Why use them?**
For validation, computed values, and controlled access to private data.

**Q28. Do you call a getter with `()`?**
No. Use it like a property: `emp.Salary`.

**Q29. What happens if there's a getter but no setter?**
The property is read-only. Assignments are ignored (or throw an error in strict mode/classes).

**Q30. Can a constructor throw an error?**
Yes. If it does, the object isn't created.

---

## 8. FAQs

**Is a JS class a real class like Java?**
No. It's syntactic sugar over **prototype-based** inheritance.

**Can a class have multiple constructors?**
No. Only one `constructor` per class.

**Can I extend more than one class?**
No. JS supports single inheritance only. (Use mixins for multiple behaviors.)

**What if I forget `new`?**
Calling a class without `new` throws a `TypeError`.

**Are private methods possible?**
Yes: `#helper() { ... }` inside a class.

**Is `#balance` the same as `balance`?**
No. They're different names. The `#` is part of the name.

**Can a private field be inherited by a child class?**
No. Private fields are only accessible within the class that declares them.

---

## 9. Quick Cheat Sheet

| Concept | One-liner | Keyword / Syntax |
|---|---|---|
| Encapsulation | Hide data, expose methods | `#field` |
| Abstraction | Hide complexity, show essentials | Simple public methods |
| Inheritance | Reuse parent code | `extends`, `super` |
| Polymorphism | Same method, different behavior | Method overriding |
| Static | Belongs to class | `static` |
| Getter | Read a property | `get name(){}` |
| Setter | Write a property with validation | `set name(v){}` |

---

## 10. Practice Task

Combine all concepts:

```js
class Person {
  #age;
  static count = 0;

  constructor(name, age) {
    this.name = name;
    this.age = age;          // uses the setter
    Person.count++;
  }

  get age() { return this.#age; }
  set age(v) {
    if (v < 0) throw new Error("Invalid age");
    this.#age = v;
  }

  speak() { return `${this.name} makes a sound`; }
  static getCount() { return Person.count; }
}

class Dog extends Person {
  speak() { return `${this.name} says Woof!`; }   // polymorphism
}

const d = new Dog("Tommy", 3);
console.log(d.speak());          // Tommy says Woof!
console.log(Person.getCount());  // 1
```

Try to identify: encapsulation, polymorphism, static, getter/setter, and inheritance in this code.
