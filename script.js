function afficherMessage() {
let age = prompt("Saisir votre nom");

    alert("Bienvenue " + age);

    if (age >= 18) {
        alert("Majeur");
    } else {
        alert("Mineur");
    }

    let i = 1;

    while (i <= 5) {
        alert(i);
        i++;
    }

}