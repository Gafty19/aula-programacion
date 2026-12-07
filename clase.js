/* Datos de la clase intensiva de Java (cero total, 10 personas, < 6 h).
   Los usan intensivo.html (alumnos), profe.html (guion + soluciones) y diapositivas.html.
   nivel: 1 Padawan · 2 Jedi · 3 Maestro Jedi. Los textos de slides/guion/trampa admiten <code>. */
const NIV = {1:'Padawan', 2:'Jedi', 3:'Maestro Jedi'};
const BLOQUES = [
{id:'base', t:'Primer programa', min:25, teo:10, pra:15, aula:'Estructura de un programa',
 obj:'Escribir, compilar y ejecutar un Hola mundo y saber qué es main.',
 slides:[
  {t:'Programar = dar instrucciones exactas', b:['Un programa es una receta: pasos en orden, sin ambigüedad.','Java: lo escribes, se <b>compila</b> y se <b>ejecuta</b>.','<b>JDK</b> = herramientas (javac). <b>JVM</b> = la máquina que ejecuta el bytecode.']},
  {t:'El programa más pequeño', b:['Todo vive dentro de una <b>clase</b>.','Empieza en <code>main</code>.','Cada instrucción acaba en <code>;</code>.'], c:'public class Hola {\n    public static void main(String[] args) {\n        System.out.println("Hola, mundo");\n    }\n}'},
  {t:'Compilar no es ejecutar', b:['<code>javac Hola.java</code> → crea <code>Hola.class</code>.','<code>java Hola</code> → lo ejecuta.','La clase pública y el archivo se llaman igual, con las mismas mayúsculas.','<code>print</code> no salta de línea; <code>println</code> sí.']}],
 guion:['Pregunta rompehielos (2 min): ¿qué creéis que hace un programador? Enlaza con «dar instrucciones exactas».','Escribe Hola en directo y ejecútalo. Que todos lo reproduzcan en su IDE (si alguien no tiene Java listo, usad un compilador online y se instala luego).','Rompe el programa a propósito: quita un <code>;</code>, cambia <code>main</code> por <code>Main</code>. Que lean el error juntos.','Cierra con print vs println.'],
 trampa:'Nombre de archivo distinto del de la clase pública, y olvidar el <code>;</code>. Normaliza los errores rojos: no son un castigo, son pistas.',
 check:[['¿Dónde empieza a ejecutarse un programa Java?','En el método main.'],['¿Qué hace javac y qué hace java?','javac compila a .class; java ejecuta ese .class en la JVM.']],
 fichas:[
  {n:1, t:'Preséntate', e:'Escribe un programa que muestre en dos líneas: «Hola, soy <tu nombre>» y «Vivo en <tu ciudad>».',
   s:'public class Presentacion {\n    public static void main(String[] args) {\n        System.out.println("Hola, soy Ana");\n        System.out.println("Vivo en Madrid");\n    }\n}'},
  {n:1, t:'print contra println', e:'Usa solo print (y un println al final) para que salga «Java es genial» en UNA línea, escrito en tres instrucciones.',
   s:'public class Frase {\n    public static void main(String[] args) {\n        System.out.print("Java ");\n        System.out.print("es ");\n        System.out.println("genial");\n    }\n}'},
  {n:2, t:'Caza el error', e:'Este código no compila. Encuentra los 3 fallos y corrígelo:\n\npublic class Test {\n    public static void Main(String[] args) {\n        System.out.println("Hola")\n        system.out.println("Adiós");\n    }\n}',
   s:'public class Test {\n    public static void main(String[] args) {   // main en minúscula\n        System.out.println("Hola");              // faltaba el ;\n        System.out.println("Adiós");             // System con S mayúscula\n    }\n}'}]},

{id:'tipos', t:'Variables, tipos y operadores', min:30, teo:12, pra:18, aula:'Variables, tipos y operadores',
 obj:'Declarar variables, operar y no caer en la división entera.',
 slides:[
  {t:'Una variable es una caja con tipo', b:['<code>int</code> enteros · <code>double</code> decimales · <code>char</code> una letra · <code>boolean</code> true/false.','<code>String</code> es texto, con comillas dobles.','Una variable local sin valor no se puede usar.'], c:'int edad = 18;\ndouble altura = 1.75;\nchar inicial = \'A\';\nboolean estudia = true;\nString nombre = "Ana";'},
  {t:'Operadores y la trampa de la división', b:['<code>+ - * /</code> y <code>%</code> (resto).','Entre dos <code>int</code> la división es <b>entera</b>: <code>7 / 2</code> = 3.','Para decimales, que uno sea double: <code>7 / 2.0</code> = 3.5.'], c:'System.out.println(7 / 2);     // 3\nSystem.out.println(7 / 2.0);   // 3.5\nSystem.out.println(7 % 2);     // 1\nSystem.out.println((int) 9.99); // 9'},
  {t:'Dos engaños clásicos', b:['<code>^</code> <b>no</b> es potencia (es XOR). Usa <code>Math.pow(base, exp)</code>.','<code>"Total: " + 2 + 3</code> imprime <code>Total: 23</code>. Con paréntesis suma antes.','El casting corta, no redondea.']}],
 guion:['Dibuja en la pizarra cajas con etiqueta de tipo. Que el tipo decide lo que cabe.','Predicción antes de ejecutar: escribe 5 líneas de operadores y pide a cada uno que anote el resultado; luego ejecuta. Los fallos son lo mejor de la clase.','Dedica 3 min a la división entera: es el error que más van a cometer todo el día.','Muestra <code>Math.pow</code> y <code>Math.PI</code> para el ejercicio del círculo.'],
 trampa:'<code>4/3</code> vale 1 (volumen de la esfera mal) y <code>^</code> no es potencia.',
 check:[['¿Cuánto vale 9 / 2 * 2.0?','8.0: primero 9/2 = 4 (enteros) y luego 4 * 2.0.'],['¿Qué imprime "A" + 1 + 2 y qué 1 + 2 + "A"?','A12 y 3A.']],
 fichas:[
  {n:1, t:'Mi ficha', e:'Declara una variable de cada tipo (int, double, char, boolean, String) con tus datos y muéstralas, cada una en su línea.',
   s:'public class Ficha {\n    public static void main(String[] args) {\n        String nombre = "Ana";\n        int edad = 18;\n        double altura = 1.65;\n        char inicial = nombre.charAt(0);\n        boolean estudia = true;\n        System.out.println(nombre);\n        System.out.println(edad);\n        System.out.println(altura);\n        System.out.println(inicial);\n        System.out.println(estudia);\n    }\n}'},
  {n:1, t:'Predice y comprueba', e:'Sin ejecutar, apunta qué imprimen: 17 / 5, 17 % 5, 17 / 5.0, (int) 3.99, "N: " + 1 + 1, 1 + 1 + " :N". Luego ejecútalo y revisa.',
   s:'System.out.println(17 / 5);       // 3\nSystem.out.println(17 % 5);       // 2\nSystem.out.println(17 / 5.0);     // 3.4\nSystem.out.println((int) 3.99);   // 3\nSystem.out.println("N: " + 1 + 1);// N: 11\nSystem.out.println(1 + 1 + " :N");// 2 :N'},
  {n:2, t:'El círculo', e:'Con radio = 3, calcula e imprime el área (π·r²) y el perímetro (2·π·r). Usa Math.PI y Math.pow.',
   s:'public class Circulo {\n    public static void main(String[] args) {\n        double r = 3;\n        double area = Math.PI * Math.pow(r, 2);\n        double perimetro = 2 * Math.PI * r;\n        System.out.println("Área: " + area);\n        System.out.println("Perímetro: " + perimetro);\n    }\n}'},
  {n:3, t:'La esfera sin trampa', e:'Calcula el volumen de una esfera de radio 2 (4/3·π·r³). Haz primero la versión que sale mal (con 4/3) y explica por qué; luego arréglala. Después calcula la media de las notas 7, 8 y 5 con decimales.',
   s:'double r = 2;\ndouble mal  = (4 / 3) * Math.PI * Math.pow(r, 3);     // 25.13: 4/3 vale 1\ndouble bien = (4.0 / 3.0) * Math.PI * Math.pow(r, 3); // 33.51\nSystem.out.println(mal + " / " + bien);\n\nint a = 7, b = 8, c = 5;\ndouble media = (a + b + c) / 3.0;   // 6.666...\nSystem.out.println(media);'}]},

{id:'scan', t:'Entrada por teclado (Scanner)', min:20, teo:8, pra:12, aula:'Entrada por teclado con Scanner',
 obj:'Leer números y textos del usuario sin que se «coma» líneas.',
 slides:[
  {t:'Leer del teclado', b:['<code>import java.util.Scanner;</code> y un solo <code>Scanner sc = new Scanner(System.in);</code>','<code>nextInt()</code>, <code>nextDouble()</code>, <code>next()</code>: una palabra.','<code>nextLine()</code>: la línea entera.'], c:'Scanner sc = new Scanner(System.in);\nSystem.out.println("Edad:");\nint edad = sc.nextInt();'},
  {t:'La trampa del Enter', b:['Tras <code>nextInt()</code> el Enter se queda en el búfer.','El siguiente <code>nextLine()</code> lo lee y devuelve «vacío».','Arreglo: un <code>sc.nextLine();</code> de limpieza justo después del número.'], c:'int edad = sc.nextInt();\nsc.nextLine();            // limpia el Enter\nString nombre = sc.nextLine();'},
  {t:'Dos avisos más', b:['Windows en español: <code>nextDouble()</code> espera <b>coma</b> (7,5).','<code>sc.close()</code> cierra también el teclado: ciérralo una vez, al final.']}],
 guion:['Escribe el programa con la trampa (sin el nextLine de limpieza) y ejecútalo: que vean salir el nombre vacío. Pregunta: ¿por qué?','Explica el búfer con el dibujo «18⏎»: nextInt se lleva el 18, el ⏎ se queda.','Añade el nextLine de limpieza y vuelve a ejecutar.','Avisa de la coma decimal ahora para que no sea un misterio luego.'],
 trampa:'El nombre sale vacío tras un <code>nextInt()</code>. Si se atascan, siempre es el Enter sobrante.',
 check:[['Lees un int y luego un String con nextLine() y sale vacío. ¿Cómo se arregla?','Con un sc.nextLine(); extra tras el número.'],['¿Con qué método lees una frase con espacios?','nextLine(). next() solo llega al primer espacio.']],
 fichas:[
  {n:1, t:'Saludo personalizado', e:'Pide el nombre y la edad y muestra «Ana tiene 18 años». Cuidado con el orden: lee primero la edad y luego el nombre para provocar la trampa, y arréglala.',
   s:'import java.util.Scanner;\n\npublic class Saludo {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.println("Edad:");\n        int edad = sc.nextInt();\n        sc.nextLine();                 // limpia el Enter\n        System.out.println("Nombre:");\n        String nombre = sc.nextLine();\n        System.out.println(nombre + " tiene " + edad + " años");\n        sc.close();\n    }\n}'},
  {n:2, t:'Calculadora de dos números', e:'Pide dos números decimales y muestra suma, resta, producto y división.',
   s:'Scanner sc = new Scanner(System.in);\nSystem.out.println("Número 1:");\ndouble a = sc.nextDouble();\nSystem.out.println("Número 2:");\ndouble b = sc.nextDouble();\nSystem.out.println(a + b);\nSystem.out.println(a - b);\nSystem.out.println(a * b);\nSystem.out.println(a / b);\nsc.close();'},
  {n:2, t:'Precio con IVA', e:'Pide un precio sin IVA y calcula el total con un 21 % de IVA. Muéstralo con dos decimales (pista: System.out.printf("%.2f%n", x)).',
   s:'Scanner sc = new Scanner(System.in);\nSystem.out.println("Precio sin IVA:");\ndouble precio = sc.nextDouble();\ndouble total = precio * 1.21;\nSystem.out.printf("Total: %.2f%n", total);'},
  {n:3, t:'Euros a dólares', e:'Pide una cantidad en euros y la tasa de cambio. Muestra el resultado en dólares con 2 decimales y vuelve a convertirlo a euros para comprobar que sale lo mismo.',
   s:'Scanner sc = new Scanner(System.in);\nSystem.out.println("Euros:");\ndouble eur = sc.nextDouble();\nSystem.out.println("Tasa (dólares por euro):");\ndouble tasa = sc.nextDouble();\ndouble usd = eur * tasa;\nSystem.out.printf("%.2f USD%n", usd);\nSystem.out.printf("Vuelta: %.2f EUR%n", usd / tasa);'}]},

{id:'cond', t:'Condicionales: if y switch', min:30, teo:10, pra:20, aula:'Condicionales: if y switch',
 obj:'Tomar decisiones con if / else if / else y switch.',
 slides:[
  {t:'if / else if / else', b:['Se ejecuta <b>solo la primera</b> rama que se cumple.','Comparar: <code>== != &lt; &gt; &lt;= &gt;=</code>. <code>=</code> asigna, <code>==</code> compara.','Textos: <code>equals</code>, nunca <code>==</code>.'], c:'if (nota < 5) System.out.println("Suspenso");\nelse if (nota < 7) System.out.println("Aprobado");\nelse System.out.println("Notable o más");'},
  {t:'Y, o, no', b:['<code>&amp;&amp;</code> y · <code>||</code> o · <code>!</code> no.','Nota válida: <code>nota &gt;= 0 &amp;&amp; nota &lt;= 10</code>.','Nota NO válida: <code>nota &lt; 0 || nota &gt; 10</code>.','Cortocircuito: si la primera parte decide, la segunda no se mira.']},
  {t:'switch', b:['Compara una variable con valores fijos: int, char, String, enum (no double).','Cada <code>case</code> acaba en <code>break</code>; sin él, <b>sigue</b> (fall-through).','<code>default</code> recoge el resto.'], c:'switch (op) {\n    case 1: System.out.println("A"); break;\n    case 2: System.out.println("B"); break;\n    default: System.out.println("?");\n}'}],
 guion:['Escalera de notas en directo. Luego cámbiale el orden de las condiciones y que vean cómo un 3 sale «Aprobado»: el orden importa.','Muestra el fall-through quitando un break en el switch y ejecutando.','Pide que los alumnos expliquen en voz alta por qué <code>nota &lt; 0 &amp;&amp; nota &gt; 10</code> nunca se cumple.','Reserva 20 min de práctica: es el primer bloque donde pueden fallar de verdad.'],
 trampa:'Condiciones en el orden equivocado y <code>&amp;&amp;</code> donde tocaba <code>||</code>. También el <code>break</code> olvidado.',
 check:[['¿Qué imprime int x = 7; if (x > 5) print("A"); else if (x > 3) print("B");?','Solo A.'],['¿Para qué sirve break en un case?','Para salir del switch; sin él se ejecutan los case siguientes.']],
 fichas:[
  {n:1, t:'¿Mayor de edad?', e:'Pide la edad y di si es mayor o menor de edad.',
   s:'Scanner sc = new Scanner(System.in);\nSystem.out.println("Edad:");\nint edad = sc.nextInt();\nif (edad >= 18) System.out.println("Mayor de edad");\nelse System.out.println("Menor de edad");'},
  {n:1, t:'Par o impar', e:'Pide un número entero y di si es par o impar.',
   s:'Scanner sc = new Scanner(System.in);\nint n = sc.nextInt();\nif (n % 2 == 0) System.out.println("Par");\nelse System.out.println("Impar");'},
  {n:2, t:'La nota', e:'Pide una nota de 0 a 10. Si no es válida, avisa. Si lo es: <5 Suspenso, <7 Aprobado, <9 Notable, resto Sobresaliente.',
   s:'Scanner sc = new Scanner(System.in);\ndouble nota = sc.nextDouble();\nif (nota < 0 || nota > 10) System.out.println("Nota no válida");\nelse if (nota < 5) System.out.println("Suspenso");\nelse if (nota < 7) System.out.println("Aprobado");\nelse if (nota < 9) System.out.println("Notable");\nelse System.out.println("Sobresaliente");'},
  {n:3, t:'Calculadora con switch', e:'Pide dos números y un operador (+, -, *, /). Resuelve con switch sobre un char. Si dividen entre 0, avisa en vez de calcular. Pista: sc.next().charAt(0).',
   s:'Scanner sc = new Scanner(System.in);\nSystem.out.println("Número 1:");\ndouble a = sc.nextDouble();\nSystem.out.println("Operador (+ - * /):");\nchar op = sc.next().charAt(0);\nSystem.out.println("Número 2:");\ndouble b = sc.nextDouble();\nswitch (op) {\n    case \'+\': System.out.println(a + b); break;\n    case \'-\': System.out.println(a - b); break;\n    case \'*\': System.out.println(a * b); break;\n    case \'/\':\n        if (b == 0) System.out.println("No se puede dividir entre 0");\n        else System.out.println(a / b);\n        break;\n    default: System.out.println("Operador desconocido");\n}'}]},

{id:'bucles', t:'Bucles: for, while y do-while', min:35, teo:10, pra:25, aula:'Bucles: for, while y do-while',
 obj:'Repetir tareas con el bucle adecuado: contador, acumulador, centinela y validación.',
 slides:[
  {t:'Tres bucles, tres usos', b:['<code>for</code>: sé cuántas vueltas.','<code>while</code>: depende de una condición; puede no entrar nunca.','<code>do…while</code>: al menos una vez (menús, validar datos).'], c:'for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}'},
  {t:'Patrones que verás siempre', b:['<b>Contador</b>: <code>cont++</code>.','<b>Acumulador</b>: <code>suma += x</code>.','<b>Centinela</b>: un valor (p. ej. -1) que significa «se acabó» y no cuenta como dato.'], c:'int suma = 0;\nfor (int i = 1; i <= 4; i++) {\n    suma += i;\n}\nSystem.out.println(suma); // 10'},
  {t:'Validar y anidar', b:['La condición del while es la del dato <b>malo</b>.','Bucle dentro de bucle: 3 × 4 = 12 vueltas.','<code>break</code> sale del bucle más cercano; <code>continue</code> salta a la siguiente vuelta.','Un <code>;</code> tras <code>for(...)</code> crea un bucle vacío.'], c:'do {\n    nota = sc.nextInt();\n} while (nota < 0 || nota > 10);'}],
 guion:['Traza una tabla en la pizarra (i / suma) mientras ejecutas el for del 1 al 4. La traza es la herramienta clave.','Haz que ellos digan en voz alta qué bucle usarían para: contar hasta 10 / leer hasta que escriban 0 / pedir una nota válida.','Introduce el centinela con el ejercicio de la media: el -1 no es una nota.','Si hay tiempo, bucles anidados con asteriscos.'],
 trampa:'Bucle infinito (nada cambia la variable de la condición) y meter el centinela en la media.',
 check:[['¿Cuántas veces se ejecuta for (int i = 0; i < 10; i++)?','10 veces (i de 0 a 9).'],['¿Qué bucle usas para pedir una nota hasta que sea válida?','do…while: pide al menos una vez y repite mientras el dato sea malo.']],
 fichas:[
  {n:1, t:'Cuenta atrás', e:'Muestra del 1 al 10 y luego del 10 al 1.',
   s:'for (int i = 1; i <= 10; i++) System.out.println(i);\nfor (int i = 10; i >= 1; i--) System.out.println(i);'},
  {n:1, t:'Suma hasta n', e:'Pide un número n y muestra la suma de 1 a n.',
   s:'Scanner sc = new Scanner(System.in);\nint n = sc.nextInt();\nint suma = 0;\nfor (int i = 1; i <= n; i++) suma += i;\nSystem.out.println(suma);'},
  {n:2, t:'Media con centinela', e:'Pide notas hasta que escriban -1 y muestra la media (sin contar el -1). Si no hay ninguna nota, avisa.',
   s:'Scanner sc = new Scanner(System.in);\ndouble suma = 0;\nint cont = 0;\nSystem.out.println("Nota (-1 para acabar):");\ndouble nota = sc.nextDouble();\nwhile (nota != -1) {\n    suma += nota;\n    cont++;\n    System.out.println("Nota (-1 para acabar):");\n    nota = sc.nextDouble();\n}\nif (cont == 0) System.out.println("No hay notas");\nelse System.out.println("Media: " + suma / cont);'},
  {n:2, t:'Tabla de multiplicar', e:'Pide un número y muestra su tabla del 1 al 10 con el formato «7 x 3 = 21».',
   s:'Scanner sc = new Scanner(System.in);\nint n = sc.nextInt();\nfor (int i = 1; i <= 10; i++) {\n    System.out.println(n + " x " + i + " = " + n * i);\n}'},
  {n:3, t:'Adivina el número', e:'La máquina elige un número del 1 al 100 (aleatorio). El usuario lo intenta; en cada fallo dile «más alto» o «más bajo». Al acertar, muestra los intentos.',
   s:'Scanner sc = new Scanner(System.in);\nint secreto = (int) (Math.random() * 100) + 1;\nint intentos = 0;\nint num;\ndo {\n    System.out.println("Tu número:");\n    num = sc.nextInt();\n    intentos++;\n    if (num < secreto) System.out.println("Más alto");\n    else if (num > secreto) System.out.println("Más bajo");\n} while (num != secreto);\nSystem.out.println("¡Acertaste en " + intentos + " intentos!");'},
  {n:3, t:'Pirámide', e:'Pide una altura n y dibuja una pirámide de asteriscos (fila 1 con 1, fila 2 con 2…). Pista: dos for anidados.',
   s:'Scanner sc = new Scanner(System.in);\nint n = sc.nextInt();\nfor (int i = 1; i <= n; i++) {\n    for (int j = 1; j <= i; j++) {\n        System.out.print("*");\n    }\n    System.out.println();\n}'}]},

{id:'arrays', t:'Arrays', min:35, teo:12, pra:23, aula:'Arrays de una y dos dimensiones',
 obj:'Crear y recorrer arrays y matrices; máximo, mínimo, buscar.',
 slides:[
  {t:'Un array es una fila de casillas', b:['Mismo tipo, tamaño fijo.','Índices de <b>0 a length − 1</b>.','<code>new int[5]</code> → cinco ceros.','<code>v[v.length]</code> → ArrayIndexOutOfBoundsException.'], c:'int[] notas = new int[5];\nfor (int i = 0; i < notas.length; i++) {\n    notas[i] = (i + 1) * 2;\n}\nSystem.out.println(Arrays.toString(notas));'},
  {t:'Recorridos típicos', b:['Acumular (suma, media).','Elegir (máximo: empieza por <code>v[0]</code>).','Buscar: <code>return i</code> al encontrar, <code>-1</code> al final.','<code>println(v)</code> no sirve: usa <code>Arrays.toString(v)</code>.']},
  {t:'Referencias y matrices', b:['<code>int[] b = a;</code> NO copia: dos nombres, un solo array.','Copiar de verdad: <code>Arrays.copyOf(a, a.length)</code>.','Matriz: <code>int[3][4]</code> = 3 filas, 4 columnas. <code>m.length</code> filas, <code>m[0].length</code> columnas.']}],
 guion:['Dibuja las casillas con sus índices. Enfatiza que empiezan en 0 y que el último es length−1.','Muestra la excepción: <code>v[5]</code> en un array de 5. Que lean el error.','Máximo: parte de <code>v[0]</code>, no de un número inventado. Insiste.','Referencias: ejecuta el ejemplo de <code>b = a</code> y deja que se sorprendan.'],
 trampa:'Índice fuera de rango y empezar el máximo/mínimo con números inventados (max = 0 falla con negativos).',
 check:[['Un array de 8 posiciones, ¿cuál es el último índice válido?','7.'],['Haces int[] b = a; b[0] = 5;. ¿Qué vale a[0]?','5: son el mismo array.']],
 fichas:[
  {n:1, t:'Rellenar y mostrar', e:'Crea un array de 5 enteros con los valores 10, 20, 30, 40 y 50 (con un for) y muéstralo con Arrays.toString.',
   s:'import java.util.Arrays;\n\npublic class Relleno {\n    public static void main(String[] args) {\n        int[] v = new int[5];\n        for (int i = 0; i < v.length; i++) v[i] = (i + 1) * 10;\n        System.out.println(Arrays.toString(v));\n    }\n}'},
  {n:2, t:'Estadísticas', e:'Pide 5 números y muestra la suma, la media, el máximo y el mínimo.',
   s:'Scanner sc = new Scanner(System.in);\ndouble[] v = new double[5];\nfor (int i = 0; i < v.length; i++) {\n    System.out.println("Número " + (i + 1) + ":");\n    v[i] = sc.nextDouble();\n}\ndouble suma = 0, max = v[0], min = v[0];\nfor (double x : v) {\n    suma += x;\n    if (x > max) max = x;\n    if (x < min) min = x;\n}\nSystem.out.println("Suma: " + suma);\nSystem.out.println("Media: " + suma / v.length);\nSystem.out.println("Máximo: " + max + "  Mínimo: " + min);'},
  {n:2, t:'Buscar', e:'Con el array {4, 8, 15, 16, 23, 42}, pide un número y di en qué posición está o «no está».',
   s:'Scanner sc = new Scanner(System.in);\nint[] v = {4, 8, 15, 16, 23, 42};\nint x = sc.nextInt();\nint pos = -1;\nfor (int i = 0; i < v.length; i++) {\n    if (v[i] == x) { pos = i; break; }\n}\nif (pos == -1) System.out.println("No está");\nelse System.out.println("Está en la posición " + pos);'},
  {n:3, t:'Matriz 3×3', e:'Crea una matriz 3×3 con los números del 1 al 9, muéstrala fila a fila y calcula la suma de la diagonal principal.',
   s:'int[][] m = new int[3][3];\nint k = 1;\nfor (int i = 0; i < 3; i++)\n    for (int j = 0; j < 3; j++)\n        m[i][j] = k++;\nfor (int[] fila : m) System.out.println(Arrays.toString(fila));\nint diag = 0;\nfor (int i = 0; i < 3; i++) diag += m[i][i];\nSystem.out.println("Diagonal: " + diag); // 15'},
  {n:3, t:'Inversa', e:'Muestra el array {1, 2, 3, 4, 5} del revés (a) sin modificarlo y (b) dándole la vuelta dentro del propio array con un intercambio de parejas.',
   s:'int[] v = {1, 2, 3, 4, 5};\nfor (int i = v.length - 1; i >= 0; i--) System.out.print(v[i] + " ");\nSystem.out.println();\nfor (int i = 0; i < v.length / 2; i++) {\n    int tmp = v[i];\n    v[i] = v[v.length - 1 - i];\n    v[v.length - 1 - i] = tmp;\n}\nSystem.out.println(Arrays.toString(v)); // [5, 4, 3, 2, 1]'}]},

{id:'str', t:'String y char', min:20, teo:8, pra:12, aula:'String y char',
 obj:'Comparar y recorrer textos letra a letra.',
 slides:[
  {t:'String: un texto con métodos', b:['<code>length()</code>, <code>charAt(i)</code> (desde 0), <code>toUpperCase()</code>, <code>substring</code>.','<code>char</code> = un carácter entre comillas simples; por dentro es un número.','Último carácter: <code>s.charAt(s.length() - 1)</code>.']},
  {t:'Reglas de oro', b:['Comparar con <b><code>equals</code></b>, no con <code>==</code>.','Los String son inmutables: <code>s.toUpperCase();</code> suelto no hace nada. Guarda: <code>s = s.toUpperCase();</code>.','Recorrer: <code>for (int i = 0; i &lt; s.length(); i++) { char c = s.charAt(i); }</code>'], c:'String a = "hola";\nString b = new String("hola");\nSystem.out.println(a == b);       // false\nSystem.out.println(a.equals(b));  // true'}],
 guion:['Demuestra <code>==</code> contra <code>equals</code> con el ejemplo de la slide.','Recorre «banana» contando las a, con la traza de posiciones.','Pide que predigan qué imprime <code>s.toUpperCase();</code> sin guardar.'],
 trampa:'<code>==</code> para comparar textos, y <code>charAt(s.length())</code> (se sale por uno).',
 check:[['¿Cómo compruebas que dos Strings tienen el mismo texto?','Con a.equals(b), no con ==.'],['Si s = "hola", ¿qué da s.charAt(s.length())?','Una excepción: el último índice es length() - 1.']],
 fichas:[
  {n:1, t:'Radiografía de una palabra', e:'Pide una palabra y muestra su longitud, su primera letra, su última letra y la palabra en mayúsculas.',
   s:'Scanner sc = new Scanner(System.in);\nString s = sc.next();\nSystem.out.println(s.length());\nSystem.out.println(s.charAt(0));\nSystem.out.println(s.charAt(s.length() - 1));\nSystem.out.println(s.toUpperCase());'},
  {n:2, t:'Cuenta vocales', e:'Pide una frase y cuenta cuántas vocales tiene (en minúscula; pásala a minúsculas antes).',
   s:'Scanner sc = new Scanner(System.in);\nString s = sc.nextLine().toLowerCase();\nint n = 0;\nfor (int i = 0; i < s.length(); i++) {\n    char c = s.charAt(i);\n    if (c == \'a\' || c == \'e\' || c == \'i\' || c == \'o\' || c == \'u\') n++;\n}\nSystem.out.println(n);'},
  {n:3, t:'Palíndromo', e:'Pide una palabra y di si es palíndromo (se lee igual al revés), ignorando mayúsculas. Ej.: «Ana», «reconocer».',
   s:'Scanner sc = new Scanner(System.in);\nString s = sc.next().toLowerCase();\nboolean ok = true;\nfor (int i = 0; i < s.length() / 2; i++) {\n    if (s.charAt(i) != s.charAt(s.length() - 1 - i)) { ok = false; break; }\n}\nSystem.out.println(ok ? "Es palíndromo" : "No lo es");'}]},

{id:'metodos', t:'Métodos (funciones)', min:30, teo:10, pra:20, aula:'Métodos (funciones)',
 obj:'Trocear un programa en métodos con parámetros y return.',
 slides:[
  {t:'Un método = un trozo con nombre', b:['Cabecera: qué <b>devuelve</b>, cómo se <b>llama</b>, qué <b>recibe</b>.','<code>void</code> = no devuelve nada.','<code>return</code> entrega el resultado y termina el método.','Devolver ≠ imprimir.'], c:'static int sumar(int a, int b) {\n    return a + b;\n}\n\nint r = sumar(2, 3);   // r vale 5'},
  {t:'Cómo viajan los datos', b:['Números y boolean: por <b>valor</b> (el método trabaja con una copia).','Arrays: se copia la <b>referencia</b>: si el método cambia <code>v[0]</code>, se ve fuera.','Desde <code>main</code> (static) solo llamas directamente a métodos <code>static</code>.']},
  {t:'Regla práctica', b:['Un método, una tarea.','Si el nombre necesita «y» (<code>leerYCalcular</code>), divídelo.','<code>main</code> solo coordina.']}],
 guion:['Refactoriza en directo el programa de la calculadora: saca <code>sumar</code>, <code>restar</code>… a métodos.','Ejecuta el ejemplo de copia contra referencia (<code>sumar(n)</code> contra <code>masDiez(n)</code> contra <code>poner(array)</code>).','Insiste: «devolver» y «imprimir» no son lo mismo.'],
 trampa:'Imprimir dentro del método cuando se pide devolver, y olvidar <code>static</code>.',
 check:[['Un método suma 10 a su parámetro int. ¿Cambia la variable de main?','No: recibe una copia. Hay que devolver el valor y guardarlo.'],['¿Qué diferencia hay entre void e int delante del nombre?','void no devuelve nada; int devuelve un entero y exige return.']],
 fichas:[
  {n:1, t:'Saludar', e:'Crea un método void saludar(String nombre) que muestre «Hola, <nombre>». Llámalo tres veces con nombres distintos.',
   s:'public class Saludos {\n    static void saludar(String nombre) {\n        System.out.println("Hola, " + nombre);\n    }\n\n    public static void main(String[] args) {\n        saludar("Ana");\n        saludar("Luis");\n        saludar("Marta");\n    }\n}'},
  {n:2, t:'Sumar y media', e:'Crea int sumar(int a, int b) y double media(double[] v) (devuelven, no imprimen). Pruébalos desde main.',
   s:'static int sumar(int a, int b) { return a + b; }\n\nstatic double media(double[] v) {\n    double suma = 0;\n    for (double x : v) suma += x;\n    return suma / v.length;\n}\n\npublic static void main(String[] args) {\n    System.out.println(sumar(2, 3));\n    System.out.println(media(new double[]{7, 8, 5}));\n}'},
  {n:2, t:'¿Es primo?', e:'Crea boolean esPrimo(int n) (cuidado con el 1) y úsalo para mostrar los primos hasta 30.',
   s:'static boolean esPrimo(int n) {\n    if (n < 2) return false;\n    for (int i = 2; i * i <= n; i++) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}\n\npublic static void main(String[] args) {\n    for (int i = 1; i <= 30; i++) {\n        if (esPrimo(i)) System.out.print(i + " ");\n    }\n    System.out.println();\n}'},
  {n:3, t:'Menú con métodos', e:'Menú con do…while y switch con 3 opciones (1 sumar, 2 media de un array, 0 salir), cada una en su método. Un solo Scanner static.',
   s:'static Scanner sc = new Scanner(System.in);\n\nstatic void opcionSumar() {\n    System.out.println("a:"); int a = sc.nextInt();\n    System.out.println("b:"); int b = sc.nextInt();\n    System.out.println(a + b);\n}\n\nstatic void opcionMedia() {\n    double[] v = new double[3];\n    for (int i = 0; i < v.length; i++) v[i] = sc.nextDouble();\n    double s = 0;\n    for (double x : v) s += x;\n    System.out.println(s / v.length);\n}\n\npublic static void main(String[] args) {\n    int op;\n    do {\n        System.out.println("1 sumar · 2 media · 0 salir");\n        op = sc.nextInt();\n        switch (op) {\n            case 1: opcionSumar(); break;\n            case 2: opcionMedia(); break;\n            case 0: System.out.println("Adiós"); break;\n            default: System.out.println("Opción no válida");\n        }\n    } while (op != 0);\n    sc.close();\n}'}]},

{id:'obj', t:'Clases y objetos', min:40, teo:15, pra:25, aula:'Clases y objetos',
 obj:'Crear clases con atributos privados, constructor y métodos; arrays de objetos.',
 slides:[
  {t:'Clase = molde, objeto = ejemplar', b:['La clase define <b>atributos</b> (datos) y <b>métodos</b> (acciones).','<code>new</code> crea un objeto.','Atributos <code>private</code> + <code>get</code>/<code>set</code>: <b>encapsulación</b> (el set puede validar).'], c:'class Persona {\n    private String nombre;\n    private int edad;\n\n    Persona(String nombre, int edad) {\n        this.nombre = nombre;\n        this.edad = edad;\n    }\n    String getNombre() { return nombre; }\n}'},
  {t:'Constructor y this', b:['Se llama como la clase y no tiene tipo de retorno.','Si escribes uno con parámetros, el vacío desaparece.','<code>this.edad = edad</code>: atributo contra parámetro.','Escribe <code>toString()</code> para imprimir objetos legibles.']},
  {t:'Arrays de objetos', b:['<code>new Alumno[3]</code> = 3 huecos <code>null</code>, no 3 alumnos.','Cada hueco necesita su <code>new</code>.','<code>v[0].getNota()</code> en un hueco vacío → NullPointerException.','<code>static</code> = de la clase (compartido); sin static = de cada objeto.']}],
 guion:['Analogía del molde de galletas: una clase, muchas galletas (objetos).','Construye <code>Persona</code> paso a paso; ejecuta con dos objetos distintos.','Quita el constructor vacío a propósito y llama <code>new Persona()</code>: que lean el error.','Array de objetos: muestra el <code>null</code> y la excepción. Es el error estrella del bloque.','Pon las clases en archivos propios o como <code>static class</code> dentro del main, según el IDE.'],
 trampa:'<code>NullPointerException</code> con arrays de objetos y olvidar <code>this</code> (el parámetro se asigna a sí mismo).',
 check:[['Escribes Alumno(double nota). ¿Funciona new Alumno()?','No: al escribir un constructor Java ya no crea el vacío.'],['Alumno[] v = new Alumno[3]; v[0].getNota() — ¿qué pasa?','NullPointerException: v[0] es null.']],
 fichas:[
  {n:1, t:'La clase Persona', e:'Crea la clase Persona con nombre y edad (private), constructor, getters y toString. En main crea dos personas e imprímelas.',
   s:'class Persona {\n    private String nombre;\n    private int edad;\n\n    Persona(String nombre, int edad) {\n        this.nombre = nombre;\n        this.edad = edad;\n    }\n    String getNombre() { return nombre; }\n    int getEdad() { return edad; }\n    @Override\n    public String toString() { return nombre + " (" + edad + ")"; }\n}\n\npublic class Prueba {\n    public static void main(String[] args) {\n        Persona a = new Persona("Ana", 20);\n        Persona b = new Persona("Luis", 25);\n        System.out.println(a);\n        System.out.println(b);\n    }\n}'},
  {n:2, t:'Cuenta bancaria', e:'Clase CuentaBancaria con saldo. ingresar(double) solo acepta cantidades > 0; retirar(double) no deja pasarse del saldo y devuelve boolean (true si se hizo). Pruébala.',
   s:'class CuentaBancaria {\n    private double saldo;\n\n    void ingresar(double c) {\n        if (c > 0) saldo += c;\n    }\n    boolean retirar(double c) {\n        if (c > 0 && c <= saldo) { saldo -= c; return true; }\n        return false;\n    }\n    double getSaldo() { return saldo; }\n}\n\n// en main:\nCuentaBancaria c = new CuentaBancaria();\nc.ingresar(100);\nSystem.out.println(c.retirar(150)); // false\nSystem.out.println(c.retirar(40));  // true\nSystem.out.println(c.getSaldo());   // 60.0'},
  {n:3, t:'Clase de alumnos', e:'Clase Alumno (nombre, nota con validación 0-10). Guarda 3 alumnos en un array, muestra la nota media y el nombre del mejor alumno. Cuidado con los huecos null.',
   s:'class Alumno {\n    private String nombre;\n    private double nota;\n\n    Alumno(String nombre, double nota) {\n        this.nombre = nombre;\n        setNota(nota);\n    }\n    void setNota(double nota) {\n        if (nota >= 0 && nota <= 10) this.nota = nota;\n    }\n    String getNombre() { return nombre; }\n    double getNota() { return nota; }\n}\n\n// en main:\nAlumno[] v = new Alumno[3];\nv[0] = new Alumno("Ana", 8);\nv[1] = new Alumno("Luis", 6.5);\nv[2] = new Alumno("Marta", 9);\ndouble suma = 0;\nAlumno mejor = v[0];\nfor (Alumno a : v) {\n    if (a == null) continue;\n    suma += a.getNota();\n    if (a.getNota() > mejor.getNota()) mejor = a;\n}\nSystem.out.println("Media: " + suma / v.length);\nSystem.out.println("Mejor: " + mejor.getNombre());'}]},

{id:'her', t:'Herencia, enum y ArrayList', min:25, teo:10, pra:15, aula:'Herencia y enum',
 obj:'Reutilizar código con extends y guardar objetos distintos en una lista.',
 slides:[
  {t:'Herencia: «es un»', b:['<code>class Perro extends Animal</code>: hereda atributos y métodos.','Prueba: «un Perro <b>es un</b> Animal». Si no suena bien, no es herencia.','Constructor de la hija: <code>super(...)</code> en la primera línea.'], c:'class Animal {\n    protected String nombre;\n    Animal(String nombre) { this.nombre = nombre; }\n    String sonido() { return "..."; }\n}\nclass Perro extends Animal {\n    Perro(String n) { super(n); }\n    @Override\n    String sonido() { return "Guau"; }\n}'},
  {t:'Polimorfismo', b:['Una variable de tipo padre puede guardar un hijo.','Se ejecuta el método de la clase <b>real</b> del objeto.','Así una lista de animales distintos puede hacer <code>sonido()</code> a todos.'], c:'ArrayList<Animal> zoo = new ArrayList<>();\nzoo.add(new Perro("Rex"));\nzoo.add(new Animal("Bicho"));\nfor (Animal a : zoo) System.out.println(a.sonido());'},
  {t:'enum y ArrayList', b:['<code>enum Color { ROJO, AZUL }</code>: valores cerrados; se comparan con <code>==</code>.','<code>ArrayList&lt;T&gt;</code>: <code>add</code>, <code>get(i)</code>, <code>size()</code>, <code>remove(i)</code>.','Tamaño: array <code>length</code> · String <code>length()</code> · ArrayList <code>size()</code>.']}],
 guion:['Usa el ejemplo de animales (nada de ajedrez). Dibuja la flecha hija → padre.','Ejecuta una lista mixta para que vean el polimorfismo funcionar.','Si vais justos de tiempo, haz enum y ArrayList solo en demo y deja como tarea la ficha Maestro.'],
 trampa:'Olvidar <code>super(...)</code> y confundir <code>length</code>, <code>length()</code> y <code>size()</code>.',
 check:[['¿Qué significa class Perro extends Animal?','Que Perro hereda atributos y métodos de Animal y puede añadir los suyos.'],['Animal a = new Perro("Rex"); a.sonido(); ¿qué método se ejecuta?','El de Perro: manda la clase real del objeto.']],
 fichas:[
  {n:1, t:'Perro y gato', e:'Animal (nombre, método sonido() que devuelve «...»). Perro y Gato lo heredan y sobrescriben sonido(). Crea uno de cada y muestra «Rex dice Guau».',
   s:'class Animal {\n    protected String nombre;\n    Animal(String nombre) { this.nombre = nombre; }\n    String sonido() { return "..."; }\n    String hablar() { return nombre + " dice " + sonido(); }\n}\nclass Perro extends Animal {\n    Perro(String n) { super(n); }\n    @Override String sonido() { return "Guau"; }\n}\nclass Gato extends Animal {\n    Gato(String n) { super(n); }\n    @Override String sonido() { return "Miau"; }\n}\n\n// main:\nSystem.out.println(new Perro("Rex").hablar());\nSystem.out.println(new Gato("Tom").hablar());'},
  {n:2, t:'El zoo', e:'Guarda animales de varios tipos en un ArrayList<Animal> y recórrelo mostrando lo que dice cada uno. Muestra cuántos hay con size().',
   s:'ArrayList<Animal> zoo = new ArrayList<>();\nzoo.add(new Perro("Rex"));\nzoo.add(new Gato("Tom"));\nzoo.add(new Animal("Bicho"));\nfor (Animal a : zoo) System.out.println(a.hablar());\nSystem.out.println("Animales: " + zoo.size());'},
  {n:3, t:'Empleados y gerentes', e:'Empleado (nombre, sueldo, método sueldoTotal()). Gerente hereda y suma un bonus. Guarda varios en una lista y muestra el total de nóminas. Usa un enum Categoria { JUNIOR, SENIOR } en Empleado.',
   s:'enum Categoria { JUNIOR, SENIOR }\n\nclass Empleado {\n    protected String nombre;\n    protected double sueldo;\n    protected Categoria cat;\n    Empleado(String n, double s, Categoria c) { nombre = n; sueldo = s; cat = c; }\n    double sueldoTotal() { return sueldo; }\n}\nclass Gerente extends Empleado {\n    private double bonus;\n    Gerente(String n, double s, double bonus) {\n        super(n, s, Categoria.SENIOR);\n        this.bonus = bonus;\n    }\n    @Override double sueldoTotal() { return sueldo + bonus; }\n}\n\n// main:\nArrayList<Empleado> lista = new ArrayList<>();\nlista.add(new Empleado("Ana", 1500, Categoria.JUNIOR));\nlista.add(new Gerente("Luis", 2500, 500));\ndouble total = 0;\nfor (Empleado e : lista) total += e.sueldoTotal();\nSystem.out.println(total); // 4500.0'}]},

{id:'exc', t:'Excepciones', min:20, teo:8, pra:12, aula:'Excepciones',
 obj:'Capturar errores de ejecución y reintentar una lectura.',
 slides:[
  {t:'Un error al ejecutar', b:['Compila bien y revienta en marcha: <b>excepción</b>.','Típicas: <code>InputMismatchException</code>, <code>ArithmeticException</code> (int/0), <code>ArrayIndexOutOfBounds</code>, <code>NullPointerException</code>.','<code>10.0 / 0</code> no falla: da <code>Infinity</code>.'], c:'try {\n    System.out.println(10 / 0);\n} catch (ArithmeticException e) {\n    System.out.println("No se puede dividir entre 0");\n} finally {\n    System.out.println("Siempre");\n}'},
  {t:'Reintentar la lectura', b:['<code>while</code> + <code>try</code> + <code>catch</code>.','En el catch, descarta la palabra mala con <code>sc.next()</code>; si no, se queda en el búfer y el bucle no acaba.','Lanzar la tuya: <code>throw new IllegalArgumentException("mensaje")</code>.']}],
 guion:['Provoca tres excepciones distintas en directo y que identifiquen la línea y el tipo del mensaje rojo.','Reintentar la lectura: ejecuta SIN el <code>sc.next()</code> y deja que se cuelgue (bucle infinito); luego arréglalo.','Cierra con <code>throw</code> en un set.'],
 trampa:'Olvidar <code>sc.next()</code> en el catch: bucle infinito.',
 check:[['¿Qué pasa con 10 / 0 y con 10.0 / 0?','El primero lanza ArithmeticException; el segundo da Infinity.'],['¿Cuándo se ejecuta finally?','Siempre, haya habido excepción o no.']],
 fichas:[
  {n:1, t:'Dividir sin romper', e:'Pide dos enteros y divide. Si el segundo es 0, captura la ArithmeticException y avisa.',
   s:'Scanner sc = new Scanner(System.in);\nint a = sc.nextInt(), b = sc.nextInt();\ntry {\n    System.out.println(a / b);\n} catch (ArithmeticException e) {\n    System.out.println("No se puede dividir entre 0");\n}'},
  {n:2, t:'Pedir un entero hasta acertar', e:'Pide un número entero. Si escriben letras, avisa y vuelve a pedirlo, sin romper el programa.',
   s:'import java.util.*;\n\nScanner sc = new Scanner(System.in);\nint n = 0;\nboolean ok = false;\nwhile (!ok) {\n    try {\n        System.out.println("Número:");\n        n = sc.nextInt();\n        ok = true;\n    } catch (InputMismatchException e) {\n        System.out.println("Eso no es un entero");\n        sc.next();   // descarta la palabra mala\n    }\n}\nSystem.out.println("Has escrito " + n);'},
  {n:3, t:'Edad válida', e:'Clase Persona con setEdad(int) que lanza IllegalArgumentException si la edad es negativa o mayor de 120. En main, captura el error y muestra su mensaje.',
   s:'class Persona {\n    private int edad;\n    void setEdad(int edad) {\n        if (edad < 0 || edad > 120)\n            throw new IllegalArgumentException("Edad no válida: " + edad);\n        this.edad = edad;\n    }\n}\n\n// main:\nPersona p = new Persona();\ntry {\n    p.setEdad(-5);\n} catch (IllegalArgumentException e) {\n    System.out.println(e.getMessage());\n}'}]},

{id:'reto', t:'Mini-reto final y cierre', min:20, teo:3, pra:17, aula:'Todo el temario',
 obj:'Juntar bucle, switch, ArrayList y método en un programa pequeño.',
 slides:[
  {t:'Mini-reto: lista de la compra', b:['Menú con <b>do…while</b> y <b>switch</b>.','1 añadir · 2 listar · 3 borrar por posición · 0 salir.','Datos en un <code>ArrayList&lt;String&gt;</code>.','Cada opción en su <b>método</b>; protege el borrado con <b>try/catch</b>.']},
  {t:'Qué te llevas', b:['Variables, operadores y Scanner.','Decisiones y bucles.','Arrays, String y métodos.','Clases, herencia y excepciones.','Siguiente paso: practicar un poco cada día en la <b>Aula de programación</b>.']}],
 guion:['Dales 15 min para hacerlo solos o en parejas; tú circulas.','Pon la solución en pantalla y comenta solo una decisión de diseño.','Cierra con cada persona diciendo UNA cosa que no sabía hace 6 horas.','Reparte los usuarios del aula online para que sigan practicando.'],
 trampa:'Quien termine pronto: que añada «buscar» o que guarde la lista en un array de objetos Producto.',
 check:[['¿Qué estructura usas para un menú que se repite hasta salir?','Un do…while con un switch dentro.']],
 fichas:[
  {n:3, t:'Lista de la compra', e:'Menú: 1 añadir producto, 2 mostrar la lista, 3 borrar un producto por su número, 0 salir. Usa un ArrayList<String> y un método por opción. Si el número de borrado no existe, avisa sin que el programa se rompa.',
   s:'import java.util.*;\n\npublic class Compra {\n    static Scanner sc = new Scanner(System.in);\n    static ArrayList<String> lista = new ArrayList<>();\n\n    static void anadir() {\n        System.out.println("Producto:");\n        lista.add(sc.nextLine());\n    }\n    static void mostrar() {\n        for (int i = 0; i < lista.size(); i++)\n            System.out.println((i + 1) + ". " + lista.get(i));\n    }\n    static void borrar() {\n        System.out.println("Número a borrar:");\n        int n = sc.nextInt();\n        sc.nextLine();\n        try {\n            lista.remove(n - 1);\n        } catch (IndexOutOfBoundsException e) {\n            System.out.println("Ese número no existe");\n        }\n    }\n\n    public static void main(String[] args) {\n        int op;\n        do {\n            System.out.println("1 añadir · 2 mostrar · 3 borrar · 0 salir");\n            op = sc.nextInt();\n            sc.nextLine();\n            switch (op) {\n                case 1: anadir(); break;\n                case 2: mostrar(); break;\n                case 3: borrar(); break;\n                case 0: System.out.println("Adiós"); break;\n                default: System.out.println("Opción no válida");\n            }\n        } while (op != 0);\n        sc.close();\n    }\n}'}]}
];

/* Descansos: después de los bloques con estos id */
const DESCANSOS = {cond:10, str:10};
const INICIO_DEF = '09:00';

function agenda(inicio){
  const [h,m] = inicio.split(':').map(Number); let t = h*60+m; const f = x => String(Math.floor(x/60)%24).padStart(2,'0')+':'+String(x%60).padStart(2,'0');
  const filas = []; let total = 0;
  BLOQUES.forEach((b,i)=>{ filas.push({tipo:'bloque', n:i, b, de:f(t), a:f(t+b.min)}); t += b.min; total += b.min;
    if(DESCANSOS[b.id]){ filas.push({tipo:'desc', min:DESCANSOS[b.id], de:f(t), a:f(t+DESCANSOS[b.id])}); t += DESCANSOS[b.id]; total += DESCANSOS[b.id]; } });
  return {filas, total, fin:f(t)};
}
