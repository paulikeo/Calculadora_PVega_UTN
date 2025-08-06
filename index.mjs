import { Calculadora } from './calculadora_clase.mjs'
import { input } from './utils.mjs'

while (true) {
    console.clear()
    console.log(`
    Seleccione una opción:
    1- Sumar
    2- Restar
    3- Multiplicar
    4- Dividir
    5- Potencia
    6- Resto
    7- Salir
        `)
    const opcion = await input(":")

    if (opcion === "7") {
        console.log("chau")
        break
    }

    switch (opcion) {
        case "1":
            const s1 = parseFloat(await input("Ingresa el primer numero: "))
            const s2 = parseFloat(await input("Ingresa el segundo numero: "))
            const sumaCalculadora = new Calculadora(s1,s2)
            sumaCalculadora.sumar()
            break
        case "2":
            const r1 = parseFloat(await input("Ingresa el primer numero: "))
            const r2 = parseFloat(await input("Ingresa el segundo numero: "))
            const restaCalculadora = new Calculadora(r1, r2)
            restaCalculadora.restar()
            break
        case "3":
            const m1 = parseFloat(await input("Ingresa el primer numero: "))
            const m2 = parseFloat(await input("Ingresa el segundo numero: "))
            const multiplicaCalculadora = new Calculadora(m1, m2)
            multiplicaCalculadora.multiplicar()
            break
        case "4":
            const d1 = parseFloat(await input("Ingresa el primer numero: "))
            const d2 = parseFloat(await input("Ingresa el segundo numero: "))
            const divideCalculadora = new Calculadora(d1, d2)
            divideCalculadora.dividir()
            break
        case "5":
            const p1 = parseFloat(await input("Ingresa el primer numero: "))
            const p2 = parseFloat(await input("Ingresa el segundo numero: "))
            const potenciaCalculadora = new Calculadora(p1, p2)
            potenciaCalculadora.potencia()
            break
        case "6":
            const t1 = parseFloat(await input("Ingresa el primer numero: "))
            const t2 = parseFloat(await input("Ingresa el segundo numero: "))
            const restoCalculadora = new Calculadora(t1, t2)
            restoCalculadora.resto()
            break
        default:
            console.log("Opción no valida!!!!!!")
    }

    await input(" \nPresiona enter para continuar\n")
}