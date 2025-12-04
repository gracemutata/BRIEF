
const SECRET = "12345";


let userPassword = prompt("Entrez votre mot de passe :");


if (userPassword === SECRET) {
    console.log("Accès accordé");
} else {
    console.log("Mot de passe incorrect");
}
