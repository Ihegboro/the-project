const checkResult = (score) => {
    if (score < 0 || score > 100) {
        alert('Invalid score');
    }
    else if (score <= 39) {
        alert('Fail');
    }
    else if (score <= 59) {
        alert('Pass');
    }
    else if (score <= 79) {
        alert('Good');
    }
    else {
        alert('Excellent');
    }
}
let score = Number(prompt("Enter your exam score:"));
checkResult(score);