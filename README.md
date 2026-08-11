# Sistema de Censo

Aplicación web para el registro y gestión de un censo poblacional. Los censistas inician sesión, cargan personas censadas (con validación de la cédula uruguaya), gestionan precargas de invitados y generan reportes.

Proyecto académico de **Programación 1** (Universidad ORT, 1er semestre 2023). Desarrollado en equipo por **Manuel Pirez** y **Matías Tournier**.

## Stack

- JavaScript (Vanilla, sin frameworks)
- Programación Orientada a Objetos (clases `Sistema`, `Censista`, `Censo`)
- HTML5 y CSS3
- Manipulación del DOM y manejo de eventos

## Funcionalidades

- Login de censistas.
- Registro de personas censadas: nombre, apellido, edad, cédula, departamento y ocupación.
- **Validación del dígito verificador de la cédula uruguaya.**
- Control de cédulas duplicadas.
- Precarga de invitados y su posterior validación/modificación.
- Generación de reportes del censo.

## Cómo ejecutarlo

No requiere instalación ni servidor. Abrir `index.html` en el navegador.

## Datos de prueba

| Usuario | Contraseña |
|---|---|
| `matiastournier01` | `Ma1234` |
| `manuelpirez01` | `Ma1234` |

## Estructura

```
index.html
css/estilos.css
js/clases.js      # Clases y modelo del dominio (POO)
js/funciones.js   # Lógica de la app y eventos
js/libreria.js    # Funciones auxiliares (validación de cédula, etc.)
js/menu.js        # Navegación entre pantallas
img/
```
