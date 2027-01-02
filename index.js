const { log } = require("node:console");
const readline = require("node:readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("entrez le nom du joueur 1 ", (nom) => {
  console.log("Tu t'appelle : " + nom);
  rl.question ("entrez le nom du joueur 2", (nom2) =>{
    console.log ("il s'appelle : " + nom2 )
    const grille = [".", ".", ".",".",".",".",".",".","."];
    console.log("    A   B   C")
console.log("1   " + grille[0] + " | " + grille[1] + " | " + grille[2])
console.log("2   " + grille[3] + " | " + grille[4] + " | " + grille[5])
console.log("3   " + grille[6] + " | " + grille[7] + " | " + grille[8])
  let symbole = "X";
  
function demanderCase() {
  let nomJoueur = nom;
if (symbole === "O") {
  nomJoueur = nom2;
}
   console.log("c'est au tour de " + nomJoueur + " de jouer !");
rl.question("choisi ta case (A1, B1 ect): ", (caseChoisie) => {
  console.log("Tu as choisi " + caseChoisie);
  const caseAccepts = ["A1","B1","C1","A2","B2","C2","A3","B3","C3"]
  if (caseAccepts.includes(caseChoisie.toUpperCase())){
    console.log("bon choix");
   const numero = (caseAccepts.indexOf( caseChoisie.toUpperCase() ));
   grille[numero] = symbole;
   console.log("    A   B   C")
console.log("1   " + grille[0] + " | " + grille[1] + " | " + grille[2])
console.log("2   " + grille[3] + " | " + grille[4] + " | " + grille[5])
console.log("3   " + grille[6] + " | " + grille[7] + " | " + grille[8])
if (symbole === "X") {
  symbole = "O"
} else {
  symbole = "X";
}
 


   demanderCase();
  
  } else {console.log("je ne connais pas cette case");
    demanderCase();
  }
});
}
demanderCase();
})
})





