# Pruebas de Colegio Cerca

En la pestaña Actions, selecciona una ejecución de la rama de entrega y abre el trabajo para leer sus resultados. Los workflows de Jhair comprueban la sintaxis de JavaScript, el catálogo de diez colegios, los filtros, las fichas de detalle, la estructura del HTML y la respuesta HTTP de la web. Las pruebas de fichas revisan también teléfonos, ubicaciones en Maps y fuentes. Para repetirlas en tu laptop, usa el comando Node.js del [borrador de entrega](../README.md).

## Workflows adicionales

- **Suite completa:** revisa la sintaxis y ejecuta todas las pruebas de colegios en un solo trabajo cuando se abre un PR.
- **Logos y enlaces del catálogo:** comprueba que cada colegio tenga su logo en `web/img`, que no haya logos repetidos, que los enlaces externos usen HTTPS y que los teléfonos tengan entre 7 y 9 dígitos. Si alguien borra o renombra un logo, la ejecución falla e indica cuál falta.
- **Imagen Docker del sitio:** construye `Dockerfile.web` desde cero, levanta el contenedor en el puerto 8082 y comprueba que Nginx sirve la página, el catálogo y los logos.

Todos se ejecutan también con pull requests hacia `dev` y `entrega/colegio-cerca`.

- **Prueba de navegador:** abre la página en Chromium, en escritorio y en celular, y comprueba que se muestren los colegios, que funcionen los filtros y la búsqueda, que la ficha abra con su mapa y que los filtros se plieguen en móvil.