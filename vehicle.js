"use strict";
// Class implementing the interface
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}
// Create an instance
const myCar = new Car("Toyota", "Corolla", 2024);
// Call the start method
myCar.start();
