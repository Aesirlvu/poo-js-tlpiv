_¿Qué diferencias, ventajas y desventajas encontrás entre usar funciones constructoras con prototype y usar class?_

- Las funciones constructoras con prototype requieren más código y pueden ser menos claras.
  - Las clases tienen una sintaxis más moderna y sencilla, permiten usar getters, setters y campos "privados", y son más fáciles de leer.
- Prototype es útil para compatibilidad con código antiguo, pero menos intuitivo.

_¿Cuáles son las ventajas de usar getters y setters?_

Permiten controlar cómo se accede y modifica una propiedad, validar datos y proteger información interna. Mejoran la seguridad y flexibilidad del código.

_¿Qué problemas pueden surgir al modificar prototipos nativos como String?_

Puede causar errores inesperados en todo el programa y afectar librerías externas, ya que se pierde la funcionalidad original y puede romper código que depende de esos métodos

_Teniendo en cuenta un objeto personPrototype que contiene un método greet, ¿qué diferencias encontrás entre asignar ese método directamente al prototype de una función constructora o usar Object.assign?_

- Asignar el método directamente al prototype lo hace accesible para todas las instancias. Usar Object.assign permite copiar varios métodos de un objeto al prototype de una vez, facilitando la organización y reutilización de métodos.
