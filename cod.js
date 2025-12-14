function genera(){
    let num= parseInt(document.getElementById("num").value);
    if( isNaN(num) || num <= 0){
        document.getElementById("errore").innerHTML="Errore, inserisci un numero valido";
        return;
    }
    document.getElementById("errore").innerHTML="";
    let output = "";
    let n1 = 0;
    let n2 = 1;
    let array = [];
    for (let i = 0; i < num; i++){
        output = n1 + n2;
        array.push(output);
        n1 = n2;
        n2 = output;
    }
    document.getElementById("risultato").innerHTML="Il risultato è" + array.join(",");
}
