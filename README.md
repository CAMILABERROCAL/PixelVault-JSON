# Colegios Cerca · Villa El Salvador

**[🌐 Abrir el directorio en Render](https://colegio-cerca-ves.onrender.com/)** · [📋 Kanban](https://github.com/users/CAMILABERROCAL/projects/1/views/6) · [📅 Roadmap](https://github.com/users/CAMILABERROCAL/projects/1/views/4) · [📊 Contribuciones](https://github.com/CAMILABERROCAL/PixelVault-JSON/graphs/contributors)

Directorio público para familias de Villa El Salvador. Reúne **10 colegios: 5 públicos y 5 privados**. Sin iniciar sesión, puedes buscar por nombre, filtrar por tipo de gestión y abrir la ficha de cada institución para consultar sus niveles, dirección, mapa y medios de contacto disponibles. El orden por coincidencias refleja tus preferencias; no califica la calidad de los colegios.

[![Portada de Colegios Cerca: buscador de Villa El Salvador y tarjetas con los logos de los colegios](docs/img/portada-colegios.webp)](https://colegio-cerca-ves.onrender.com/)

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

### Ejecutar con Docker Compose

Desde la carpeta de la rama de entrega, abre PowerShell con Docker Desktop en ejecución:

```powershell
if (!(Test-Path .env)) { Copy-Item .env.example .env }
docker compose up -d --build ranking-colegios
docker compose ps ranking-colegios
```

Abre [localhost:8082](http://localhost:8082). La copia de `.env.example` permite que Compose lea las variables del servicio histórico; el directorio escolar no solicita credenciales. Para detener solo el directorio: `docker compose stop ranking-colegios`. [Guía y capturas de Docker](https://github.com/CAMILABERROCAL/PixelVault-JSON/blob/entrega/colegio-cerca/docs/ejecucion-docker-colegios.md).

### Mostrar Kubernetes en Docker Desktop

Con Kubernetes activo en Docker Desktop, ejecuta [PRESENTAR.cmd](https://github.com/CAMILABERROCAL/PixelVault-JSON/blob/entrega/colegio-cerca/PRESENTAR.cmd) desde PowerShell:

```powershell
.\PRESENTAR.cmd
```

Cuando aparezca **Forwarding**, deja abierta esa terminal y visita [localhost:8083](http://localhost:8083). En otra terminal comprueba el Pod, el Service y el catálogo:

```powershell
kubectl --context docker-desktop -n default get pods -l app=colegio-cerca
kubectl --context docker-desktop -n default get service colegio-cerca
(Invoke-RestMethod http://localhost:8083/datos/colegios.json).colegios.Count
```

En la demostración se obtuvo **1/1 Running**, un Service **ClusterIP** con puerto **80/TCP** y **10** colegios.

### Repetir las pruebas y la publicación

Con Node.js 24 y desde la raíz del repositorio:

```powershell
$pruebas = (Get-ChildItem pruebas/*colegios.test.cjs).FullName
node --test $pruebas
```

La suite de la entrega pasó **43 pruebas**. La navegación en Chromium se comprueba por separado en [GitHub Actions](https://github.com/CAMILABERROCAL/PixelVault-JSON/actions/runs/47281784409). Para reproducir la publicación en Render, configura un sitio estático con la raíz del repositorio como contexto y `web` como directorio de publicación. El sitio no necesita compilación.

### Diagnóstico

Si el contexto docker-desktop no existe, comprueba que Kubernetes esté habilitado en Docker Desktop. Si el Pod indica ImagePullBackOff, comprueba que Docker usa el motor local de Docker Desktop y que el clúster puede acceder a la imagen construida. En clústeres con almacén aislado, importa la imagen en los nodos o usa una imagen publicada en un registro accesible y actualiza el campo image. Si el puerto 8083 está ocupado, usa otro puerto libre, por ejemplo:

```powershell
kubectl --context docker-desktop -n default port-forward service/colegio-cerca 8084:80
```

Abre http://localhost:8084 en ese caso.
