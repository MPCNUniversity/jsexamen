let aantalnamen = parseInt(prompt("Hoeveel namen wens je in te geven?"));
let arr = [];
let langenamen = 0;

for (let i=1; i<=aantalnamen;i++){
    let naam = prompt(`Geef naam ${i}`)
    arr.push(naam);
    let naamlength = arr[i-1].length;

    if (naamlength > 5){
        langenamen += 1;
    }
}
console.log(`Er zijn ${langenamen} namen met meer dan 5 letters.`)
alert(`Er zijn ${langenamen} namen met meer dan 5 letters.`)









