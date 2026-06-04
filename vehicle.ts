// Interface
interface Vehicle {
    make: string;
    model: string;
    year: number;

    start(): void;
}

// Class implementing the interface
class Car implements Vehicle {
    make: string;
    model: string;
    year: number;

    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    start(): void {
        console.log("Car engine started");
    }
}

// Create an instance
const myCar = new Car("Toyota", "Corolla", 2024);

// Call the start method
myCar.start();