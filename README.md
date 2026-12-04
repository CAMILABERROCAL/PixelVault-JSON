# Colegios Cerca · Villa El Salvador

**[🌐 Abrir el directorio en Render](https://colegio-cerca-ves.onrender.com/)** · [📋 Kanban](https://github.com/users/CAMILABERROCAL/projects/1/views/6) · [📅 Roadmap](https://github.com/users/CAMILABERROCAL/projects/1/views/4) · [📊 Contribuciones](https://github.com/CAMILABERROCAL/PixelVault-JSON/graphs/contributors)

Directorio público para familias de Villa El Salvador. Reúne **10 colegios: 5 públicos y 5 privados**. Sin iniciar sesión, puedes buscar por nombre, filtrar por tipo de gestión y abrir la ficha de cada institución para consultar sus niveles, dirección, mapa y medios de contacto disponibles. El orden por coincidencias refleja tus preferencias; no califica la calidad de los colegios.

[![Portada de Colegios Cerca: buscador de Villa El Salvador y tarjetas con los logos de los colegios](https://raw.githubusercontent.com/CAMILABERROCAL/PixelVault-JSON/refs/heads/entrega/colegio-cerca/docs/img/portada-colegios.webp)](https://colegio-cerca-ves.onrender.com/)

## Qué mostrar en la exposición

| Para ver… | Abre… | Prueba esto |
|---|---|---|
| El sistema funcionando | [Directorio público](https://colegio-cerca-ves.onrender.com/) | Selecciona **Públicos**, abre **Conocer el colegio** y vuelve al listado. El filtro se conserva. |
| Qué tarea hizo cada integrante | [Kanban](https://github.com/users/CAMILABERROCAL/projects/1/views/6) y [Roadmap](https://github.com/users/CAMILABERROCAL/projects/1/views/4) | Abre una tarjeta para ver su responsable y evidencia; cambia al Roadmap para ver sus fechas. |
| El historial de aportes | [Gráfico de contribuidores](https://github.com/CAMILABERROCAL/PixelVault-JSON/graphs/contributors) y [commits de la entrega](https://github.com/CAMILABERROCAL/PixelVault-JSON/commits/entrega/colegio-cerca/) | El gráfico corresponde a la rama predeterminada. Consulta también los commits de entrega y los issues: el trabajo del tablero no se mide en commits. |
| Las pruebas automáticas | [Suite aprobada](https://github.com/CAMILABERROCAL/PixelVault-JSON/actions/runs/47281784382) y [prueba de navegador](https://github.com/CAMILABERROCAL/PixelVault-JSON/actions/runs/47281784409) | Abre el trabajo y despliega el paso de pruebas para ver qué se comprobó en la versión presentada. |

## Equipo y evidencias

| Integrante | Aporte | Evidencia |
|---|---|---|
| **Camila Andrea Berrocal Reyes** | Desarrolló el catálogo, los filtros y las fichas; publicó el sitio en Render y comprobó el despliegue de Kubernetes en su laptop. | [Rediseño de la web · PR #49](https://github.com/CAMILABERROCAL/PixelVault-JSON/pull/49) |
| **Jhair Christopher Meza Alcedo** | Automatizó pruebas de datos, filtros, fichas, logos y navegación en escritorio y celular con GitHub Actions. | [Suite del catálogo](https://github.com/CAMILABERROCAL/PixelVault-JSON/blob/entrega/colegio-cerca/.github/workflows/jhair-suite-completa.yml) |
| **Alexander Javier Cuzcano Quispe** | Preparó la imagen Nginx, configuró el servicio de Compose y comprobó su ejecución en el puerto 8082. | [Imagen Docker · PR #35](https://github.com/CAMILABERROCAL/PixelVault-JSON/pull/35) y [prueba de Compose](https://github.com/CAMILABERROCAL/PixelVault-JSON/issues/45#issuecomment-7404027748) |
| **Fernando Diego Camasca Rodríguez** | Documentó Kubernetes en la etapa anterior. Para esta entrega se le asignó validar Compose; la prueba de apoyo registrada corresponde a Alexander. | [Aporte de Kubernetes](https://github.com/CAMILABERROCAL/PixelVault-JSON/commit/2e68eb6) y [tarea #45](https://github.com/CAMILABERROCAL/PixelVault-JSON/issues/45) |
| **Jair Stiven Usnayo Huamani** | Organizó tareas y evidencias en GitHub Projects. Mantuvo el Kanban y el Roadmap con apoyo de Camila. | [Tablero y evidencias · issue #46](https://github.com/CAMILABERROCAL/PixelVault-JSON/issues/46) |

## Código y ejecución

La versión de presentación está en **[entrega/colegio-cerca](https://github.com/CAMILABERROCAL/PixelVault-JSON/tree/entrega/colegio-cerca)**. El repositorio conserva su nombre histórico, PixelVault-JSON. Para el directorio, los archivos relevantes son [web/](https://github.com/CAMILABERROCAL/PixelVault-JSON/tree/entrega/colegio-cerca/web), el [catálogo JSON](https://github.com/CAMILABERROCAL/PixelVault-JSON/blob/entrega/colegio-cerca/web/datos/colegios.json), [Dockerfile.web](https://github.com/CAMILABERROCAL/PixelVault-JSON/blob/entrega/colegio-cerca/Dockerfile.web), [compose.yaml](https://github.com/CAMILABERROCAL/PixelVault-JSON/blob/entrega/colegio-cerca/compose.yaml) y el [manifiesto de Kubernetes](https://github.com/CAMILABERROCAL/PixelVault-JSON/blob/entrega/colegio-cerca/k8s/colegio-cerca.yaml).

Para ejecutar el proyecto en tu laptop, consulta la **[guía de Docker Compose y Kubernetes](https://github.com/CAMILABERROCAL/PixelVault-JSON/blob/entrega/colegio-cerca/README.md#ejecutar-con-docker-compose)** de la rama de entrega.

## Herramientas del proyecto
| Etapa | Tecnologías | Cómo las usamos |
|---|---|---|
| **Edición e historial** | <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/intellij/intellij-original.svg" alt="IntelliJ IDEA" width="34" height="34"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/git/git-original.svg" alt="Git" width="34" height="34"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/github/github-original.svg" alt="GitHub" width="34" height="34"> | IntelliJ IDEA para editar el sitio, Git para registrar cambios y GitHub para revisar los aportes por rama. |
| **Interfaz** | <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/html5/html5-original.svg" alt="HTML5" width="34" height="34"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/css3/css3-original.svg" alt="CSS3" width="34" height="34"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/javascript/javascript-original.svg" alt="JavaScript" width="34" height="34"> | HTML organiza las fichas, CSS adapta las tarjetas a la pantalla y JavaScript aplica los filtros al catálogo JSON. |
| **Pruebas** | <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/nodejs/nodejs-original.svg" alt="Node.js" width="34" height="34"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/githubactions/githubactions-original.svg" alt="GitHub Actions" width="34" height="34"> | Node.js ejecuta las pruebas. GitHub Actions comprueba filtros, fichas, catálogo, estructura HTML, sintaxis y respuesta HTTP. |
| **Despliegue local** | <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/docker/docker-original.svg" alt="Docker" width="34" height="34"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/nginx/nginx-original.svg" alt="Nginx" width="34" height="34"> <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/kubernetes/kubernetes-original.svg" alt="Kubernetes" width="34" height="34"> | Docker empaqueta la web con Nginx. Kubernetes en Docker Desktop mantiene una réplica y la conecta con un Service. |
| **Publicación web** | ![Render](https://img.shields.io/badge/Render-512BD4?style=flat-square&logo=render&logoColor=white) | Render publica la carpeta estática del directorio y permite acceder desde otro dispositivo. |
