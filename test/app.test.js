import { saludar, despedir, estadoSistema } from "../src/app.js";


function ejecutarPruebas(){
    let pasadas = 0;
    let fallidas = 0;

    const r1 = saludar("Rider");
    if(r1.includes("Rider")){
        console.log("TEST1 PASADO : funcion saludar en CodeRider es correcta");
        pasadas++;
    } else {
        console.log("TEST1 FALLIDO : ", r1);
        fallidas++;
    }
    const actualEstado = estadoSistema();
    if(actualEstado.estado === "activo"){
        console.log("TEST2 PASADO : funcion estadoSistema en CodeRider es correcta");
        pasadas++;
    } else {
        console.log("TEST2 FALLIDO : ", actualEstado, "en codeRider");
        fallidas++;
    }
    console.log("\nPruebas pasadas: ", pasadas, " pasadas, ", fallidas, " fallidas");
    if(fallidas > 0) process.exit(1);
    
}

ejecutarPruebas();