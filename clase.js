/* Datos públicos de la clase intensiva de Java (agenda, diapositivas y enunciados).
   El guion, las soluciones y las comprobaciones están en la base de datos y solo las lee un profesor. */
const NIV = {"1":"Padawan","2":"Jedi","3":"Maestro Jedi"};
const BLOQUES = [
 {
  "id": "base",
  "t": "Primer programa",
  "min": 25,
  "teo": 10,
  "pra": 15,
  "aula": "Estructura de un programa",
  "obj": "Escribir, compilar y ejecutar un Hola mundo y saber qué es main.",
  "slides": [
   {
    "t": "Programar = dar instrucciones exactas",
    "b": [
     "Un programa es una receta: pasos en orden, sin ambigüedad.",
     "Java: lo escribes, se <b>compila</b> y se <b>ejecuta</b>.",
     "<b>JDK</b> = herramientas (javac). <b>JVM</b> = la máquina que ejecuta el bytecode."
    ]
   },
   {
    "t": "El programa más pequeño",
    "b": [
     "Todo vive dentro de una <b>clase</b>.",
     "Empieza en <code>main</code>.",
     "Cada instrucción acaba en <code>;</code>."
    ],
    "c": "public class Hola {\n    public static void main(String[] args) {\n        System.out.println(\"Hola, mundo\");\n    }\n}"
   },
   {
    "t": "Compilar no es ejecutar",
    "b": [
     "<code>javac Hola.java</code> → crea <code>Hola.class</code>.",
     "<code>java Hola</code> → lo ejecuta.",
     "La clase pública y el archivo se llaman igual, con las mismas mayúsculas.",
     "<code>print</code> no salta de línea; <code>println</code> sí."
    ]
   }
  ],
  "fichas": [
   {
    "n": 1,
    "t": "Preséntate",
    "e": "Escribe un programa que muestre en dos líneas: «Hola, soy <tu nombre>» y «Vivo en <tu ciudad>»."
   },
   {
    "n": 1,
    "t": "print contra println",
    "e": "Usa solo print (y un println al final) para que salga «Java es genial» en UNA línea, escrito en tres instrucciones."
   },
   {
    "n": 2,
    "t": "Caza el error",
    "e": "Este código no compila. Encuentra los 3 fallos y corrígelo:\n\npublic class Test {\n    public static void Main(String[] args) {\n        System.out.println(\"Hola\")\n        system.out.println(\"Adiós\");\n    }\n}"
   }
  ]
 },
 {
  "id": "tipos",
  "t": "Variables, tipos y operadores",
  "min": 30,
  "teo": 12,
  "pra": 18,
  "aula": "Variables, tipos y operadores",
  "obj": "Declarar variables, operar y no caer en la división entera.",
  "slides": [
   {
    "t": "Una variable es una caja con tipo",
    "b": [
     "<code>int</code> enteros · <code>double</code> decimales · <code>char</code> una letra · <code>boolean</code> true/false.",
     "<code>String</code> es texto, con comillas dobles.",
     "Una variable local sin valor no se puede usar."
    ],
    "c": "int edad = 18;\ndouble altura = 1.75;\nchar inicial = 'A';\nboolean estudia = true;\nString nombre = \"Ana\";"
   },
   {
    "t": "Operadores y la trampa de la división",
    "b": [
     "<code>+ - * /</code> y <code>%</code> (resto).",
     "Entre dos <code>int</code> la división es <b>entera</b>: <code>7 / 2</code> = 3.",
     "Para decimales, que uno sea double: <code>7 / 2.0</code> = 3.5."
    ],
    "c": "System.out.println(7 / 2);     // 3\nSystem.out.println(7 / 2.0);   // 3.5\nSystem.out.println(7 % 2);     // 1\nSystem.out.println((int) 9.99); // 9"
   },
   {
    "t": "Dos engaños clásicos",
    "b": [
     "<code>^</code> <b>no</b> es potencia (es XOR). Usa <code>Math.pow(base, exp)</code>.",
     "<code>\"Total: \" + 2 + 3</code> imprime <code>Total: 23</code>. Con paréntesis suma antes.",
     "El casting corta, no redondea."
    ]
   }
  ],
  "fichas": [
   {
    "n": 1,
    "t": "Mi ficha",
    "e": "Declara una variable de cada tipo (int, double, char, boolean, String) con tus datos y muéstralas, cada una en su línea."
   },
   {
    "n": 1,
    "t": "Predice y comprueba",
    "e": "Sin ejecutar, apunta qué imprimen: 17 / 5, 17 % 5, 17 / 5.0, (int) 3.99, \"N: \" + 1 + 1, 1 + 1 + \" :N\". Luego ejecútalo y revisa."
   },
   {
    "n": 2,
    "t": "El círculo",
    "e": "Con radio = 3, calcula e imprime el área (π·r²) y el perímetro (2·π·r). Usa Math.PI y Math.pow."
   },
   {
    "n": 3,
    "t": "La esfera sin trampa",
    "e": "Calcula el volumen de una esfera de radio 2 (4/3·π·r³). Haz primero la versión que sale mal (con 4/3) y explica por qué; luego arréglala. Después calcula la media de las notas 7, 8 y 5 con decimales."
   }
  ]
 },
 {
  "id": "scan",
  "t": "Entrada por teclado (Scanner)",
  "min": 20,
  "teo": 8,
  "pra": 12,
  "aula": "Entrada por teclado con Scanner",
  "obj": "Leer números y textos del usuario sin que se «coma» líneas.",
  "slides": [
   {
    "t": "Leer del teclado",
    "b": [
     "<code>import java.util.Scanner;</code> y un solo <code>Scanner sc = new Scanner(System.in);</code>",
     "<code>nextInt()</code>, <code>nextDouble()</code>, <code>next()</code>: una palabra.",
     "<code>nextLine()</code>: la línea entera."
    ],
    "c": "Scanner sc = new Scanner(System.in);\nSystem.out.println(\"Edad:\");\nint edad = sc.nextInt();"
   },
   {
    "t": "La trampa del Enter",
    "b": [
     "Tras <code>nextInt()</code> el Enter se queda en el búfer.",
     "El siguiente <code>nextLine()</code> lo lee y devuelve «vacío».",
     "Arreglo: un <code>sc.nextLine();</code> de limpieza justo después del número."
    ],
    "c": "int edad = sc.nextInt();\nsc.nextLine();            // limpia el Enter\nString nombre = sc.nextLine();"
   },
   {
    "t": "Dos avisos más",
    "b": [
     "Windows en español: <code>nextDouble()</code> espera <b>coma</b> (7,5).",
     "<code>sc.close()</code> cierra también el teclado: ciérralo una vez, al final."
    ]
   }
  ],
  "fichas": [
   {
    "n": 1,
    "t": "Saludo personalizado",
    "e": "Pide el nombre y la edad y muestra «Ana tiene 18 años». Cuidado con el orden: lee primero la edad y luego el nombre para provocar la trampa, y arréglala."
   },
   {
    "n": 2,
    "t": "Calculadora de dos números",
    "e": "Pide dos números decimales y muestra suma, resta, producto y división."
   },
   {
    "n": 2,
    "t": "Precio con IVA",
    "e": "Pide un precio sin IVA y calcula el total con un 21 % de IVA. Muéstralo con dos decimales (pista: System.out.printf(\"%.2f%n\", x))."
   },
   {
    "n": 3,
    "t": "Euros a dólares",
    "e": "Pide una cantidad en euros y la tasa de cambio. Muestra el resultado en dólares con 2 decimales y vuelve a convertirlo a euros para comprobar que sale lo mismo."
   }
  ]
 },
 {
  "id": "cond",
  "t": "Condicionales: if y switch",
  "min": 30,
  "teo": 10,
  "pra": 20,
  "aula": "Condicionales: if y switch",
  "obj": "Tomar decisiones con if / else if / else y switch.",
  "slides": [
   {
    "t": "if / else if / else",
    "b": [
     "Se ejecuta <b>solo la primera</b> rama que se cumple.",
     "Comparar: <code>== != &lt; &gt; &lt;= &gt;=</code>. <code>=</code> asigna, <code>==</code> compara.",
     "Textos: <code>equals</code>, nunca <code>==</code>."
    ],
    "c": "if (nota < 5) System.out.println(\"Suspenso\");\nelse if (nota < 7) System.out.println(\"Aprobado\");\nelse System.out.println(\"Notable o más\");"
   },
   {
    "t": "Y, o, no",
    "b": [
     "<code>&amp;&amp;</code> y · <code>||</code> o · <code>!</code> no.",
     "Nota válida: <code>nota &gt;= 0 &amp;&amp; nota &lt;= 10</code>.",
     "Nota NO válida: <code>nota &lt; 0 || nota &gt; 10</code>.",
     "Cortocircuito: si la primera parte decide, la segunda no se mira."
    ]
   },
   {
    "t": "switch",
    "b": [
     "Compara una variable con valores fijos: int, char, String, enum (no double).",
     "Cada <code>case</code> acaba en <code>break</code>; sin él, <b>sigue</b> (fall-through).",
     "<code>default</code> recoge el resto."
    ],
    "c": "switch (op) {\n    case 1: System.out.println(\"A\"); break;\n    case 2: System.out.println(\"B\"); break;\n    default: System.out.println(\"?\");\n}"
   }
  ],
  "fichas": [
   {
    "n": 1,
    "t": "¿Mayor de edad?",
    "e": "Pide la edad y di si es mayor o menor de edad."
   },
   {
    "n": 1,
    "t": "Par o impar",
    "e": "Pide un número entero y di si es par o impar."
   },
   {
    "n": 2,
    "t": "La nota",
    "e": "Pide una nota de 0 a 10. Si no es válida, avisa. Si lo es: <5 Suspenso, <7 Aprobado, <9 Notable, resto Sobresaliente."
   },
   {
    "n": 3,
    "t": "Calculadora con switch",
    "e": "Pide dos números y un operador (+, -, *, /). Resuelve con switch sobre un char. Si dividen entre 0, avisa en vez de calcular. Pista: sc.next().charAt(0)."
   }
  ]
 },
 {
  "id": "bucles",
  "t": "Bucles: for, while y do-while",
  "min": 35,
  "teo": 10,
  "pra": 25,
  "aula": "Bucles: for, while y do-while",
  "obj": "Repetir tareas con el bucle adecuado: contador, acumulador, centinela y validación.",
  "slides": [
   {
    "t": "Tres bucles, tres usos",
    "b": [
     "<code>for</code>: sé cuántas vueltas.",
     "<code>while</code>: depende de una condición; puede no entrar nunca.",
     "<code>do…while</code>: al menos una vez (menús, validar datos)."
    ],
    "c": "for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}"
   },
   {
    "t": "Patrones que verás siempre",
    "b": [
     "<b>Contador</b>: <code>cont++</code>.",
     "<b>Acumulador</b>: <code>suma += x</code>.",
     "<b>Centinela</b>: un valor (p. ej. -1) que significa «se acabó» y no cuenta como dato."
    ],
    "c": "int suma = 0;\nfor (int i = 1; i <= 4; i++) {\n    suma += i;\n}\nSystem.out.println(suma); // 10"
   },
   {
    "t": "Validar y anidar",
    "b": [
     "La condición del while es la del dato <b>malo</b>.",
     "Bucle dentro de bucle: 3 × 4 = 12 vueltas.",
     "<code>break</code> sale del bucle más cercano; <code>continue</code> salta a la siguiente vuelta.",
     "Un <code>;</code> tras <code>for(...)</code> crea un bucle vacío."
    ],
    "c": "do {\n    nota = sc.nextInt();\n} while (nota < 0 || nota > 10);"
   }
  ],
  "fichas": [
   {
    "n": 1,
    "t": "Cuenta atrás",
    "e": "Muestra del 1 al 10 y luego del 10 al 1."
   },
   {
    "n": 1,
    "t": "Suma hasta n",
    "e": "Pide un número n y muestra la suma de 1 a n."
   },
   {
    "n": 2,
    "t": "Media con centinela",
    "e": "Pide notas hasta que escriban -1 y muestra la media (sin contar el -1). Si no hay ninguna nota, avisa."
   },
   {
    "n": 2,
    "t": "Tabla de multiplicar",
    "e": "Pide un número y muestra su tabla del 1 al 10 con el formato «7 x 3 = 21»."
   },
   {
    "n": 3,
    "t": "Adivina el número",
    "e": "La máquina elige un número del 1 al 100 (aleatorio). El usuario lo intenta; en cada fallo dile «más alto» o «más bajo». Al acertar, muestra los intentos."
   },
   {
    "n": 3,
    "t": "Pirámide",
    "e": "Pide una altura n y dibuja una pirámide de asteriscos (fila 1 con 1, fila 2 con 2…). Pista: dos for anidados."
   }
  ]
 },
 {
  "id": "arrays",
  "t": "Arrays",
  "min": 35,
  "teo": 12,
  "pra": 23,
  "aula": "Arrays de una y dos dimensiones",
  "obj": "Crear y recorrer arrays y matrices; máximo, mínimo, buscar.",
  "slides": [
   {
    "t": "Un array es una fila de casillas",
    "b": [
     "Mismo tipo, tamaño fijo.",
     "Índices de <b>0 a length − 1</b>.",
     "<code>new int[5]</code> → cinco ceros.",
     "<code>v[v.length]</code> → ArrayIndexOutOfBoundsException."
    ],
    "c": "int[] notas = new int[5];\nfor (int i = 0; i < notas.length; i++) {\n    notas[i] = (i + 1) * 2;\n}\nSystem.out.println(Arrays.toString(notas));"
   },
   {
    "t": "Recorridos típicos",
    "b": [
     "Acumular (suma, media).",
     "Elegir (máximo: empieza por <code>v[0]</code>).",
     "Buscar: <code>return i</code> al encontrar, <code>-1</code> al final.",
     "<code>println(v)</code> no sirve: usa <code>Arrays.toString(v)</code>."
    ]
   },
   {
    "t": "Referencias y matrices",
    "b": [
     "<code>int[] b = a;</code> NO copia: dos nombres, un solo array.",
     "Copiar de verdad: <code>Arrays.copyOf(a, a.length)</code>.",
     "Matriz: <code>int[3][4]</code> = 3 filas, 4 columnas. <code>m.length</code> filas, <code>m[0].length</code> columnas."
    ]
   }
  ],
  "fichas": [
   {
    "n": 1,
    "t": "Rellenar y mostrar",
    "e": "Crea un array de 5 enteros con los valores 10, 20, 30, 40 y 50 (con un for) y muéstralo con Arrays.toString."
   },
   {
    "n": 2,
    "t": "Estadísticas",
    "e": "Pide 5 números y muestra la suma, la media, el máximo y el mínimo."
   },
   {
    "n": 2,
    "t": "Buscar",
    "e": "Con el array {4, 8, 15, 16, 23, 42}, pide un número y di en qué posición está o «no está»."
   },
   {
    "n": 3,
    "t": "Matriz 3×3",
    "e": "Crea una matriz 3×3 con los números del 1 al 9, muéstrala fila a fila y calcula la suma de la diagonal principal."
   },
   {
    "n": 3,
    "t": "Inversa",
    "e": "Muestra el array {1, 2, 3, 4, 5} del revés (a) sin modificarlo y (b) dándole la vuelta dentro del propio array con un intercambio de parejas."
   }
  ]
 },
 {
  "id": "str",
  "t": "String y char",
  "min": 20,
  "teo": 8,
  "pra": 12,
  "aula": "String y char",
  "obj": "Comparar y recorrer textos letra a letra.",
  "slides": [
   {
    "t": "String: un texto con métodos",
    "b": [
     "<code>length()</code>, <code>charAt(i)</code> (desde 0), <code>toUpperCase()</code>, <code>substring</code>.",
     "<code>char</code> = un carácter entre comillas simples; por dentro es un número.",
     "Último carácter: <code>s.charAt(s.length() - 1)</code>."
    ]
   },
   {
    "t": "Reglas de oro",
    "b": [
     "Comparar con <b><code>equals</code></b>, no con <code>==</code>.",
     "Los String son inmutables: <code>s.toUpperCase();</code> suelto no hace nada. Guarda: <code>s = s.toUpperCase();</code>.",
     "Recorrer: <code>for (int i = 0; i &lt; s.length(); i++) { char c = s.charAt(i); }</code>"
    ],
    "c": "String a = \"hola\";\nString b = new String(\"hola\");\nSystem.out.println(a == b);       // false\nSystem.out.println(a.equals(b));  // true"
   }
  ],
  "fichas": [
   {
    "n": 1,
    "t": "Radiografía de una palabra",
    "e": "Pide una palabra y muestra su longitud, su primera letra, su última letra y la palabra en mayúsculas."
   },
   {
    "n": 2,
    "t": "Cuenta vocales",
    "e": "Pide una frase y cuenta cuántas vocales tiene (en minúscula; pásala a minúsculas antes)."
   },
   {
    "n": 3,
    "t": "Palíndromo",
    "e": "Pide una palabra y di si es palíndromo (se lee igual al revés), ignorando mayúsculas. Ej.: «Ana», «reconocer»."
   }
  ]
 },
 {
  "id": "metodos",
  "t": "Métodos (funciones)",
  "min": 30,
  "teo": 10,
  "pra": 20,
  "aula": "Métodos (funciones)",
  "obj": "Trocear un programa en métodos con parámetros y return.",
  "slides": [
   {
    "t": "Un método = un trozo con nombre",
    "b": [
     "Cabecera: qué <b>devuelve</b>, cómo se <b>llama</b>, qué <b>recibe</b>.",
     "<code>void</code> = no devuelve nada.",
     "<code>return</code> entrega el resultado y termina el método.",
     "Devolver ≠ imprimir."
    ],
    "c": "static int sumar(int a, int b) {\n    return a + b;\n}\n\nint r = sumar(2, 3);   // r vale 5"
   },
   {
    "t": "Cómo viajan los datos",
    "b": [
     "Números y boolean: por <b>valor</b> (el método trabaja con una copia).",
     "Arrays: se copia la <b>referencia</b>: si el método cambia <code>v[0]</code>, se ve fuera.",
     "Desde <code>main</code> (static) solo llamas directamente a métodos <code>static</code>."
    ]
   },
   {
    "t": "Regla práctica",
    "b": [
     "Un método, una tarea.",
     "Si el nombre necesita «y» (<code>leerYCalcular</code>), divídelo.",
     "<code>main</code> solo coordina."
    ]
   }
  ],
  "fichas": [
   {
    "n": 1,
    "t": "Saludar",
    "e": "Crea un método void saludar(String nombre) que muestre «Hola, <nombre>». Llámalo tres veces con nombres distintos."
   },
   {
    "n": 2,
    "t": "Sumar y media",
    "e": "Crea int sumar(int a, int b) y double media(double[] v) (devuelven, no imprimen). Pruébalos desde main."
   },
   {
    "n": 2,
    "t": "¿Es primo?",
    "e": "Crea boolean esPrimo(int n) (cuidado con el 1) y úsalo para mostrar los primos hasta 30."
   },
   {
    "n": 3,
    "t": "Menú con métodos",
    "e": "Menú con do…while y switch con 3 opciones (1 sumar, 2 media de un array, 0 salir), cada una en su método. Un solo Scanner static."
   }
  ]
 },
 {
  "id": "obj",
  "t": "Clases y objetos",
  "min": 40,
  "teo": 15,
  "pra": 25,
  "aula": "Clases y objetos",
  "obj": "Crear clases con atributos privados, constructor y métodos; arrays de objetos.",
  "slides": [
   {
    "t": "Clase = molde, objeto = ejemplar",
    "b": [
     "La clase define <b>atributos</b> (datos) y <b>métodos</b> (acciones).",
     "<code>new</code> crea un objeto.",
     "Atributos <code>private</code> + <code>get</code>/<code>set</code>: <b>encapsulación</b> (el set puede validar)."
    ],
    "c": "class Persona {\n    private String nombre;\n    private int edad;\n\n    Persona(String nombre, int edad) {\n        this.nombre = nombre;\n        this.edad = edad;\n    }\n    String getNombre() { return nombre; }\n}"
   },
   {
    "t": "Constructor y this",
    "b": [
     "Se llama como la clase y no tiene tipo de retorno.",
     "Si escribes uno con parámetros, el vacío desaparece.",
     "<code>this.edad = edad</code>: atributo contra parámetro.",
     "Escribe <code>toString()</code> para imprimir objetos legibles."
    ]
   },
   {
    "t": "Arrays de objetos",
    "b": [
     "<code>new Alumno[3]</code> = 3 huecos <code>null</code>, no 3 alumnos.",
     "Cada hueco necesita su <code>new</code>.",
     "<code>v[0].getNota()</code> en un hueco vacío → NullPointerException.",
     "<code>static</code> = de la clase (compartido); sin static = de cada objeto."
    ]
   }
  ],
  "fichas": [
   {
    "n": 1,
    "t": "La clase Persona",
    "e": "Crea la clase Persona con nombre y edad (private), constructor, getters y toString. En main crea dos personas e imprímelas."
   },
   {
    "n": 2,
    "t": "Cuenta bancaria",
    "e": "Clase CuentaBancaria con saldo. ingresar(double) solo acepta cantidades > 0; retirar(double) no deja pasarse del saldo y devuelve boolean (true si se hizo). Pruébala."
   },
   {
    "n": 3,
    "t": "Clase de alumnos",
    "e": "Clase Alumno (nombre, nota con validación 0-10). Guarda 3 alumnos en un array, muestra la nota media y el nombre del mejor alumno. Cuidado con los huecos null."
   }
  ]
 },
 {
  "id": "her",
  "t": "Herencia, enum y ArrayList",
  "min": 25,
  "teo": 10,
  "pra": 15,
  "aula": "Herencia y enum",
  "obj": "Reutilizar código con extends y guardar objetos distintos en una lista.",
  "slides": [
   {
    "t": "Herencia: «es un»",
    "b": [
     "<code>class Perro extends Animal</code>: hereda atributos y métodos.",
     "Prueba: «un Perro <b>es un</b> Animal». Si no suena bien, no es herencia.",
     "Constructor de la hija: <code>super(...)</code> en la primera línea."
    ],
    "c": "class Animal {\n    protected String nombre;\n    Animal(String nombre) { this.nombre = nombre; }\n    String sonido() { return \"...\"; }\n}\nclass Perro extends Animal {\n    Perro(String n) { super(n); }\n    @Override\n    String sonido() { return \"Guau\"; }\n}"
   },
   {
    "t": "Polimorfismo",
    "b": [
     "Una variable de tipo padre puede guardar un hijo.",
     "Se ejecuta el método de la clase <b>real</b> del objeto.",
     "Así una lista de animales distintos puede hacer <code>sonido()</code> a todos."
    ],
    "c": "ArrayList<Animal> zoo = new ArrayList<>();\nzoo.add(new Perro(\"Rex\"));\nzoo.add(new Animal(\"Bicho\"));\nfor (Animal a : zoo) System.out.println(a.sonido());"
   },
   {
    "t": "enum y ArrayList",
    "b": [
     "<code>enum Color { ROJO, AZUL }</code>: valores cerrados; se comparan con <code>==</code>.",
     "<code>ArrayList&lt;T&gt;</code>: <code>add</code>, <code>get(i)</code>, <code>size()</code>, <code>remove(i)</code>.",
     "Tamaño: array <code>length</code> · String <code>length()</code> · ArrayList <code>size()</code>."
    ]
   }
  ],
  "fichas": [
   {
    "n": 1,
    "t": "Perro y gato",
    "e": "Animal (nombre, método sonido() que devuelve «...»). Perro y Gato lo heredan y sobrescriben sonido(). Crea uno de cada y muestra «Rex dice Guau»."
   },
   {
    "n": 2,
    "t": "El zoo",
    "e": "Guarda animales de varios tipos en un ArrayList<Animal> y recórrelo mostrando lo que dice cada uno. Muestra cuántos hay con size()."
   },
   {
    "n": 3,
    "t": "Empleados y gerentes",
    "e": "Empleado (nombre, sueldo, método sueldoTotal()). Gerente hereda y suma un bonus. Guarda varios en una lista y muestra el total de nóminas. Usa un enum Categoria { JUNIOR, SENIOR } en Empleado."
   }
  ]
 },
 {
  "id": "exc",
  "t": "Excepciones",
  "min": 20,
  "teo": 8,
  "pra": 12,
  "aula": "Excepciones",
  "obj": "Capturar errores de ejecución y reintentar una lectura.",
  "slides": [
   {
    "t": "Un error al ejecutar",
    "b": [
     "Compila bien y revienta en marcha: <b>excepción</b>.",
     "Típicas: <code>InputMismatchException</code>, <code>ArithmeticException</code> (int/0), <code>ArrayIndexOutOfBounds</code>, <code>NullPointerException</code>.",
     "<code>10.0 / 0</code> no falla: da <code>Infinity</code>."
    ],
    "c": "try {\n    System.out.println(10 / 0);\n} catch (ArithmeticException e) {\n    System.out.println(\"No se puede dividir entre 0\");\n} finally {\n    System.out.println(\"Siempre\");\n}"
   },
   {
    "t": "Reintentar la lectura",
    "b": [
     "<code>while</code> + <code>try</code> + <code>catch</code>.",
     "En el catch, descarta la palabra mala con <code>sc.next()</code>; si no, se queda en el búfer y el bucle no acaba.",
     "Lanzar la tuya: <code>throw new IllegalArgumentException(\"mensaje\")</code>."
    ]
   }
  ],
  "fichas": [
   {
    "n": 1,
    "t": "Dividir sin romper",
    "e": "Pide dos enteros y divide. Si el segundo es 0, captura la ArithmeticException y avisa."
   },
   {
    "n": 2,
    "t": "Pedir un entero hasta acertar",
    "e": "Pide un número entero. Si escriben letras, avisa y vuelve a pedirlo, sin romper el programa."
   },
   {
    "n": 3,
    "t": "Edad válida",
    "e": "Clase Persona con setEdad(int) que lanza IllegalArgumentException si la edad es negativa o mayor de 120. En main, captura el error y muestra su mensaje."
   }
  ]
 },
 {
  "id": "reto",
  "t": "Mini-reto final y cierre",
  "min": 20,
  "teo": 3,
  "pra": 17,
  "aula": "Todo el temario",
  "obj": "Juntar bucle, switch, ArrayList y método en un programa pequeño.",
  "slides": [
   {
    "t": "Mini-reto: lista de la compra",
    "b": [
     "Menú con <b>do…while</b> y <b>switch</b>.",
     "1 añadir · 2 listar · 3 borrar por posición · 0 salir.",
     "Datos en un <code>ArrayList&lt;String&gt;</code>.",
     "Cada opción en su <b>método</b>; protege el borrado con <b>try/catch</b>."
    ]
   },
   {
    "t": "Qué te llevas",
    "b": [
     "Variables, operadores y Scanner.",
     "Decisiones y bucles.",
     "Arrays, String y métodos.",
     "Clases, herencia y excepciones.",
     "Siguiente paso: practicar un poco cada día en la <b>Aula de programación</b>."
    ]
   }
  ],
  "fichas": [
   {
    "n": 3,
    "t": "Lista de la compra",
    "e": "Menú: 1 añadir producto, 2 mostrar la lista, 3 borrar un producto por su número, 0 salir. Usa un ArrayList<String> y un método por opción. Si el número de borrado no existe, avisa sin que el programa se rompa."
   }
  ]
 }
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
