const lecciones = [
  {
    tipo: "pseudocodigo",
    titulo: "1. ¿Qué es un algoritmo?",
    teoria: "Un algoritmo es una lista de pasos ordenados para lograr algo, como una receta de cocina. En pseudocódigo escribimos esos pasos en español claro antes de pasar a un lenguaje real.",
    instruccion: "¿Cuál es el orden lógico correcto para preparar un té?",
    opciones: [
      {
        texto: "1. Poner la bolsita en la taza\n2. Hervir agua\n3. Servir el agua caliente\n4. Esperar 3 minutos",
        correcta: true,
        feedback: "¡Exacto! Seguiste un orden lógico paso a paso. Así piensa una programadora."
      },
      {
        texto: "1. Servir el agua caliente\n2. Hervir agua\n3. Tomar el té\n4. Poner la bolsita",
        correcta: false,
        feedback: "Fíjate en el orden: intentaste servir el agua antes de hervirla. La computadora ejecuta de arriba hacia abajo."
      },
      {
        texto: "1. Esperar 3 minutos\n2. Poner la bolsita\n3. Hervir agua",
        correcta: false,
        feedback: "Esperar 3 minutos al principio no hace nada porque aún no has puesto el agua ni la bolsita."
      }
    ]
  },
  {
    tipo: "pseudocodigo",
    titulo: "2. Cajas de memoria (Variables)",
    teoria: "Una variable es como una caja con etiqueta donde guardamos un dato.\nEn pseudocódigo usamos una flecha:\npuntos <- 10",
    instruccion: "Si primero escribimos:\npuntos <- 10\npuntos <- 25\n¿Cuánto vale 'puntos' al final?",
    opciones: [
      {
        texto: "10",
        correcta: false,
        feedback: "Al principio valía 10, pero la segunda línea guardó 25 encima, reemplazando el valor anterior."
      },
      {
        texto: "25",
        correcta: true,
        feedback: "¡Correcto! Las variables guardan siempre el último valor que les asignamos."
      },
      {
        texto: "35",
        correcta: false,
        feedback: "No se suman automáticamente a menos que lo indiquemos. El 25 simplemente reemplazó al 10."
      }
    ]
  },
  {
    tipo: "pseudocodigo",
    titulo: "3. Decisiones (SI / SINO)",
    teoria: "Usamos 'SI' para tomar decisiones:\nSI llueve ENTONCES\n    Llevar paraguas\nSINO\n    Llevar gafas de sol\nFIN SI",
    instruccion: "Imagina que 'clima' vale 'soleado'. ¿Qué ejecutará la computadora?",
    opciones: [
      {
        texto: "Llevar paraguas",
        correcta: false,
        feedback: "'Llevar paraguas' solo ocurre SI llueve. Como está soleado, salta al bloque SINO."
      },
      {
        texto: "Llevar gafas de sol",
        correcta: true,
        feedback: "¡Muy bien! Como no se cumple la condición, ejecuta automáticamente lo que está dentro de SINO."
      },
      {
        texto: "Ejecuta ambas cosas a la vez",
        correcta: false,
        feedback: "En un SI / SINO la computadora solo elige un camino, nunca los dos."
      }
    ]
  },
  {
    tipo: "pseudocodigo",
    titulo: "4. Repeticiones (MIENTRAS)",
    teoria: "Un bucle repite instrucciones mientras una condición sea verdadera:\nMIENTRAS bateria < 100 HACER\n    Seguir cargando celular\nFIN MIENTRAS",
    instruccion: "Si la batería ya está en 100%, ¿cuántas veces se ejecutará 'Seguir cargando celular'?",
    opciones: [
      {
        texto: "0 veces (ninguna)",
        correcta: true,
        feedback: "¡Exacto! Como 100 no es menor que 100, la condición es falsa desde el inicio y no entra al bucle."
      },
      {
        texto: "1 vez",
        correcta: false,
        feedback: "El bucle MIENTRAS pregunta primero antes de actuar. Como ya está en 100, no entra ni una vez."
      },
      {
        texto: "Infinitas veces",
        correcta: false,
        feedback: "Solo sería infinito si la condición nunca dejara de cumplirse."
      }
    ]
  },
  {
    tipo: "python",
    titulo: "5. Tu primer mensaje: print()",
    teoria: "En pseudocódigo decimos: ESCRIBIR \"Hola\". En Python usamos print(\"Hola\"). Todo texto debe ir entre comillas.",
    instruccion: "Haz que Python muestre exactamente: Hola mundo",
    codigoInicial: "print()",
    explicacion: "Escribe el texto dentro de los paréntesis y rodeado de comillas: print(\"Hola mundo\")",
    evaluar: (codigo) => {
      const limpio = codigo.trim();
      if (/^Print|^PRINT/.test(limpio)) {
        return { ok: false, error: "En Python las órdenes van en minúsculas: usa print en lugar de Print." };
      }
      if (!limpio.includes("(") || !limpio.includes(")")) {
        return { ok: false, error: "Faltan los paréntesis ( ) en print()." };
      }
      if (!limpio.includes('"') && !limpio.includes("'")) {
        return { ok: false, error: "Te faltaron las comillas alrededor de Hola mundo." };
      }
      if (/^print\(\s*["']Hola mundo["']\s*\)$/.test(limpio)) {
        return { ok: true };
      }
      return { ok: false, error: "Revisa que dentro de las comillas diga exactamente: Hola mundo" };
    }
  },
    {
    tipo: "python",
    titulo: "6. Números vs. Texto en print()",
    teoria: "En Python, si pones comillas, lo toma como texto literal. Si NO pones comillas, hace el cálculo:\nprint(\"5 + 5\") -> muestra 5 + 5\nprint(5 + 5) -> muestra 10",
    instruccion: "Haz que Python calcule y muestre el resultado de 10 + 15 (sin comillas)",
    codigoInicial: "print()",
    explicacion: "Escribe la suma directamente dentro de los paréntesis sin usar comillas: print(10 + 15)",
    evaluar: (codigo) => {
      const limpio = codigo.trim();
      if (/^print\(\s*["']10\s*\+\s*15["']\s*\)$/.test(limpio)) {
        return { ok: false, error: "Pusiste comillas, así que Python mostrará el texto '10 + 15' en vez de sumarlo. Quita las comillas." };
      }
      if (/^print\(\s*25\s*\)$/.test(limpio)) {
        return { ok: false, error: "¡No lo sumes tú! Deja que Python haga la cuenta: escribe print(10 + 15)" };
      }
      if (/^print\(\s*10\s*\+\s*15\s*\)$/.test(limpio)) {
        return { ok: true };
      }
      return { ok: false, error: "Escribe exactamente: print(10 + 15)" };
    }
  },
  {
    tipo: "python",
    titulo: "7. Variables numéricas en Python",
    teoria: "¿Recuerdas las cajas de memoria de la lección 2?\nEn pseudocódigo: vidas <- 3\nEn Python cambiamos la flecha por el signo igual (=):\nvidas = 3",
    instruccion: "Completa el código para guardar el número 3 en 'vidas' y mostrarlo en pantalla",
    codigoInicial: "vidas = \nprint(vidas)",
    explicacion: "Solo escribe el número 3 después del igual en la primera línea: vidas = 3",
    evaluar: (codigo) => {
      const lineas = codigo.trim().split("\n").map(l => l.trim()).filter(l => l !== "");
      if (lineas.length < 2) {
        return { ok: false, error: "Mantén las 2 líneas: arriba la variable 'vidas' y abajo 'print(vidas)'." };
      }
      if (/^vidas\s*=\s*["']3["']$/.test(lineas[0])) {
        return { ok: false, error: "Pusiste el 3 entre comillas. Los números van sin comillas: vidas = 3." };
      }
      if (!/^vidas\s*=\s*3$/.test(lineas[0])) {
        return { ok: false, error: "En la primera línea escribe: vidas = 3" };
      }
      if (!/^print\(\s*vidas\s*\)$/.test(lineas[1])) {
        return { ok: false, error: "En la segunda línea deja: print(vidas)" };
      }
      return { ok: true };
    }
  },
  {
    tipo: "python",
    titulo: "8. Variables de texto",
    teoria: "También podemos guardar palabras dentro de una variable, pero como es texto, sí lleva comillas:\nciudad = \"Lima\"\nprint(ciudad)",
    instruccion: "Crea una variable llamada 'pais' con el texto \"Perú\" y muéstrala con print(pais)",
    codigoInicial: "pais = \nprint()",
    explicacion: "Primera línea: pais = \"Perú\"\nSegunda línea: print(pais)",
    evaluar: (codigo) => {
      const lineas = codigo.trim().split("\n").map(l => l.trim()).filter(l => l !== "");
      if (lineas.length < 2) {
        return { ok: false, error: "Necesitas 2 líneas: primero crea pais = \"Perú\" y abajo print(pais)." };
      }
      if (/^pais\s*=\s*Per[uú]$/.test(lineas[0])) {
        return { ok: false, error: "Te faltaron las comillas alrededor de \"Perú\" porque es texto." };
      }
      if (!/^pais\s*=\s*["']Per[uú]["']$/.test(lineas[0])) {
        return { ok: false, error: "En la primera línea escribe: pais = \"Perú\"" };
      }
      if (/^print\(\s*["']pais["']\s*\)$/.test(lineas[1])) {
        return { ok: false, error: "Si pones 'pais' entre comillas imprimirá la palabra pais en vez de Perú. Quita las comillas." };
      }
      if (!/^print\(\s*pais\s*\)$/.test(lineas[1])) {
        return { ok: false, error: "En la segunda línea escribe: print(pais)" };
      }
      return { ok: true };
    }
  },
  {
    tipo: "python",
    titulo: "9. Sumando variables",
    teoria: "Podemos hacer operaciones usando el nombre de las variables en lugar de escribir los números otra vez:\nprecio = 20\nenvio = 5\ntotal = precio + envio",
    instruccion: "Completa la variable 'total' sumando precio + envio",
    codigoInicial: "precio = 20\nenvio = 5\ntotal = \nprint(total)",
    explicacion: "En la tercera línea escribe: total = precio + envio",
    evaluar: (codigo) => {
      const lineas = codigo.trim().split("\n").map(l => l.trim()).filter(l => l !== "");
      if (lineas.length < 4) {
        return { ok: false, error: "Mantén las 4 líneas del ejercicio." };
      }
      if (/^total\s*=\s*25$/.test(lineas[2])) {
        return { ok: false, error: "Usa los nombres de las variables en lugar de poner 25: total = precio + envio" };
      }
      if (/^total\s*=\s*precio\s*\+\s*envio$/.test(lineas[2])) {
        return { ok: true };
      }
      return { ok: false, error: "En la tercera línea escribe exactamente: total = precio + envio" };
    }
  },
  {
    tipo: "python",
    titulo: "10. Mezclar texto y variables (f-strings)",
    teoria: "Para meter el valor de una variable dentro de una frase, ponemos una 'f' antes de las comillas y el nombre entre llaves { }:\nnombre = \"Ana\"\nprint(f\"Hola {nombre}\") -> muestra Hola Ana",
    instruccion: "Usa un f-string dentro de print() para mostrar: Tengo 20 años",
    codigoInicial: "edad = 20\nprint()",
    explicacion: "Escribe dentro de print: f\"Tengo {edad} años\" (no olvides la f antes de las comillas).",
    evaluar: (codigo) => {
      const lineas = codigo.trim().split("\n").map(l => l.trim()).filter(l => l !== "");
      if (lineas.length < 2) {
        return { ok: false, error: "Mantén ambas líneas de código." };
      }
      if (/^print\(\s*["']Tengo \{edad\} años["']\s*\)$/.test(lineas[1])) {
        return { ok: false, error: "¡Casi! Te faltó poner la letra f justo antes de las comillas: print(f\"Tengo {edad} años\")" };
      }
      if (/^print\(\s*f["']Tengo \{edad\} años["']\s*\)$/.test(lineas[1])) {
        return { ok: true };
      }
      return { ok: false, error: "Usa exactamente: print(f\"Tengo {edad} años\")" };
    }
  },
  {
    tipo: "python",
    titulo: "11. Pedir datos: input()",
    teoria: "Cuando queremos que la persona escriba algo en pantalla:\nEn pseudocódigo: LEER nombre\nEn Python: nombre = input(\"¿Cómo te llamas? \")",
    instruccion: "Guarda en la variable 'color' lo que escriba el usuario usando input(\"Tu color: \")",
    codigoInicial: "color = ",
    explicacion: "Escribe: color = input(\"Tu color: \")",
    evaluar: (codigo) => {
      const limpio = codigo.trim();
      if (!limpio.startsWith("color")) {
        return { ok: false, error: "La variable debe llamarse 'color' al inicio." };
      }
      if (!limpio.includes("input(") || !limpio.endsWith(")")) {
        return { ok: false, error: "Debes usar la función input() con sus paréntesis." };
      }
      if (!limpio.includes('"') && !limpio.includes("'")) {
        return { ok: false, error: "Escribe una pregunta entre comillas dentro de input(\"...\")." };
      }
      return { ok: true };
    }
  },
    {
    tipo: "python",
    titulo: "12. Preguntando con > y <",
    teoria: "Antes de tomar decisiones en Python, aprendemos a comparar números:\n> significa 'mayor que'\n< significa 'menor que'\nPor ejemplo: 10 > 5 es Verdadero (True).",
    instruccion: "Completa la comparación para preguntar si 'puntos' es mayor que 50",
    codigoInicial: "puntos = 80\nprint(puntos  50)",
    explicacion: "Coloca el símbolo > entre puntos y 50 para que quede: print(puntos > 50)",
    evaluar: (codigo) => {
      const lineas = codigo.trim().split("\n").map(l => l.trim()).filter(l => l !== "");
      if (lineas.length < 2) {
        return { ok: false, error: "Mantén ambas líneas de código." };
      }
      if (/^print\(\s*puntos\s*<\s*50\s*\)$/.test(lineas[1])) {
        return { ok: false, error: "Ese símbolo (<) significa 'menor que'. Usa el otro: > (mayor que)." };
      }
      if (/^print\(\s*puntos\s*>\s*50\s*\)$/.test(lineas[1])) {
        return { ok: true };
      }
      return { ok: false, error: "En la segunda línea escribe: print(puntos > 50)" };
    }
  },
  {
    tipo: "python",
    titulo: "13. Igualdad: = vs ==",
    teoria: "En Python hay una diferencia clave:\n• Un igual (=) GUARDA un dato: clave = \"1234\"\n• Dos iguales (==) COMPARAN si son iguales: clave == \"1234\"",
    instruccion: "Usa doble igual (==) dentro de print() para comprobar si 'clave' es igual a \"1234\"",
    codigoInicial: "clave = \"1234\"\nprint(clave  \"1234\")",
    explicacion: "Coloca == entre clave y \"1234\": print(clave == \"1234\")",
    evaluar: (codigo) => {
      const lineas = codigo.trim().split("\n").map(l => l.trim()).filter(l => l !== "");
      if (lineas.length < 2) {
        return { ok: false, error: "Mantén las 2 líneas del ejercicio." };
      }
      if (/^print\(\s*clave\s*=\s*["']1234["']\s*\)$/.test(lineas[1])) {
        return { ok: false, error: "Pusiste un solo igual (=). Para comparar si dos cosas son iguales usa doble igual: ==" };
      }
      if (/^print\(\s*clave\s*==\s*["']1234["']\s*\)$/.test(lineas[1])) {
        return { ok: true };
      }
      return { ok: false, error: "En la segunda línea escribe: print(clave == \"1234\")" };
    }
  },
  {
    tipo: "python",
    titulo: "14. Decisiones en Python: if",
    teoria: "¿Recuerdas el SI de la lección 3? En Python se escribe 'if'.\nRegla de oro: la línea del if SIEMPRE termina con dos puntos (:)\nif bateria < 20:\n    print(\"Conecta el cargador\")",
    instruccion: "A esta condición le faltan los dos puntos (:) al final de la línea del if. ¡Agrégalos!",
    codigoInicial: "bateria = 15\nif bateria < 20\n    print(\"Conecta el cargador\")",
    explicacion: "Pon dos puntos (:) justo después del 20: if bateria < 20:",
    evaluar: (codigo) => {
      const lineas = codigo.split("\n").filter(l => l.trim() !== "");
      if (lineas.length < 3) {
        return { ok: false, error: "Mantén las 3 líneas del código." };
      }
      if (!lineas[1].trim().endsWith(":")) {
        return { ok: false, error: "Aún faltan los dos puntos (:) al final de 'if bateria < 20:'." };
      }
      if (/^if\s+bateria\s*<\s*20\s*:$/.test(lineas[1].trim())) {
        return { ok: true };
      }
      return { ok: false, error: "La segunda línea debe quedar exactamente así: if bateria < 20:" };
    }
  },
  {
    tipo: "python",
    titulo: "15. El espacio mágico (Sangría)",
    teoria: "Python sabe qué órdenes van dentro del 'if' gracias a los 4 espacios a la izquierda (sangría). Si no hay espacio, Python da error.\nif clima == \"lluvia\":\n    print(\"Lleva paraguas\")",
    instruccion: "Usa el botón 'Tab' antes del print para meterlo dentro del if",
    codigoInicial: "clima = \"lluvia\"\nif clima == \"lluvia\":\nprint(\"Lleva paraguas\")",
    explicacion: "Coloca el cursor al inicio de la tercera línea (antes de print) y toca el botón Tab.",
    evaluar: (codigo) => {
      const lineas = codigo.split("\n").filter(l => l.trim() !== "");
      if (lineas.length < 3) {
        return { ok: false, error: "Mantén las 3 líneas del ejercicio." };
      }
      if (!lineas[2].startsWith("    ") && !lineas[2].startsWith("\t")) {
        return { ok: false, error: "La línea de print sigue pegada a la izquierda. Pon el cursor antes de print y toca 'Tab'." };
      }
      if (/^print\(\s*["']Lleva paraguas["']\s*\)$/.test(lineas[2].trim())) {
        return { ok: true };
      }
      return { ok: false, error: "Asegúrate de que la tercera línea diga:     print(\"Lleva paraguas\")" };
    }
  },
  {
    tipo: "python",
    titulo: "16. El camino alternativo: else",
    teoria: "En pseudocódigo usábamos SINO. En Python escribimos 'else:' (también con dos puntos y sangría abajo):\nif nota >= 11:\n    print(\"Aprobaste\")\nelse:\n    print(\"Sigue practicando\")",
    instruccion: "Completa la palabra clave 'else:' en la línea 4 para activar el camino alternativo",
    codigoInicial: "nota = 9\nif nota >= 11:\n    print(\"Aprobaste\")\n\n    print(\"Sigue practicando\")",
    explicacion: "En la línea vacía (encima del segundo print y pegado a la izquierda) escribe: else:",
    evaluar: (codigo) => {
      const lineas = codigo.split("\n").filter(l => l.trim() !== "");
      if (lineas.length < 5) {
        return { ok: false, error: "Escribe 'else:' en la línea que está encima de print(\"Sigue practicando\")." };
      }
      if (lineas[3].startsWith(" ")) {
        return { ok: false, error: "'else:' debe ir sin espacios a la izquierda, alineado con 'if'." };
      }
      if (lineas[3].trim() === "else") {
        return { ok: false, error: "¡Casi! No olvides los dos puntos al final: else:" };
      }
      if (/^else\s*:$/.test(lineas[3].trim())) {
        return { ok: true };
      }
      return { ok: false, error: "La cuarta línea debe decir exactamente: else:" };
    }
  },
  {
    tipo: "python",
    titulo: "17. Varias opciones: elif",
    teoria: "Cuando hay más de dos caminos posibles usamos 'elif' (significa 'sino, si...'):\nif luz == \"verde\":\n    print(\"Avanza\")\nelif luz == \"amarillo\":\n    print(\"Frena\")\nelse:\n    print(\"Detente\")",
    instruccion: "Completa con 'elif' la condición para cuando luz == \"amarillo\"",
    codigoInicial: "luz = \"amarillo\"\nif luz == \"verde\":\n    print(\"Avanza\")\n luz == \"amarillo\":\n    print(\"Frena\")",
    explicacion: "Escribe elif antes de luz == \"amarillo\": para que quede: elif luz == \"amarillo\":",
    evaluar: (codigo) => {
      const lineas = codigo.split("\n").filter(l => l.trim() !== "");
      if (lineas.length < 5) {
        return { ok: false, error: "Mantén las 5 líneas del código." };
      }
      if (/^else\s+if/.test(lineas[3].trim())) {
        return { ok: false, error: "En Python no se escribe 'else if' separado, se junta en una palabra: elif" };
      }
      if (/^elif\s+luz\s*==\s*["']amarillo["']\s*:$/.test(lineas[3].trim())) {
        return { ok: true };
      }
      return { ok: false, error: "La cuarta línea debe quedar así: elif luz == \"amarillo\":" };
    }
  },
    {
    tipo: "python",
    titulo: "18. Listas: guardando varios datos",
    teoria: "Hasta ahora guardábamos un solo dato por variable. Una 'lista' guarda varios datos ordenados entre corchetes [ ] separados por comas:\nfrutas = [\"fresa\", \"mango\", \"uva\"]",
    instruccion: "Crea una lista llamada 'colores' que tenga \"rojo\" y \"azul\" adentro",
    codigoInicial: "colores = []",
    explicacion: "Escribe ambos colores con comillas y separados por coma dentro de los corchetes: colores = [\"rojo\", \"azul\"]",
    evaluar: (codigo) => {
      const limpio = codigo.trim();
      if (!limpio.includes("[") || !limpio.includes("]")) {
        return { ok: false, error: "Las listas en Python siempre llevan corchetes [ ]." };
      }
      if (/^colores\s*=\s*\[\s*["']rojo["']\s*,\s*["']azul["']\s*\]$/.test(limpio)) {
        return { ok: true };
      }
      return { ok: false, error: "Asegúrate de poner comillas a cada color y separarlos con coma: colores = [\"rojo\", \"azul\"]" };
    }
  },
  {
    tipo: "python",
    titulo: "19. Repetir con for (Paso a paso)",
    teoria: "El bucle 'for' toma cada elemento de una lista uno por uno y hace algo con él. También lleva dos puntos (:) y sangría abajo:\nfor fruta in frutas:\n    print(fruta)",
    instruccion: "Completa la línea de adentro del bucle para imprimir cada 'numero' de la lista",
    codigoInicial: "numeros = [1, 2, 3]\nfor numero in numeros:\n    ",
    explicacion: "En la tercera línea (respetando los 4 espacios) escribe: print(numero)",
    evaluar: (codigo) => {
      const lineas = codigo.split("\n").filter(l => l.trim() !== "");
      if (lineas.length < 3) {
        return { ok: false, error: "Escribe print(numero) debajo del for." };
      }
      if (!lineas[2].startsWith("    ") && !lineas[2].startsWith("\t")) {
        return { ok: false, error: "Recuerda dejar la sangría (4 espacios) antes de print(numero)." };
      }
      if (/^print\(\s*["']numero["']\s*\)$/.test(lineas[2].trim())) {
        return { ok: false, error: "Quita las comillas en print(numero) para mostrar cada número de la lista." };
      }
      if (/^print\(\s*numero\s*\)$/.test(lineas[2].trim())) {
        return { ok: true };
      }
      return { ok: false, error: "En la tercera línea escribe: print(numero)" };
    }
  },
  {
    tipo: "python",
    titulo: "20. Repetir un número exacto de veces: range()",
    teoria: "Si no tienes una lista y solo quieres repetir una acción varias veces, usa range():\nfor i in range(4):\n    print(\"Hola\")",
    instruccion: "Haz que Python repita print(\"¡Sí puedo!\") exactamente 3 veces usando range(3)",
    codigoInicial: "for i in range():\n    print(\"¡Sí puedo!\")",
    explicacion: "Escribe el número 3 dentro de los paréntesis de range(3)",
    evaluar: (codigo) => {
      const lineas = codigo.split("\n").filter(l => l.trim() !== "");
      if (lineas.length < 2) {
        return { ok: false, error: "Mantén las 2 líneas del bucle." };
      }
      if (/^for\s+i\s+in\s+range\(\s*3\s*\)\s*:$/.test(lineas[0].trim()) && /^print\(\s*["']¡?S[ií] puedo!?["']\s*\)$/.test(lineas[1].trim())) {
        return { ok: true };
      }
      return { ok: false, error: "Coloca el 3 dentro de range: for i in range(3):" };
    }
  },
  {
    tipo: "python",
    titulo: "21. El bucle while (Mientras)",
    teoria: "¿Recuerdas el MIENTRAS de la lección 4? En Python se escribe 'while'. Repite código mientras la condición sea verdadera:\nenergia = 3\nwhile energia > 0:\n    print(\"Jugando\")\n    energia = energia - 1",
    instruccion: "Completa la condición del while para que se repita mientras 'energia' sea mayor que 0 (energia > 0)",
    codigoInicial: "energia = 3\nwhile :\n    print(\"Jugando\")\n    energia = energia - 1",
    explicacion: "Escribe energia > 0 entre while y los dos puntos: while energia > 0:",
    evaluar: (codigo) => {
      const lineas = codigo.split("\n").filter(l => l.trim() !== "");
      if (lineas.length < 4) {
        return { ok: false, error: "Mantén las 4 líneas del programa." };
      }
      if (/^while\s+energia\s*>\s*0\s*:$/.test(lineas[1].trim())) {
        return { ok: true };
      }
      return { ok: false, error: "En la segunda línea escribe exactamente: while energia > 0:" };
    }
  },
  {
    tipo: "python",
    esEvaluacionFinal: true,
    titulo: "22. 🏆 Reto Final: Tu primer programa completo",
    teoria: "¡Llegaste al final de los fundamentos! Vamos a juntar variables, una lista, un bucle for y una decisión if en un solo programa real.",
    instruccion: "Completa el 'if' de la línea 3 para que, si la 'nota' es mayor o igual a 11 (nota >= 11), imprima \"Aprobado\"",
    codigoInicial: "notas = [14, 9, 18]\nfor nota in notas:\n    if :\n        print(\"Aprobado\")",
    explicacion: "En la línea 3 (manteniendo los 4 espacios de sangría) escribe: if nota >= 11:",
    evaluar: (codigo) => {
      const lineas = codigo.split("\n").filter(l => l.trim() !== "");
      if (lineas.length < 4) {
        return { ok: false, error: "Mantén las 4 líneas del reto final." };
      }
      if (!lineas[2].startsWith("    ") && !lineas[2].startsWith("\t")) {
        return { ok: false, error: "El 'if' está dentro del 'for', así que debe llevar 4 espacios a la izquierda." };
      }
      if (!lineas[2].trim().endsWith(":")) {
        return { ok: false, error: "No olvides los dos puntos (:) al final de if nota >= 11:" };
      }
      if (/^if\s+nota\s*>=\s*11\s*:$/.test(lineas[2].trim())) {
        return { ok: true };
      }
      return { ok: false, error: "La tercera línea debe quedar exactamente así:     if nota >= 11:" };
    }
  }



];
