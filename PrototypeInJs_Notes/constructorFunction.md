# JavaScript Constructor Functions, Prototypes & `new.target`

## 1. Constructor Functions

A **constructor function** is a normal function used with the `new` keyword to create objects. By convention its name starts with a **capital letter**.

```javascript
function Person(name, age) {
    this.name = name
    this.age = age
}
```

Here `this` refers to the new object being created, so `this.name = name` adds a property to that object.

### Creating instances

```javascript
function Car(make, model) {
    this.make = make
    this.model = model
}

let myCar = new Car("Mercedes", "G-WAGON")
let myNewCar = new Car("Mahindra", "XUV700")

console.log(myCar)    // Car { make: 'Mercedes', model: 'G-WAGON' }
console.log(myNewCar) // Car { make: 'Mahindra', model: 'XUV700' }
```

Each call to `new Car(...)` creates a **separate object** with its own properties.

### What `new` does behind the scenes

1. Creates a new empty object `{}`
2. Links that object's prototype to `Constructor.prototype`
3. Sets `this` to point to the new object
4. Runs the constructor body (adds properties)
5. Returns the object automatically (unless the function returns another object)

---

## 2. Methods Inside the Constructor

```javascript
function Tea(type) {
    this.type = type
    this.describe = function () {
        return `this is a cup of ${this.type}`
    }
}

let lemonTea = new Tea("Lemon tea")
console.log(lemonTea.describe()) // this is a cup of Lemon tea
```

**Drawback:** every time you call `new Tea()`, a **new copy** of `describe` is created in memory. With 1000 teas, you get 1000 copies of the same function. This wastes memory, and the fix is the prototype (next section).

---

## 3. Prototype Methods (Shared Methods)

```javascript
function Animal(species) {
    this.species = species
}

Animal.prototype.sound = function () {
    return `${this.species} makes a sound`
}

let dog = new Animal("Dog")

console.log(dog)         // Animal { species: 'Dog' }  (no sound shown!)
console.log(dog.sound()) // Dog makes a sound
```

### Key points

- Methods on `Constructor.prototype` are **shared by all instances**, with only one copy in memory.
- `console.log(dog)` shows only `species` because `sound` lives on the prototype, not on the object itself (it is not an own property).
- When you call `dog.sound()`, JavaScript looks for `sound` on `dog`, doesn't find it, then looks up the **prototype chain** to `Animal.prototype` and finds it there.

### Quick checks

```javascript
dog.hasOwnProperty("species") // true  (own property)
dog.hasOwnProperty("sound")   // false (inherited from prototype)
dog.__proto__ === Animal.prototype // true
```

### Instance method vs Prototype method

| | Inside constructor (`this.fn`) | On prototype (`Fn.prototype.fn`) |
|---|---|---|
| Memory | New copy per object | One shared copy |
| Shows in `console.log(obj)` | Yes | No |
| Own property | Yes | No (inherited) |
| Best for | Per-object data or private closures | Shared behavior (preferred) |

---

## 4. Forcing the Use of `new` with `new.target`

If someone forgets `new`, `this` will **not** point to a new object (in non-strict mode it points to the global object, in strict mode it is `undefined`). This causes bugs.

`new.target` tells you whether the function was called with `new`:

- With `new` → `new.target` is the function itself
- Without `new` → `new.target` is `undefined`

```javascript
function Drink(name) {
    if (!new.target) {
        throw new Error("Drink must be called with new keyword")
    }
    this.name = name
}

let tea = new Drink("lemon") // works
let coffee = Drink()         // Error: Drink must be called with new keyword
```

The last line throws an error, which is the intended behavior here. Any code after it will not run unless you wrap it in `try...catch`:

```javascript
try {
    let coffee = Drink()
} catch (err) {
    console.log(err.message) // Drink must be called with new keyword
}
```

---

## 5. Small Corrections in the Original Code

| Original | Fix |
|---|---|
| `specis` | `species` (spelling) |
| `"this id a cup of..."` | `"this is a cup of..."` |
| `cofee` | `coffee` |
| `// console.log(lemonTea.describe()` | missing closing `)` |
| `Person` | defined but never used (create one with `new Person("Name", 20)`) |

---

## 6. Summary

- Use **capitalized function names** + `new` to create objects.
- `this` inside a constructor refers to the **new object**.
- Put **shared methods on the prototype** to save memory.
- Use **`new.target`** to make sure a constructor is called with `new`.
- Modern alternative: ES6 `class` syntax, which does the same thing as constructor functions + prototypes under the hood.

```javascript
class Animal {
    constructor(species) {
        this.species = species
    }
    sound() {
        return `${this.species} makes a sound`
    }
}
```
