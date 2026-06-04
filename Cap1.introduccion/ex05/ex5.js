let a, b;
let suma, resta, mult, div, residuo, potecia;

a = parcefloat (prompt ("ingresa el primer munero: "));
b = parcefloat (prompt ("ingresa el segundo munero: "));

//resultados de operaciones
suma = a + b;
resta = a - b;
mult = a * b;
div = a / b;
residuo = a % b;
potencia = a ** b;


//imprimir resultados
document.writeln("la suma es: " ,suma, "<br>");
document.writeln("la resta es: " ,resta, "<br>");
document.writeln("la multiplicacion es: " , mult, "<br>");
document.writeln("la divicion es: " , div, "<br>");
document.writeln("la residuo es: " , residuo, "<br>");
document.writeln("la potencia es: " , potencia, "<br>");
