//Calculadora
/* Tiene que tener
-Clases calculadora
-Metodos sumar, restar, multiplicar, dividir, resto, potencia
-menu interactivo
-tiene que estar dividido en archivos
*/

export class Calculadora{
    constructor(a,b){
        this.a = a
        this.b = b
    }

    sumar(a,b){
        const resultado = this.a+this.b
        console.log(`El resultado de la suma es: ${resultado}`)
    }

    restar(b,a){
        const resultado = this.a-this.b
        console.log(`El resultado de la resta es: ${resultado}`)
    }

    multiplicar(a,b){
        const resultado = this.a*this.b
        console.log(`El resultado de la multiplicacion es: ${resultado}`)
    }

    dividir(a,b){
        const resultado = this.a/this.b
        console.log(`El resultado de la division es: ${resultado}`)
    }

    resto(a,b){
        const resultado = this.a%this.b
        console.log(`El resto de la division es: ${resultado}`)
    }

    potencia(a,b){
        const resultado = this.a**this.b
        console.log(`El resultado de la potencia es: ${resultado}`)
    }
}
