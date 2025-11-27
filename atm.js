const atm = () => {
    let balance = 5000;
    let withdrawalamount = parseInt(prompt("Enter the amount to withdraw:"));

    if (withdrawalamount <= balance) {
        alert(`Take your cash of ${withdrawalamount} and your remaining balance is ${balance - withdrawalamount}`)
    }
    else {
        alert('Insufficient Balance add more funds to your account')
    }
}
atm();