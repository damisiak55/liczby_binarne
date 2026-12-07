import readline from 'node:readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Podaj liczbę: ", (answer) => {
  let n = Number(answer);
  let bin = "";

while (n > 0) {
  let a = n % 2;
  n = Math.floor(n / 2);
  bin = a + bin;
}

console.log(bin);
rl.close();
});


