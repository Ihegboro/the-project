const trafficLight = (color) => {
    color = color.toLowerCase();
    switch(color) {
        case 'red':
            alert("STOP");
            break;
        case 'yellow':
            alert("READY");
            break;
        case 'green':
            alert("GO");
            break;
        default:
            alert("Invalid color");
    }
}
let color = prompt('Enter Traffic Light Color');
trafficLight(color);