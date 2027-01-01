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
    console.log("    A   B   C")
console.log("1   . | . | .")
console.log("2   . | . | .")
console.log("3   . | . | .")

console.log("c'est au tour de " + nom + " de jouer !");
function demanderCase() {
rl.question("choisi ta case (A1, B1 ect): ", (caseChoisie) => {
  console.log("Tu as choisi " + caseChoisie);
  const caseAccepts = ["A1","B1","C1","A2","B2","C2","A3","B3","C3"]
  if (caseAccepts.includes(caseChoisie.toUpperCase())){
    console.log("bon choix");
    rl.close();
  } else {console.log("je ne connais pas cette case");
    demanderCase();
  }
});
}
demanderCase();
})
})




