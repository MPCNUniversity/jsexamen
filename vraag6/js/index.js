let score = (window.prompt("Wat is uw score op 20"));
if (score < 10){
    console.log("Onvoldoende");
    alert("Onvoldoende");
} else if (score >=10 && score <=13) {
    console.log("Voldoende");
    alert("Voldoende");
} else if (score >13 && score <= 17) {
    console.log("Goed");
    alert("Goed");
} else {
    console.log("Uitstekend");
    alert("Uitstekend");
}