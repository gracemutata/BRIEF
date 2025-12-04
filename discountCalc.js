
let montant = Number(prompt("Entrez le montant d'achat :"));


let reduction = 0;

if (montant < 50) {
    reduction = 0;
} else if (montant <= 100) {
    reduction = 0.10;
} else if (montant <= 200) {
    reduction = 0.15;
} else {
    reduction = 0.20;
}


let montantFinal = montant - (montant * reduction);


console.log("Montant final après réduction :", montantFinal);
