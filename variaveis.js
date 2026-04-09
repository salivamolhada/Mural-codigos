let a=40
let b=10
let c=20
let total=0
let totald=0
let x=5
total=(a + b + c);
totald=(a + b + c)/x;
console.log("o valor do total é", total );
console.log("o valor de totald é", totald);

console.log(outraconta ());
console.log(carros ());
console.log(media ());
console.log(frutas ());


// inicio da function
function outraconta(){
// console.log
  console.log(media())
    var d=10;
    var e=20;
    var f=30;
    var dote=0;
    var doted=0;
    var xx=100;
    dote=(d + e+ f);
    doted=(d + e +f)/xx;
    //
    console.log("o valor total é", dote);
    console.log("o valor total é", doted);
}





function media(){
let nfinal=0;
    n1=30;
    n2=90;
    n3=100;
    nfinal= (n1 + n2 +n3)/3;
    nfinal.toFixed
    console.log("a media final do aluno é", nfinal);
}


function carros(){
let  carro1 = "Omega"; let km1 = 100; let R = 6;
let carro2= "Fusion"; let km2 = 299;
let totalcarro1= km1*R;
let totalcarro2= km2*R;

console.log('O carro', carro1, "Gastou", totalcarro1);
console.log('O carro', carro2,"Gastou", totalcarro2);
}

function frutas(){
  let frutas=["maçã","banana","laranja"];
console.log(frutas.length);
console.log(frutas);
frutas.push('manga');
console.log(frutas.length);
console.log(frutas);
frutas.pop();
frutas.pop();
console.log(frutas);
frutas.pop();
frutas.pop();
console.log(frutas);
frutas.push('uva');
frutas.push('amora');
frutas.push('mexerica','abacate','abacaxi');
console.log(frutas);
console.log('a fruta na posição 1 é',frutas[1]);
console.log(frutas.length);
console.log('o total de registros é de ',frutas.length +1, 'frutas.');

}