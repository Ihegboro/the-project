const checkNumber = (num) => {
    
    if (num % 2 === 0) {
        alert(`${num} is an even number`);
    }
    else {
        alert(`${num} is an odd number`);
    }
}
let num = Number(prompt("Enter a number: "));
checkNumber(num);