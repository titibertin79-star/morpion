const readline = require("node:readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("entrez le nom du joueur 1 ", (nom) => {
  console.log("Tu t'appelle : " + nom);
  rl.question ("entrez le nom du joueur 2", (nom2) =>{
    console.log ("il s'appelle : " + nom2 )
    rl.close()
    console.log("    A   B   C")
console.log("1   . | . | .")
console.log("2   . | . | .")
console.log("3   . | . | .")
})
})




