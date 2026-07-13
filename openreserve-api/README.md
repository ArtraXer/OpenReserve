# OpenReserve API

## Descripción
API RESTful para la gestión de reservas de salas de reuniones. Proporciona autenticación basada en JWT, gestión de usuarios, salas y reservas, además de validación de datos y documentación interactiva mediante Swagger.

## Tecnologías
### Backend
- Node.js
- TypeScript
- Express

### Base de datos
- PostgreSQL
- Prisma ORM

### Seguridad
- JSON Web Token (JWT)
- bcrypt

### Validación
- Zod

### Documentación
- Swagger UI

### Testing
- Vitest
- Supertest

### Calidad de código
- ESLint
- Prettier

## Características

- Autenticación mediante JWT.
- Gestión de usuarios.
- Gestión de salas de reuniones.
- Gestión de reservas.
- Prevención de conflictos de horarios.
- Validación de datos con Zod.
- Paginación, filtrado y ordenación.
- Documentación interactiva con Swagger.
- Contenedorización mediante Docker.

## Requisitos
Para ejecutar este proyecto, necesitarás tener instalado:
- **Node.js** (v22 o superior recomendado)
- **npm** o **yarn**
- **PostgreSQL** (base de datos relacional)
- **Docker y Docker Compose** (opcional, para levantar la base de datos o el entorno completo)

## Instalación
Clona el repositorio e instala las dependencias de Node:

```bash
cd openreserve-api
npm install
```

## Variables de entorno

El proyecto incluye un archivo `.env.example` con las variables de entorno necesarias.

Cópialo y crea tu propio archivo `.env`:

```bash
cp .env.example .env
```

Después, edita el archivo `.env` y sustituye los valores de ejemplo por los correspondientes a tu entorno.

Variables principales:
- `DATABASE_URL`: Cadena de conexión a PostgreSQL / NeonDB.
- `JWT_SECRET`: Clave secreta utilizada para firmar los JSON Web Tokens.
- `PORT`: Puerto donde se ejecutará la API (por defecto `3000`).

## Ejecución local
Para ejecutar el servidor en modo de desarrollo con recarga en caliente (hot-reloading):

```bash
npm run dev
```
La API estará disponible en `http://localhost:3000`.

## Ejecución con Docker

### Producción

```bash
docker compose up --build
```

### Desarrollo

```bash
docker compose \
  -f docker-compose.yml \
  -f docker-compose.dev.yml up --build
```

## Base de datos
El proyecto utiliza Prisma como ORM. Para inicializar la base de datos y generar el cliente de Prisma:

1. **Generar el cliente Prisma:**
   ```bash
   npx prisma generate
   ```
2. **Sincronizar el esquema con la base de datos:**
   ```bash
   npx prisma db push
   ```

> **Nota:** Durante la construcción de la imagen Docker, el cliente de Prisma se generará automáticamente, por lo que no es necesario ejecutar el comando `npx prisma generate` manualmente cuando la aplicación se ejecuta dentro de un contenedor.

*(Si prefieres usar migraciones formales, puedes ejecutar `npx prisma migrate dev`).*

## Swagger
La documentación interactiva de la API está disponible mediante Swagger UI. Una vez que el servidor esté corriendo, puedes acceder a ella en:

http://localhost:3000/api-docs

Desde aquí puedes explorar todos los endpoints (`/api/v1/...`), ver los esquemas de entrada/salida y probar las peticiones directamente. Para rutas protegidas, inicia sesión en `/api/v1/auth/login` y usa el token en el botón **Authorize**.

## Tests
Para ejecutar la suite de pruebas automatizadas (si está configurada):

```bash
npm run test
```

## Estructura del proyecto
El código fuente está organizado de la siguiente manera:

```text
openreserve-api/
├── prisma/                  # Esquema relacional y migraciones
├── src/
│   ├── config/              # Configuraciones de entorno y utilidades
│   ├── controllers/         # Controladores (procesan requests y responses)
│   ├── errors/              # Manejo centralizado y clases de errores
│   ├── middlewares/         # Middlewares (auth, validación, errores)
│   ├── repositories/        # Interacción directa con Prisma Client
│   ├── routes/              # Definición de endpoints de Express
│   ├── services/            # Lógica de negocio de la aplicación
│   ├── types/               # Definiciones de tipos e interfaces
│   ├── validators/          # Esquemas de validación (Zod)
│   ├── app.ts               # Instancia de Express y configuración
│   └── server.ts            # Punto de entrada de la aplicación
├── .env.example             # Ejemplo de variables de entorno
└── package.json             # Dependencias y scripts
```

## Scripts disponibles
Los scripts principales definidos en `package.json` son:
- `npm run dev`: Inicia el servidor en modo desarrollo usando `tsx`.
- `npm run build`: Transpila el código TypeScript a JavaScript en la carpeta `dist/`.
- `npm start`: Inicia el servidor en modo producción (requiere build previo).
- `npm run watch`: Inicia el servidor en modo desarrollo usando `tsx` con watch.
- `npm run lint`: Ejecuta el linter para analizar el código.
- `npm run test`: Ejecuta el suite de pruebas automatizadas.
- `npm run test:coverage`: Ejecuta el suite de pruebas automatizadas y genera un reporte de cobertura.
- `npm run test:run`: Ejecuta el suite de pruebas automatizadas.

## Arquitectura

La API sigue una arquitectura en capas (Layered Architecture), donde cada capa tiene una responsabilidad específica, favoreciendo la separación de responsabilidades y la mantenibilidad del código. A continuación se muestra un diagrama que ilustra la arquitectura:

```text
         Client
           │
           ▼
┌──────────────────────┐
│   Express Routes     │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│     Middlewares      │
│ • Authentication     │
│ • Validation (Zod)   │
│ • Error Handling     │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│    Controllers       │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│      Services        │
│   Business Logic     │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│    Repositories      │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│     Prisma ORM       │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│     PostgreSQL       │
└──────────────────────┘
```

## Autor

Ángel Cardoso Parreño

Software Engineer

GitHub: https://github.com/artraxer