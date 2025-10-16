let arr = [];

for (let i=1; i<=5;i++){
    let getal = parseInt(prompt(`Geef getal ${i}`))
    arr.push(getal);
    if (arr[i-1] > 10){
        console.log(arr[i-1]);
    }
}









