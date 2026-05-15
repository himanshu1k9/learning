<?php
###########
## CLASS: Blueprint
## OBJECT: Instance
###########################

/**
 * -----------
 * Properties: Variables inside the class
 * Methods: Functions inside the class
 * ----------------------------------------------
 */
class Car {
    public $color;

    public function drive() {
        return "The " . $this->color . " car is moving.";
    }
}

$car1 = new Car();
$car1->color = "Red";

echo $car1->drive();

/**
 * --------------------
 * 4 Pillers:
 *      1. Encapsulation: This is about "hiding" the internal state of an object and requiring all 
 *          interaction to happen through public methods.
 *          Modifiers:
 *              1.a public: Accessible from everywhere
 *              1.b protected: Accessible only within the class and its children
 *              1.c private: Accessible only within the class itself
 *      2.  Inheritance: Classes can "inherit" properties and methods from a parent class using the extends keyword.
 *      3.  Polymorphism: poly  (Many) + morph (form) = many forms, allows different classes to be treated as 
 *          instances of the same general class through a common interface. The most common way to achieve this
 *           is via Interfaces.
 *      4.  Abstraction: hides complex implementation details and only shows the necessary features of an object. 
 *          You use Abstract Classes for this.
 */