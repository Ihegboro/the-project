const checkGrade = (score) => {

    if (score >= 70) {
        console.log('A');
    }
    else if (score >+ 60) {
        console.log('B');
    }
    else if (score >= 50) {
        console.log('C');
    }
    else if (score >= 45) {
        console.log('D');
    }
    else{
        console.log('F');
    }
}
let score = prompt("Enter your score:");
checkGrade(score);
