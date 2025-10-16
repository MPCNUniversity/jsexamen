function isEven(getal) {
    if (getal % 2 === 0 ) {
        return true;
    } else {
        return false;
    }
}

let getallen = [2, 3, 4, 6, 7, 8, 9, 10];
for (let getal of getallen){
    if (getal%2 === 0){
        console.log(getal);
    }
}

