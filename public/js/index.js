 let signing= [
    {
nom:[],
age:"",
email:"",
pass :"",
money:500
    }
 ]

let ask = prompt(" choose between signing up, logging in, or changing the password ?")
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
    
    while(x.includes(" ")){
      console.log("mkhssekch dir espace");
      x =prompt("entre full name").trim()
      
    }
    while(/[/*%$?]/.test(x)){
        console.log(" makhaskch dir caracter");
            x =prompt("entre full name").trim()
    }
   signing[0].nom.push(x);
// console.log(signing[0].nom);
alert("Welcome " + signing[0].nom);

 }else if(ask== "logging in"){

 }else if ( ask == " exit"){

 }else{
  console.log("m3dnach had service ");
  
 }



 