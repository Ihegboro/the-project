const calculateFare = (age)=> {
    if (age < 12) {
        return 100;
    }
    else if (age >= 12 && age <= 17) {
        return 200;
    }
    else if (age >= 18) {
        return 300;
    }

}
let age = Number(prompt("Enter your age:"));
let fare = calculateFare(age);
alert(`Your bus fare is ${fare} units.`);