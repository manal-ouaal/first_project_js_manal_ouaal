 let signing= [
    {
nom :"",
age :"",
email :"",
pass :"" ,
money:500
    }
 ]

  
  let ask = prompt(" choose between signing up, logging in, or exit ?")
  
  
  if (ask=="signing up") {
    let x = prompt("entre full name").trim()
   while (x.length<5){
     console.log("khassek tktab ktar mn 5 caractere");
     x =prompt("entre full name").trim()
     
    } 
    while (x !== x.charAt(0).toUpperCase()+ x.slice(1).toLocaleLowerCase () ) {
      console.log(" khssektkteb haref lwl uppercase");
      x =prompt("entre full name").trim()
    }
    
    
    while(/[/*%$?]/.test(x)){
        console.log(" makhaskch dir caracter");
            x =prompt("entre full name").trim()
    }

console.log( " your name is " + signing[0].nom);
console.log("----------email------------");

let y = prompt("entre your email").trim().toLocaleLowerCase()
while (y.includes(" ") || y.length < 10 ) {
  console.log("dakhel 10caractere bla mdir espace")
  y = prompt("entre your email").trim().toLocaleLowerCase()
  
}
while(/[/*%$?]/.test(y) || y.split("@").length !== 2){
  console.log(" darori tkon @ whda f email dyalk w mykon m3aha ta caractere whd khoor ")
  y =prompt("entre your email").trim().toLocaleLowerCase()
}
console.log("your email is " + y);

console.log("----------age------------");
let z = Number(prompt("how old are u").trim())
while (y.includes(" ") || isNaN(z)) {
  console.log("khassek tktab ghir ar9am");
  z = Number(prompt("how old are u").trim())
  
}
while (z==0 || z.length>3) {
  console.log(" age dyalk khasso ikon logic");
  z=Number(prompt("how old are u").trim())
  console.log("your age is " + z);
}
console.log("----------password------------");
let r = prompt("add password").trim().toLocaleLowerCase()
while (r.includes(" ") || !/[/*%$?]/.test(r) || r.length < 8 ) {
  console.log("darori password dyalk ikon min 8 caractere w darori chi caractere whd");
  r = prompt("3wed dir  password").trim().toLocaleLowerCase()  
}
console.log("your name is  " + x + " and your email is " + y + " and your age is "+ z);
signing[0].nom = x;
signing[0].email = y;
signing[0].age = z;
signing[0].pass = r;
console.log(signing);

console.log("---------------login----------------");


}else if(ask== "logging in"){
  let ask= prompt (" entre your email")
  if (ask!=signing[0].email) {
    alert("your email is incorect")
    ask= prompt (" entre your email again")
    
  }else{
    console.log("good now dkhel password");
    
  }
  let ask2 =prompt (" entre your password")
  if (ask2!= signing[0].pass ) {
    alert("your password is incorect")
    ask2 =prompt (" entre your password again")
    console.log(signing);
  }else{
    console.log("you welcome " + signing[0].nom + "in your account" );

  }
  
  
}else if ( ask == " exit"){
  
  }else{
  console.log("m3dnach had service ");
  
}




 

  