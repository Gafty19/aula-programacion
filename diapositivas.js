/* Presentación de la clase intensiva. Teclas: → o espacio avanza (revela paso a paso), ← retrocede, F pantalla completa, G índice. */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Bitty, la mascota del aula ---------- */
const PAL = ['#d97757','#e0a537','#4fb286','#4a9fe0','#9b7be0','#e0689a','#33b5c9','#e4783a','#7bbf4f','#c566d9','#e05c5c','#3fb8a0'];
const BMAP = ['..p.p.p.p..','.ccccccccc.','pcccccccccp','.cwkcccwkc.','pcwkcccwkcp','.ccccccccc.','pcccmmmcccp','.ccccccccc.','..l.....l..','..ll....ll.'];
const BCOL = {c:'#d97757',p:'#9a9a92',w:'#fff',k:'#1f1e1d',m:'#7a3a24',l:'#3b3a36'};
const bitty = w => { let r = ''; BMAP.forEach((row, y) => [...row].forEach((ch, x) => { if (BCOL[ch]) r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${BCOL[ch]}"/>`; })); return `<svg width="${w}" viewBox="0 0 11 10" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`; };

/* ---------- resaltado de Java ---------- */
const KW = 'public|class|static|void|int|double|boolean|char|if|else|for|while|do|switch|case|break|default|return|new|private|protected|extends|super|this|try|catch|finally|throw|throws|import|enum|final|continue|true|false|null';
const RE = new RegExp('(\\/\\/.*)|("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')|\\b(\\d+(?:\\.\\d+)?)\\b|\\b(' + KW + ')\\b|\\b([A-Z]\\w*)\\b|(@\\w+)', 'g');
function hl(code){
  return code.split('\n').map(l => {
    let o = '', i = 0, m; RE.lastIndex = 0;
    while ((m = RE.exec(l))) {
      o += esc(l.slice(i, m.index)); i = RE.lastIndex;
      const c = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'n' : m[4] ? 'k' : m[5] ? 't' : 'a';
      o += `<span class="${c}">${esc(m[0])}</span>`;
    }
    return o + esc(l.slice(i));
  });
}
function pre(code, marcadas = []){
  const L = hl(code), big = L.length > 13 ? ' small' : '';
  return `<div class="win"><div class="wbar"><i></i><i></i><i></i><span>Main.java</span></div><pre class="code${big}">${L.map((l, i) => `<span class="ln${marcadas.includes(i + 1) ? ' hl' : ''}">${l || ' '}</span>`).join('')}</pre></div>`;
}

/* ---------- constructores de diapositivas ---------- */
const nota = t => `<div class="note f"><span class="bt">${bitty(46)}</span><p>${t}</p></div>`;
const S = []; let K = '';
const sec = (n, t, obj, min) => { K = `${n} · ${t}`; S.push({cls: 'sec', k: K, html: `<div class="num">${n}</div><h1>${t}</h1><p>${obj}</p><span class="chip">${min} min</span><div class="mas">${bitty(210)}</div>`}); };
const B = (t, items) => S.push({k: K, html: `<h2>${t}</h2><ul class="big">${items.map(i => `<li class="f">${i}</li>`).join('')}</ul>`});
const C = (t, code, o = {}) => S.push({k: K, html: `<h2>${t}</h2><div class="cols${o.out == null ? ' one' : ''}"><div>${pre(code, o.hl)}${o.note ? nota(o.note) : ''}</div>${o.out != null ? `<div class="win term f"><div class="wbar"><i></i><i></i><i></i><span>Terminal</span></div><pre class="out"><span class="pr">$ java Main</span>\n${esc(o.out)}</pre></div>` : ''}</div>`});
const Q = (t, code, resp, why) => S.push({k: K, html: `<h2>${t}</h2><div class="quiz"><span class="tagq">Piénsalo 20 segundos</span>${pre(code)}<div class="resp f"><b>${resp}</b><p>${why}</p></div></div>`});
const D = (t, inner, cap) => S.push({k: K, html: `<h2>${t}</h2>${inner}${cap ? nota(cap) : ''}`});

/* ---------- piezas de diagrama ---------- */
const vars = a => `<div class="vars">${a.map(v => `<div class="var f"><small>${v[0]}</small><b>${v[1]}</b><span>${esc(v[2])}</span></div>`).join('')}</div>`;
const cells = (vals, o = {}) => `<div class="cellrow">${o.etq ? `<div class="etq">${o.etq}</div>` : ''}<div class="cells">${vals.map((v, i) => `<div class="cell${v === 'null' ? ' nul' : ''}"><span>${esc(v)}</span><i>${(o.ini || 0) + i}</i></div>`).join('')}</div></div>`;
const flow = (steps, o = {}) => `<div class="flow">${steps.map((s, i) => `${i ? '<span class="arr">→</span>' : ''}<div class="node f ${s[1] || ''}">${s[0]}</div>`).join('')}</div>`;
const cards = a => `<div class="cardrow">${a.map(c => `<div class="card f"><h3>${c[0]}</h3><p>${c[1]}</p><pre class="mini">${esc(c[2] || '')}</pre></div>`).join('')}</div>`;
const tabla = (cab, filas) => `<table class="tr"><thead><tr>${cab.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${filas.map(f => `<tr class="f">${f.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const buf = (txt, etq, cls = '') => `<div class="bufrow f"><div class="etq">${etq}</div><div class="buf ${cls}">${txt}</div></div>`;
const enter = '<span class="ent">⏎</span>';

/* ---------- el guion de la presentación ---------- */
const A = agenda(INICIO_DEF);
S.push({cls: 'portada', k: '', html: `<div class="mas">${bitty(230)}</div><div class="bits">{ }</div><h1>Java desde cero</h1><p>Clase intensiva · 12 bloques · menos de 6 horas</p><span class="chip">Pulsa → para empezar</span>`});
D('Cómo trabajamos hoy', cards([['1. Lo veo', 'Teoría corta, siempre con un ejemplo en pantalla.'], ['2. Lo escribo', 'Reproduces el código en tu editor y lo ejecutas.'], ['3. Lo practico', 'Fichas por niveles: Padawan, Jedi y Maestro Jedi. En parejas.']]), 'Equivocarse es parte del plan: cada error rojo es una pista, no un castigo.');
S.push({k: 'Agenda', html: `<h2>El día de hoy</h2><div class="agenda">${A.filas.map(f => f.tipo === 'desc' ? `<div class="ag desc f"><b>${f.de}</b><span>Descanso</span></div>` : `<div class="ag f"><b>${f.de}</b><span>${f.b.t}</span><em>${f.b.min} min</em></div>`).join('')}</div>`});

/* 0 · Primer programa */
sec(0, 'Primer programa', 'Escribir, compilar y ejecutar un «Hola mundo».', 25);
B('Programar es dar instrucciones exactas', ['Un programa es una <b>receta</b>: pasos en orden, sin ambigüedad.', 'El ordenador hace <b>exactamente</b> lo que escribes, no lo que querías decir.', 'Hoy usamos <b>Java</b>.']);
D('Del texto a la pantalla', flow([['Hola.java<small>lo escribes tú</small>'], ['javac<small>compila</small>', 'acc'], ['Hola.class<small>bytecode</small>'], ['java<small>la JVM lo ejecuta</small>', 'acc'], ['Hola, mundo<small>salida</small>', 'ok']]), '<b>JDK</b> = herramientas para programar (trae javac). <b>JVM</b> = la máquina que ejecuta el bytecode, igual en Windows y Linux.');
C('El programa más pequeño', `public class Hola {
    public static void main(String[] args) {
        System.out.println("Hola, mundo");
    }
}`, {hl: [2], out: 'Hola, mundo', note: 'La JVM empieza siempre en <code>main</code>. Cada instrucción acaba en <code>;</code>.'});
C('print contra println', `System.out.println("Hola, mundo");
System.out.print("Sin salto ");
System.out.println(2 + 3);`, {hl: [2], out: 'Hola, mundo\nSin salto 5', note: '<code>println</code> salta de línea al terminar. <code>print</code> no.'});
Q('¿Compila?', `// archivo: Caja.java
public class Tienda {
    public static void main(String[] args) {
        System.out.println("Hola");
    }
}`, 'No compila', 'Una clase pública debe estar en un archivo con su mismo nombre: <code>Tienda.java</code>.');

/* 1 · Tipos */
sec(1, 'Variables, tipos y operadores', 'Guardar datos, operar y no caer en la división entera.', 30);
D('Una variable es una caja con etiqueta y tipo', vars([['int', 'edad', '18'], ['double', 'altura', '1.75'], ['char', 'inicial', "'A'"], ['boolean', 'estudia', 'true'], ['String', 'nombre', '"Ana"']]), 'El tipo decide qué cabe dentro. <code>char</code> lleva comillas simples; <code>String</code>, dobles.');
C('Operadores', `int a = 7, b = 2;
System.out.println(a / b);
System.out.println(a / (double) b);
System.out.println(a % b);
System.out.println((int) 9.99);`, {out: '3\n3.5\n1\n9', note: '<code>%</code> es el resto. El casting a <code>int</code> corta los decimales, no redondea.'});
D('La trampa de la división entera', `<div class="big2"><div class="f"><span class="eq">7 / 2</span><span class="res">3</span><small>dos int → entero</small></div><div class="f"><span class="eq">7 / 2.0</span><span class="res">3.5</span><small>uno decimal → decimal</small></div></div>`, 'Si los dos son <code>int</code>, el resultado es <code>int</code> y se pierde la parte decimal.');
Q('¿Qué imprime?', 'System.out.println(7 / 2);', '3', 'Dos enteros: división entera, el 0,5 se pierde.');
Q('¿Y esto?', 'System.out.println("Total: " + 2 + 3);', 'Total: 23', 'Se lee de izquierda a derecha: <code>"Total: " + 2</code> ya es un texto y se le pega el 3. Con <code>(2 + 3)</code> saldría 5.');
Q('¿Y esto?', 'System.out.println(5 ^ 2);', '7', '<code>^</code> no es potencia, es XOR. Para elevar usa <code>Math.pow(5, 2)</code>.');

/* 2 · Scanner */
sec(2, 'Entrada por teclado', 'Leer números y textos del usuario sin que se «coma» líneas.', 20);
C('Leer con Scanner', `import java.util.Scanner;

public class Edad {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("Edad:");
        int edad = sc.nextInt();
        System.out.println("Tienes " + edad);
    }
}`, {hl: [5, 7], out: 'Edad:\n18\nTienes 18', note: '<code>nextInt</code>, <code>nextDouble</code> y <code>next</code> leen una palabra; <code>nextLine</code> lee la línea entera.'});
D('La trampa del Enter, paso a paso', buf('1 8' + enter, 'Escribes 18 y pulsas Enter') + buf(enter, '<code>nextInt()</code> se lleva el 18 y deja el Enter', 'warn') + buf('', '<code>nextLine()</code> lee hasta el Enter: ya está ahí → devuelve <code>""</code>', 'empty'), 'Por eso el nombre sale vacío. No esperó a que escribieras nada.');
C('El arreglo', `int edad = sc.nextInt();
sc.nextLine();                 // se come el Enter
String nombre = sc.nextLine();`, {hl: [2], note: 'Un <code>sc.nextLine();</code> de limpieza justo después del número.'});
B('Dos avisos más', ['Con Windows en español, <code>nextDouble()</code> espera <b>coma</b>: <code>7,5</code>.', 'Un solo Scanner por programa.', '<code>sc.close()</code> cierra también el teclado: hazlo una vez, al final.']);

/* 3 · Condicionales */
sec(3, 'Condicionales: if y switch', 'Tomar decisiones.', 30);
D('if / else if / else: gana la primera que se cumple', `<div class="ladder"><div class="f"><b>nota &lt; 5 ?</b><span>→ Suspenso</span></div><div class="f"><b>nota &lt; 7 ?</b><span>→ Aprobado</span></div><div class="f"><b>nota &lt; 9 ?</b><span>→ Notable</span></div><div class="f"><b>si no</b><span>→ Sobresaliente</span></div></div>`, 'Se recorren de arriba abajo. Al cumplirse una, las demás ni se miran.');
C('La escalera de notas', `double nota = 6;
if (nota < 5) System.out.println("Suspenso");
else if (nota < 7) System.out.println("Aprobado");
else if (nota < 9) System.out.println("Notable");
else System.out.println("Sobresaliente");`, {out: 'Aprobado', note: 'Cambia el orden de las condiciones y un 3 pasará a ser «Aprobado». El orden importa.'});
D('Y, o, no', tabla(['Operador', 'Se lee', 'Ejemplo', 'Da true cuando'], [['<code>&amp;&amp;</code>', 'y', '<code>nota &gt;= 0 &amp;&amp; nota &lt;= 10</code>', 'las dos se cumplen'], ['<code>||</code>', 'o', '<code>nota &lt; 0 || nota &gt; 10</code>', 'al menos una se cumple'], ['<code>!</code>', 'no', '<code>!(a == b)</code>', 'lo de dentro es false']]), '<code>nota &lt; 0 &amp;&amp; nota &gt; 10</code> nunca se cumple: nadie es a la vez menor que 0 y mayor que 10.');
Q('¿Qué imprime?', `int op = 2;
switch (op) {
    case 1: System.out.print("A");
    case 2: System.out.print("B");
    case 3: System.out.print("C"); break;
    default: System.out.print("D");
}`, 'BC', 'Salta al <code>case 2</code> e imprime B. Sin <code>break</code> «cae» al case 3 e imprime C. Ahí sí encuentra el break.');

/* 4 · Bucles */
sec(4, 'Bucles', 'Repetir tareas: for, while y do-while.', 35);
D('¿Qué bucle uso?', cards([['for', 'Sé cuántas vueltas.', 'for (int i = 0; i < 5; i++) { }'], ['while', 'Depende de una condición. Puede no entrar nunca.', 'while (nota != -1) { }'], ['do … while', 'Al menos una vez: menús y validar datos.', 'do { } while (nota < 0);']]));
C('Un acumulador', `int suma = 0;
for (int i = 1; i <= 4; i++) {
    suma += i;
}
System.out.println(suma);`, {hl: [3], out: '10', note: 'Contador: <code>cont++</code>. Acumulador: <code>suma += x</code>.'});
D('Traza: qué vale cada variable en cada vuelta', tabla(['Vuelta', 'i', 'suma antes', 'suma después'], [['inicio', '1', '0', '–'], ['1.ª', '1', '0', '1'], ['2.ª', '2', '1', '3'], ['3.ª', '3', '3', '6'], ['4.ª', '4', '6', '10'], ['fin', '5', '10', 'sale: 5 &lt;= 4 es false']]), 'Trazar a mano es la mejor forma de entender un bucle.');
C('Validar con do…while', `int nota;
do {
    System.out.println("Nota (0-10):");
    nota = sc.nextInt();
} while (nota < 0 || nota > 10);
System.out.println("Nota válida: " + nota);`, {hl: [5], out: 'Nota (0-10):\n  15  ← mal\nNota (0-10):\n  -2  ← mal\nNota (0-10):\n  7\nNota válida: 7', note: 'La condición del <code>while</code> es la del dato <b>malo</b>.'});
C('Bucles anidados', `for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 4; j++) {
        System.out.print("*");
    }
    System.out.println();
}`, {out: '****\n****\n****', note: 'El de dentro da todas sus vueltas por cada vuelta del de fuera: 3 × 4 = 12.'});
Q('¿Cuántas veces se ejecuta?', 'for (int i = 0; i < 10; i++) { ... }', '10 veces', '<code>i</code> va de 0 a 9. Con <code>&lt;</code> el 10 no entra.');

/* 5 · Arrays */
sec(5, 'Arrays', 'Muchos datos del mismo tipo en una fila.', 35);
D('Un array es una fila de casillas numeradas desde 0', cells(['10', '20', '30', '40', '50'], {etq: 'int[] v'}), '<code>v.length</code> vale 5. Las posiciones válidas son de <b>0 a length − 1</b>. <code>v[5]</code> lanza <code>ArrayIndexOutOfBoundsException</code>.');
C('Crear y recorrer', `int[] notas = new int[5];
for (int i = 0; i < notas.length; i++) {
    notas[i] = (i + 1) * 2;
}
System.out.println(Arrays.toString(notas));`, {out: '[2, 4, 6, 8, 10]', note: '<code>println(notas)</code> no sirve: enseña algo como <code>[I@1b6d3586</code>. Usa <code>Arrays.toString</code>.'});
C('Máximo: empieza por el primero', `double max = v[0];
for (double x : v) {
    if (x > max) max = x;
}`, {hl: [1], note: 'No partas de un número inventado: <code>max = 0</code> falla si todos son negativos.'});
D('int[] b = a;  no copia nada', `<div class="refs"><div class="f"><div class="nm">a</div><span class="arr">⟶</span></div><div class="f"><div class="nm">b</div><span class="arr">⟶</span></div><div class="f target">${cells(['5', '2', '9'])}</div></div>`, 'Dos nombres para <b>el mismo</b> array. Cambiar <code>b[0]</code> cambia también <code>a[0]</code>. Copia de verdad: <code>Arrays.copyOf(a, a.length)</code>.');
Q('Si haces b[0] = 5, ¿cuánto vale a[0]?', `int[] a = {1, 2, 3};
int[] b = a;
b[0] = 5;`, '5', 'Son el mismo array.');
C('Buscar: devolver la posición o −1', `static int buscar(int[] v, int x) {
    for (int i = 0; i < v.length; i++) {
        if (v[i] == x) return i;
    }
    return -1;
}`, {hl: [3, 5], note: 'El −1 significa «no está»: nunca es una posición válida.'});
D('Matriz: un array de arrays', `<div class="matriz f">${[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]].map((r, i) => `<div class="mrow"><i>${i}</i>${r.map(x => `<span>${x}</span>`).join('')}</div>`).join('')}</div>`, '<code>int[3][4]</code>: <code>m.length</code> = 3 filas, <code>m[0].length</code> = 4 columnas. Se accede con <code>m[fila][columna]</code>.');

/* 6 · String */
sec(6, 'String y char', 'Texto, letra a letra.', 20);
D('Un String es una fila de caracteres', cells(['b', 'a', 'n', 'a', 'n', 'a'], {etq: '"banana"'}), '<code>length()</code> vale 6. <code>charAt(0)</code> es <code>\'b\'</code>. El último está en <code>length() - 1</code>.');
C('equals contra ==', `String a = "hola";
String b = new String("hola");
System.out.println(a == b);
System.out.println(a.equals(b));`, {out: 'false\ntrue', note: 'Los textos se comparan con <code>equals</code>. <code>==</code> mira si son el mismo objeto.'});
Q('¿Qué imprime?', `String s = "Java";
s.toUpperCase();
System.out.println(s);`, 'Java', 'Los String no cambian: <code>toUpperCase()</code> devuelve uno nuevo. Hay que guardarlo: <code>s = s.toUpperCase();</code>.');
C('Recorrer y contar', `String s = "banana";
int n = 0;
for (int i = 0; i < s.length(); i++) {
    if (s.charAt(i) == 'a') n++;
}
System.out.println(n);`, {hl: [4], out: '3', note: 'Con <code>char</code> sí vale <code>==</code>, porque es un valor simple.'});

/* 7 · Métodos */
sec(7, 'Métodos', 'Trocear un programa en piezas con nombre.', 30);
D('Anatomía de un método', `<div class="anat f"><code>static <u class="a1">int</u> <u class="a2">sumar</u>(<u class="a3">int a, int b</u>) { return a + b; }</code><div class="leg"><span class="a1">qué devuelve</span><span class="a2">cómo se llama</span><span class="a3">qué recibe</span></div></div>`, '<code>void</code> = no devuelve nada. <code>return</code> entrega el resultado y termina el método. <b>Devolver no es lo mismo que imprimir.</b>');
C('Copia contra referencia', `static void sumar(int x)  { x = x + 10; }
static int masDiez(int x)  { return x + 10; }
static void poner(int[] v) { v[0] = 10; }

// en main:
int n = 5;
sumar(n);                 System.out.println(n);
n = masDiez(n);           System.out.println(n);
int[] a = {5};
poner(a);                 System.out.println(a[0]);`, {out: '5\n15\n10', note: 'Un <code>int</code> viaja como copia. Un array viaja como referencia: el cambio se ve fuera.'});
Q('Un método suma 10 a su parámetro int. ¿Cambia la variable de main?', `static void sumar(int x) { x = x + 10; }`, 'No', 'Recibe una copia. Hay que <code>return</code> el valor y guardarlo en main.');
B('Regla práctica', ['Un método, una tarea.', 'Si el nombre necesita una «y» (<code>leerYCalcular</code>), divídelo.', '<code>main</code> solo coordina: llama a los métodos.']);

/* 8 · Objetos */
sec(8, 'Clases y objetos', 'Crear tus propios tipos de datos.', 40);
D('Clase = molde, objeto = ejemplar', `<div class="moldes"><div class="clase f"><h3>class Persona</h3><p>nombre<br>edad</p><small>el molde</small></div><span class="arr f">new ⟶</span><div class="obj f"><b>Ana</b><span>20</span></div><div class="obj f"><b>Luis</b><span>25</span></div></div>`, 'Un objeto es un ejemplar creado con <code>new</code>. Cada uno guarda sus propios datos.');
C('Una clase completa', `class Persona {
    private String nombre;
    private int edad;

    Persona(String nombre, int edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
    String getNombre() { return nombre; }
    public String toString() { return nombre + " (" + edad + ")"; }
}`, {hl: [2, 3, 5, 6, 7], note: '<code>private</code> + <code>get/set</code> = encapsulación. <code>this.edad = edad</code> distingue el atributo del parámetro.'});
C('Usarla', `Persona a = new Persona("Ana", 20);
Persona b = new Persona("Luis", 25);
System.out.println(a);
System.out.println(b);`, {out: 'Ana (20)\nLuis (25)', note: 'Si escribes un constructor con parámetros, <code>new Persona()</code> deja de existir.'});
D('new Alumno[3] crea tres huecos vacíos, no tres alumnos', `<div class="f">${cells(['null', 'null', 'null'], {etq: 'Alumno[] v'})}</div><div class="f" style="margin-top:18px">${cells(['Ana', 'null', 'null'], {etq: 'tras v[0] = new Alumno(...)'})}</div>`, 'Llamar a un método en un hueco vacío lanza <code>NullPointerException</code>. Cada hueco necesita su <code>new</code>.');
Q('¿Qué pasa?', `Alumno[] v = new Alumno[3];
System.out.println(v[0].getNota());`, 'NullPointerException', '<code>v[0]</code> es <code>null</code>: no hay ningún alumno al que pedirle la nota.');

/* 9 · Herencia */
sec(9, 'Herencia, enum y ArrayList', 'Reutilizar código y guardar objetos distintos juntos.', 25);
D('Herencia: «un Perro es un Animal»', `<div class="arbol"><div class="padre f">Animal<small>nombre · sonido()</small></div><div class="hijos"><div class="hijo f">Perro<small>sonido() → «Guau»</small></div><div class="hijo f">Gato<small>sonido() → «Miau»</small></div></div></div>`, 'Los hijos heredan todo del padre y añaden o cambian lo suyo. Si la frase «es un» no suena bien, no es herencia.');
C('extends, super y @Override', `class Animal {
    protected String nombre;
    Animal(String nombre) { this.nombre = nombre; }
    String sonido() { return "..."; }
}
class Perro extends Animal {
    Perro(String n) { super(n); }
    @Override
    String sonido() { return "Guau"; }
}`, {hl: [6, 7, 8, 9], note: '<code>super(...)</code> llama al constructor del padre, en la primera línea.'});
C('Polimorfismo con una lista', `ArrayList<Animal> zoo = new ArrayList<>();
zoo.add(new Perro("Rex"));
zoo.add(new Animal("Bicho"));
for (Animal a : zoo) {
    System.out.println(a.sonido());
}`, {out: 'Guau\n...', note: 'La variable es de tipo <code>Animal</code>, pero se ejecuta el método de la clase <b>real</b> de cada objeto.'});
B('enum y ArrayList', ['<code>enum Color { ROJO, AZUL }</code>: valores cerrados, se comparan con <code>==</code>.', '<code>ArrayList&lt;T&gt;</code> es un array que crece: <code>add</code>, <code>get(i)</code>, <code>remove(i)</code>.', 'Tamaño: array → <code>length</code> · String → <code>length()</code> · ArrayList → <code>size()</code>.']);

/* 10 · Excepciones */
sec(10, 'Excepciones', 'Que un error no tire el programa entero.', 20);
D('try / catch / finally', flow([['try<small>intenta esto</small>'], ['¿hay error?<small></small>', 'acc'], ['catch<small>lo recoge</small>', 'bad'], ['finally<small>siempre</small>', 'ok'], ['sigue el programa<small></small>']]), 'Si no hay error, se salta el <code>catch</code>. <code>finally</code> se ejecuta en ambos casos.');
C('Capturar una división entre cero', `try {
    System.out.println(10 / 0);
} catch (ArithmeticException e) {
    System.out.println("No se puede dividir entre 0");
} finally {
    System.out.println("Siempre");
}`, {out: 'No se puede dividir entre 0\nSiempre'});
Q('¿Y con decimales?', 'System.out.println(10.0 / 0);', 'Infinity', 'Con <code>double</code> no hay excepción: da <code>Infinity</code>.');
C('Reintentar la lectura', `while (!ok) {
    try {
        numero = sc.nextInt();
        ok = true;
    } catch (InputMismatchException e) {
        System.out.println("Eso no es un entero");
        sc.next();      // descarta la palabra mala
    }
}`, {hl: [7], note: 'Sin <code>sc.next()</code> la palabra mala sigue en el búfer y el bucle no acaba nunca.'});

/* 11 · Reto */
sec(11, 'Mini-reto final', 'Juntar todo en un programa pequeño.', 20);
D('Lista de la compra', `<div class="menu f"><b>1</b> Añadir producto<br><b>2</b> Mostrar la lista<br><b>3</b> Borrar por número<br><b>0</b> Salir</div>` + cards([['do…while + switch', 'Para el menú.'], ['ArrayList&lt;String&gt;', 'Para guardar los productos.'], ['Un método por opción', 'Con try/catch al borrar.']]), '15 minutos, en parejas. Después comentamos una solución.');
S.push({cls: 'portada', k: 'Fin', html: `<div class="bits">✓</div><h1>Lo has conseguido</h1><p>Hace 6 horas no sabías qué es un <code>main</code>.</p><span class="chip">Sigue practicando en el aula con tu usuario</span>`});

/* diapositiva de ejercicios al final de cada bloque */
const FIN = {}; BLOQUES.forEach((b, i) => FIN[i] = b);
let nBloque = -1; const OUT = [];
S.forEach((s, idx) => {
  const esSec = s.cls === 'sec', sig = S[idx + 1], cierra = sig && (sig.cls === 'sec' || sig.cls === 'portada') && !esSec && nBloque >= 0;
  if (esSec) nBloque = parseInt(s.k);
  OUT.push(s);
  if (cierra && FIN[nBloque] && nBloque < 11) OUT.push({k: s.k, cls: 'ej', html: `<h2>Ahora tú: ficha ${nBloque}</h2><div class="fichas">${FIN[nBloque].fichas.map(x => `<div class="fch f"><span class="tag n${x.n}">${NIV[x.n]}</span><b>${esc(x.t)}</b></div>`).join('')}</div><p class="note">En <code>intensivo.html</code> tienes los enunciados. Trabaja en parejas.</p>`});
});
/* el último bloque (reto) no repite ficha; el cierre ya está */

/* color de acento por bloque */
OUT.forEach(x => { const n = parseInt(x.k); x.ac = isNaN(n) ? PAL[0] : PAL[n % PAL.length]; });
