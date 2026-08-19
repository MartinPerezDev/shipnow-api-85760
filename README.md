# ShipNow API

API REST para gestionar usuarios, tiendas y pedidos de una plataforma simple de logística de envíos.

Esta versión corresponde a la **Clase 8** del curso, enfocada en **performance, escalabilidad y Docker**.

## Temas de la Clase 8

La clase 8 aborda los siguientes conceptos fundamentales para llevar una API a producción:

- **Performance**: Optimización de la aplicación para responder más rápido y manejar mayor carga.
- **Escalabilidad**: Capacidad del sistema para crecer en términos de usuarios, datos y tráfico.
- **Docker**: Contenerización de la aplicación para facilitar el despliegue y asegurar consistencia entre ambientes.

## Estructura del Proyecto

El proyecto sigue una arquitectura en capas con separación de responsabilidades:

```
src/
├── app.js              # Configuración principal de Express
├── server.js           # Punto de entrada del servidor
├── config/             # Configuraciones (DB, logger, variables de entorno)
├── controllers/        # Controladores de las rutas
├── models/            # Modelos de Mongoose
├── repositories/      # Capa de acceso a datos
├── services/          # Lógica de negocio
├── routes/            # Definición de rutas
├── middlewares/       # Middlewares personalizados
├── utils/             # Utilidades y helpers
├── constants/         # Constantes de la aplicación
└── mocks/             # Datos de prueba para desarrollo
```

## Tecnologías Utilizadas

- **Node.js** + **Express**: Framework backend
- **MongoDB** + **Mongoose**: Base de datos NoSQL y ODM
- **Winston**: Sistema de logging estructurado
- **Swagger-jsdoc** + **Swagger-ui-express**: Documentación de API
- **Docker**: Contenerización de la aplicación
- **bcryptjs**: Encriptación de contraseñas
- **cors**: Habilitación de CORS
- **dotenv**: Manejo de variables de entorno

## Configuración de Variables de Entorno

El proyecto utiliza un archivo `.env` para la configuración. Copiar `.env.example` y renombrarlo a `.env`:

```bash
cp .env.example .env
```

Variables de entorno requeridas:
- `PORT`: Puerto donde corre el servidor (default: 8080)
- `MONGODB_URI`: URI de conexión a MongoDB
- `NODE_ENV`: Entorno de ejecución (development/production)

## Docker

### Dockerfile

El proyecto incluye un `Dockerfile` para contenerizar la aplicación:

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 8080
CMD ["npm", "start"]
```

Características del Dockerfile:
- Usa la imagen ligera `node:22-alpine`
- Instala dependencias antes de copiar el código (mejora el caché de capas)
- Expone el puerto 8080
- Ejecuta `npm start` por defecto

### .dockerignore

El archivo `.dockerignore` excluye archivos innecesarios de la imagen Docker:

```
node_modules
.env
logs
```

Esto reduce el tamaño de la imagen y evita problemas con dependencias locales.

### Creación de la Imagen Docker

Para construir la imagen Docker:

```bash
docker build -t shipnow-api:latest .
```

### Ejecución de la Imagen Docker

Para ejecutar el contenedor:

```bash
docker run -p 8080:8080 --env-file .env shipnow-api:latest
```

O usando docker-compose (si se implementa):

```bash
docker-compose up
```

## Performance

El proyecto implementa varias prácticas de performance:

- **Logging estructurado con Winston**: Permite monitoreo eficiente y análisis de logs
- **Separación de capas**: Facilita la optimización independiente de cada componente
- **Uso de índices en MongoDB**: Los modelos incluyen índices para consultas frecuentes
- **Middleware de errores centralizado**: Evita procesamiento innecesario en errores

## Escalabilidad

La arquitectura del proyecto está diseñada para escalar:

- **Arquitectura en capas**: Permite escalar componentes independientes
- **Contenerización con Docker**: Facilita el despliegue horizontal en orquestadores como Kubernetes
- **Configuración por variables de entorno**: Permite ajustar recursos y conexiones según el entorno
- **Logging estructurado**: Esencial para monitorear y diagnosticar sistemas escalables

## Endpoints Principales

- `GET /` - Estado de la API
- `GET /health` - Health check
- `GET /api/docs` - Documentación Swagger
- `GET /api/users` - Listar usuarios
- `POST /api/users` - Crear usuario
- `GET /api/stores` - Listar tiendas
- `POST /api/stores` - Crear tienda
- `GET /api/orders` - Listar pedidos
- `POST /api/orders` - Crear pedido

## Instalación Local

Sin Docker:

```bash
npm install
npm run dev  # Desarrollo con nodemon
npm start    # Producción
```

## Resumen de la Clase 8

En esta clase se transformó la API para prepararla para producción:

- Se agregó **Dockerfile** para contenerización
- Se configuró **.dockerignore** para optimizar la imagen
- Se documentó el proceso de **creación y ejecución de imágenes Docker**
- Se revisaron prácticas de **performance** y **escalabilidad**
- La aplicación está lista para ser desplegada en contenedores y escalar horizontalmente

La API ahora es más robusta, portable y preparada para ambientes de producción con Docker.
