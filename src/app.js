import { version } from "react";

export function saludar(nombre){
    return "hola" + nombre + ", bienvenido a  aplicacion de CodeRider";
}

export function despedir(nombre){
    return "Hasta pronto, " + nombre + ", gracias por usar la aplicacion de CodeRider";
}   

export function estadoSistema(){
    return {
        estado: "activo",
        version: "1.0.0",
        message: "El sistema está funcionando correctamente",
    };
}

export function sumar(a, b){
    return a + b;
}

export function healthCheck(){
    return {
        status: "ok",
        timestamp: new Date().toISOString(),
        servicio: "Stream Flow API",
        version: "1.0.0",
    };
}