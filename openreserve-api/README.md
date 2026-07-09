# OpenReserve API

API REST para la gestión y reserva de salas de reuniones en la plataforma **OpenReserve**. Permite registrar usuarios, gestionar salas y programar reservas con validaciones integradas para evitar conflictos de horario.

---

## Características

- **Autenticación y Autorización**: Sistema basado en JSON Web Tokens (JWT) y roles (`USER` y `ADMIN`).
- **Gestión de Salas**: Operaciones CRUD completas para salas de reuniones con control de accesos.
- **Reservas en tiempo real**: Registro de reservas con validaciones de traslape horario y límite de duración (24 horas).
- **Validación de Datos**: Schemas estrictos utilizando Zod en todas las entradas del cliente.
- **Documentación Interactiva**: Integración de Swagger UI para probar endpoints desde el navegador.

---

## Tecnologías Utilizadas

- **Core**: [Node.js](https://nodejs.org/) (ES Modules) & [TypeScript](https://www.typescriptlang.org/)
- **Servidor Web**: [Express](https://expressjs.com/)
- **ORM / Acceso a Base de Datos**: [Prisma](https://www.prisma.io/) (PostgreSQL)
- **Validaciones**: [Zod](https://zod.dev/)
- **Autenticación / Criptografía**: [JSON Web Tokens (JWT)](https://jwt.io/) & [Bcrypt](https://github.com/kelektiv/node.bcrypt.js)
- **Documentación**: [Swagger JSDoc](https://github.com/Surnet/swagger-jsdoc) & [Swagger UI Express](https://github.com/scottie198x/swagger-ui-express)
- **Herramientas de Desarrollo**: [tsx](https://github.com/privatenumber/tsx) (ejecutor de TS ultra-rápido)

---

## Estructura del Proyecto

```text
openreserve-api/
├── prisma/                  # Esquema de base de datos y migraciones
│   └── schema.prisma        # Modelo relacional de Prisma
├── src/
│   ├── config/              # Configuraciones globales (prisma, env, swagger)
│   ├── controllers/         # Controladores encargados de manejar req/res
│   ├── errors/              # Clases y manejadores de errores personalizados
│   ├── middlewares/         # Middlewares (autenticación, validación, errores)
│   ├── repositories/        # Capa de datos y consultas directas a Prisma
│   ├── routes/              # Definición de rutas y mapeo de endpoints
│   ├── services/            # Lógica de negocio de la aplicación
│   ├── types/               # Tipos e interfaces globales de TypeScript
│   ├── validators/          # Schemas de validación de Zod
│   ├── app.ts               # Inicialización y middleware de Express
│   └── server.ts            # Punto de entrada y listener del servidor
├── .env.example             # Ejemplo de variables de entorno
├── package.json             # Dependencias y scripts
└── tsconfig.json            # Configuración del compilador TypeScript
```

---

## Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto basándote en la siguiente configuración:

```env
# Puerto en el que escuchará el servidor API
PORT=3000

# URLs de conexión de la base de datos (PostgreSQL)
DATABASE_URL="postgresql://usuario:contraseña@host:puerto/db?sslmode=verify-full"
DATABASE_URL_UNPOOLED="postgresql://usuario:contraseña@host:puerto/db?sslmode=verify-full"

# Configuración de cifrado de contraseñas
BCRYPT_SALT_ROUNDS=12

# Configuración de JSON Web Tokens (JWT)
JWT_SECRET="tu_secreto_jwt_super_seguro"
JWT_EXPIRES_IN=1d

# Orígenes permitidos para CORS (por defecto '*')
CORS_ORIGIN="*"
```

---

## Instalación y Configuración

1. **Clonar el repositorio e ingresar al backend**:
   ```bash
   cd openreserve-api
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Configurar el entorno**:
   Crea y edita el archivo `.env` con tus credenciales.

4. **Sincronizar y generar el cliente de Prisma**:
   ```bash
   npx prisma generate
   # Si vas a crear las tablas/migraciones por primera vez
   npx prisma db push
   ```

---

## Comandos Disponibles

- **Ejecutar en desarrollo** (con recarga automática):
  ```bash
  npm run dev
  ```
- **Compilar para producción**:
  ```bash
  npm run build
  ```
- **Arrancar en producción** (requiere compilación previa):
  ```bash
  npm start
  ```

---

## Documentación Interactiva (Swagger)

La API cuenta con documentación automática e interactiva provista por Swagger UI.

1. Inicia el servidor (`npm run dev`).
2. Entra en tu navegador a: **`http://localhost:3000/api-docs`**.

Ahí podrás ver y probar cada endpoint directamente desde el navegador:
- Para endpoints públicos (como listar salas), puedes usar el botón **Try it out** y presionar **Execute**.
- Para endpoints protegidos (que requieren autenticación):
  1. Inicia sesión en `/api/v1/auth/login` o regístrate en `/api/v1/auth/register`.
  2. Copia el token devuelto en la respuesta.
  3. Haz clic en el botón de candado **Authorize** en la esquina superior derecha de Swagger.
  4. Pega el token y confirma la autorización.

---

## Detalle de Endpoints (`/api/v1`)

### 🔑 Autenticación (`/auth`)
- `POST /auth/register`: Registrar un nuevo usuario (Público).
- `POST /auth/login`: Iniciar sesión y obtener un token JWT (Público).
- `GET /auth/me`: Obtener los datos del usuario autenticado (Autenticado).

### 🏢 Salas (`/rooms`)
- `GET /rooms`: Obtener listado de todas las salas (Público).
- `GET /rooms/:id`: Obtener detalles de una sala específica por su ID (Público).
- `POST /rooms`: Crear una nueva sala (ADMIN).
- `PATCH /rooms/:id`: Actualizar datos de una sala (ADMIN).
- `DELETE /rooms/:id`: Eliminar una sala (ADMIN).

### 📅 Reservas (`/reservations`)
- `GET /reservations`: Obtener todas las reservas de la plataforma (ADMIN).
- `GET /reservations/me`: Obtener las reservas hechas por el usuario autenticado (Autenticado).
- `GET /reservations/:id`: Obtener detalles de una reserva por su ID (Propietario o ADMIN).
- `POST /reservations`: Crear una reserva de sala (Autenticado).
- `PATCH /reservations/:id`: Actualizar parámetros de una reserva (Propietario).
- `PATCH /reservations/:id/cancel`: Cancelar una reserva (Propietario o ADMIN).
- `PATCH /reservations/:id/confirm`: Confirmar una reserva pendiente (ADMIN).

### 🩺 Salud (`/health`)
- `GET /health`: Comprobación básica del estado de la API (Público).
