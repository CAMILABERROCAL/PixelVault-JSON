# Ejecución del ranking de colegios con Docker

## 1. Objetivo

En esta parte del proyecto se utilizó Docker para ejecutar la página web del ranking de colegios de Villa El Salvador sin necesidad de instalar un servidor web manualmente.

La finalidad es facilitar la ejecución del frontend y permitir que otros integrantes del equipo puedan utilizar la misma configuración.

## 2. Archivos utilizados

### Dockerfile.web

Este archivo permite construir una imagen Docker utilizando Nginx como servidor web.

Nginx se encarga de mostrar los archivos HTML, CSS, JavaScript y JSON del ranking de colegios.

### compose.yaml

Este archivo permite administrar los servicios Docker del proyecto.

Se agregó el servicio `ranking-colegios`, que ejecuta el frontend y utiliza el puerto 8082 de nuestra computadora.

También se mantiene el servicio `pixelvault` del proyecto anterior.

### .dockerignore

Este archivo permite excluir archivos innecesarios del contexto de construcción de Docker, como archivos temporales, configuraciones del editor y credenciales.

## 3. Comandos utilizados

### Validar la configuración

```powershell
docker compose config --quiet
```

Este comando comprueba que la configuración de Docker Compose sea válida.

### Construir las imágenes

```powershell
docker compose build
```

Permite construir las imágenes Docker utilizando los archivos de configuración del proyecto.

### Iniciar el ranking

```powershell
docker compose up -d ranking-colegios
```

Inicia el servicio del ranking de colegios en segundo plano.

### Comprobar los contenedores

```powershell
docker compose ps
```

Muestra los contenedores y permite comprobar si se encuentran en ejecución.

## 4. Resultado obtenido

Se logró construir y ejecutar correctamente el contenedor del ranking de colegios.

La página web se visualizó desde el navegador mediante la dirección:

http://localhost:8082

Se comprobó que la página mostraba las tarjetas de colegios y las opciones de búsqueda y filtrado.

## Evidencias de la ejecución del equipo

![Directorio servido por Docker](evidencias-docker/01-pagina-principal.png.png)

![Terminal de Docker](evidencias-docker/02-docker-funcionando.png.png)

Para desplegar esta misma web en Kubernetes, sigue el [borrador de entrega](../README.md).

## Validación final del Dockerfile

Se realizó la construcción de la imagen Docker desde cero, utilizando Nginx para servir el contenido de la carpeta web/.

### Construcción de la imagen

```bash
docker build --no-cache -f Dockerfile.web -t colegio-cerca:latest .
```

![Construcción exitosa](evidencias-docker-final/01-construccion-imagen.png)

### Ejecución del contenedor

```bash
docker run -d --name colegio-cerca-final -p 8082:80 colegio-cerca:latest
```

![Contenedor activo](evidencias-docker-final/02-contenedor-activo.png)

### Verificación de la página web

Se comprobó el funcionamiento de ColegioCerca en http://localhost:8082, visualizando correctamente los logos y el catálogo de colegios.

![Página funcionando](evidencias-docker-final/03-pagina-funcionando.png)

### Configuración final

- Imagen: colegio-cerca:latest
- Servidor web: Nginx
- Puerto interno: 80
- Puerto externo: 8082
- Resultado: construcción y ejecución exitosas.
