
let choix = prompt(
  "=======Menu=========\n" +
  "1 . Addition\n" +
  "2 . Soustraction\n" +
  "3 . Multiplication\n" +
  "4 . Division\n" +
  "0 . Quitter"
);


if (choix === "0") {
    console.log("Programme terminé.");
} else if (choix === "1" || choix === "2" || choix === "3" || choix === "4") {
   
    let num1 = Number(prompt("Entrez le premier nombre :"));
    let num2 = Number(prompt("Entrez le deuxième nombre :"));
    let resultat;

    
    if (choix === "1") {
        resultat = num1 + num2;
    } else if (choix === "2") {
        resultat = num1 - num2;
    } else if (choix === "3") {
        resultat = num1 * num2;
    } else if (choix === "4") {
        resultat = num1 / num2;
    }

    console.log("Résultat :", resultat);

} else {
   
    console.log("Option invalide");
}
