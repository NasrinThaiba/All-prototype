function Animal() {} 
Animal.prototype.eat = function() {//Parent prototype
    console.log("Eating...");
};

function Dog() {}
//changing prototype to object and then assigning
Dog.prototype = Object.create(Animal.prototype); // Inherit Animal methods

Dog.prototype.bark = function() { //child prototype
    console.log("Barking..."); 
};

let dog1 = new Dog();
dog1.eat();  // From Animal
dog1.bark(); // From Dog


//example 2 - Inheritance done by direct prototype through prototype chain
function Person(name) {
  this.name = name;
}

Person.prototype.sayName = function() {
  console.log(`Hello, I'm ${this.name}!`);
};

function Player(name, marker) {
  this.name = name;
  this.marker = marker;
}

Player.prototype.getMarker = function() {
  console.log(`My marker is '${this.marker}'`);
};

Object.getPrototypeOf(Player.prototype); // returns Object.prototype

// Now make `Player` objects inherit from `Person`
Object.setPrototypeOf(Player.prototype, Person.prototype);
Object.getPrototypeOf(Player.prototype); // returns Person.prototype

const player1 = new Player('steve', 'X');
const player2 = new Player('also steve', 'O');

player1.sayName(); // Hello, I'm steve!
player2.sayName(); // Hello, I'm also steve!

player1.getMarker(); // My marker is 'X'
player2.getMarker(); // My marker is 'O'




//Example 3
function Person(name) {
  this.name = name;
}
Person.prototype.sayName = function() {
  console.log(`Hello, I'm ${this.name}!`);
};

function Player(name, marker) {
  this.name = name;
  this.marker = marker;
}

// Don't do this!
// Use 
Object.setPrototypeOf(Player.prototype, Person.prototype)
//Player.prototype = Person.prototype;

function Enemy(name) {
  this.name = name;
  this.marker = '^';
}

// Not again!
Object.setPrototypeOf(Enemy.prototype, Person.prototype)
//Enemy.prototype = Person.prototype;

Enemy.prototype.sayName = function() {
  console.log('HAHAHAHAHAHA');
};

const carl = new Player('carl', 'X');
carl.sayName(); // Uh oh! this logs "HAHAHAHAHAHA" because we edited the sayName function!




//Example 4
// Parent Factory
function createAnimal(name) {
    return {
        name,
        eat() {
            console.log(`${this.name} is eating`);
        }
    };
}

// Child Factory
function createDog(name) {
    let dog = Object.create(createAnimal(name)); // Inherit from Animal
    dog.bark = function() {
        console.log(`${this.name} is barking`);
    };
    return dog;
}

// Usage
const dog2 = createDog("Tommy");
dog2.eat();  // From Animal
dog2.bark(); // From Dog


//example5
function createUser(name) {
    let secret = "hidden";
    return {
        getName: () => name,
        getSecret: () => secret
    };
}
const a = createUser("Nasrin");
console.log(a.getName());
console.log(a.getSecret())

//example 6 IIFE
const Module = (function() {
    let privateVar = "secret";
    console.log(privateVar);
    return { show: () => console.log(privateVar) };
})();
Module.show();