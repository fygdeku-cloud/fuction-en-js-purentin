//EXERCICE 1
console.log("========Exercice 1");
const a=6;
const b=7;
function somme(a, b) {
    let som=a+b;
    return som ;
}
let result=somme(a, b);
console.log("la somme est "+result);

//EXERCICE 2
console.log("========Exercice 2");
function hello(nom) {
    if (nom !="") {
        console.log("Bonjour Monsieur "+nom);
    }else{
        console.log("Vous etes inconnue");
    }
}
let nom="PURENTIN";
console.log(hello(nom));

//EXERCICE 3
console.log("========Exercice 3");
function scope(pa1) {
    let pa2=pa1 * 2;
    return pa2;
}
let vg=5;
let pa1=10;
vg=scope(pa1);
console.log("le resultat retourner "+vg);


//EXERCICE 4
console.log("========Exercice 4");
let nb_anm =5;
const anonymous=function(nb_anm){
   return Math.pow(nb_anm,2);
}

let res_anm=anonymous(nb_anm);
console.log("Son carre avec une fonction anonyme est "+res_anm);

//EXERCICE 5
console.log("========Exercice 5");
let nb_fl =5;
const flech=(nb_fl)=>{
   return Math.pow(nb_fl,2);
}

let res_fl=flech(nb_fl);
console.log("Son carre avec une fonction flechee est "+res_fl);


//EXERCICE 6
console.log("========Exercice 6");
let L=15;
let l=13;
const surface_m=(L,l)=>{
   return L*l;
}
console.log("la surface de la premiere fonction est "+surface_m(L,l));

//let long=parseFloat(prompt("entrez la longueur"));
// let larg=parseFloat(prompt("Entrez la largeur"));
// alert("la surface de la premiere fonction est "+surface_m(long,larg));


//EXERCICE 7
console.log("========Exercice 7");
let nb1=14;
let nb2=17;
const calcul=(nb1,nb2)=>{
   return surface_m(nb1,nb2);
}
console.log("la multiplication des nombres est "+calcul(nb1,nb2));

//EXERCICE 8
console.log("========Exercice 8");
 let nb_f=5;
 function fact(nb_f) {
     if (nb_f <= 1) {
        return 1;
     }else {
        return nb_f *fact((nb_f-1));
     }
 }
 console.log("le factorielle est "+fact(nb_f));


//EXERCICE 9
console.log("========Exercice 9");
let nb_c= 14;
function calltwo(nb_c) {
    return Math.pow(2,flech(nb_c));
}
console.log("Appel d une fonction deux fois "+calltwo(nb_c));


//EXERCICE 10
console.log("========Exercice 10");
const tab=[1,2,3,4,5,6,7,7,8];
function smtab(tab) {
    let sm =0
    for (let index = 0; index < tab.length; index++) {
        sm += tab[index];
    }
    return sm;
}
const somtab=smtab(tab);
console.log("La somme est "+somtab);

const somtab2=tab.reduce((acc,crr)=>acc+crr,0);
console.log("La somme avec reduce "+somtab2);
