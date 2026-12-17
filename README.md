# OpenReserve

> Plataforma para la gestión y reserva de salas de reuniones, desarrollada con una arquitectura moderna basada en Node.js, TypeScript, Express y PostgreSQL.

![Node.js](https://img.shields.io/badge/Node.js-22.x-339933?logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.x-000000?logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## 📖 Descripción
**OpenReserve** es una plataforma moderna para la gestión y reserva de salas de reuniones. Está diseñada para facilitar a los usuarios la búsqueda, reserva y administración de espacios de trabajo colaborativos, evitando conflictos de horarios y optimizando el uso de las instalaciones. 

Actualmente el proyecto incluye una API REST completamente funcional. El proyecto incluye una API REST completa y un frontend en React con inicio de sesión, panel de control, gestión de reservas y vista de calendario.

## 🎯 Objetivo

OpenReserve nace con el objetivo de ofrecer una solución sencilla y escalable para la gestión de salas de reuniones, aplicando buenas prácticas de desarrollo backend como arquitectura en capas, validación robusta, documentación automática, testing y contenedorización con Docker.

## ✨ Características

- 🔐 Autenticación y autorización mediante JSON Web Tokens (JWT).
- 👥 Gestión de usuarios con control de acceso basado en roles.
- 🏢 Gestión completa de salas de reuniones.
- 📅 Gestión de reservas con validación para evitar conflictos de horarios.
- ✅ Validación de datos mediante Zod.
- 📄 Documentación interactiva de la API con Swagger.
- 📦 Contenedorización mediante Docker y Docker Compose.
- 📖 Arquitectura en capas para facilitar el mantenimiento y la escalabilidad.
- 📅 Frontend con dashboard, reservas y calendario.

## 🛠️ Tecnologías
El proyecto utiliza un stack tecnológico moderno y escalable:

### Backend (`/openreserve-api`)
- **Core**: Node.js, TypeScript, Express
- **Base de Datos**: PostgreSQL, Prisma ORM
- **Seguridad**: JWT, bcrypt
- **Validación**: Zod
- **Documentación**: Swagger UI
- **Testing**: Vitest, Supertest

### Frontend (`/openreserve-web`)
- **Core**: React 19, TypeScript, Vite
- **UI**: Tailwind CSS 4, shadcn/ui
- **Formularios**: React Hook Form
- **Calendario**: FullCalendar
- **Comunicación con la API**: Axios

## ✅ Calidad
- Más de 120 tests con Vitest y Supertest en la API.
- CI con GitHub Actions: lint, build, tests y construcción de la imagen Docker.

## 📂 Estructura del proyecto
El repositorio está dividido en directorios separados para cada componente principal:

```text
OpenReserve/
├── openreserve-api/        # Código fuente del Backend (API REST)
└── openreserve-web/        # Código fuente del Frontend
```

## 🚀 Cómo ejecutar el proyecto

Clona el repositorio:

```bash
git clone https://github.com/ArtraXer/OpenReserve.git
cd OpenReserve
```

Después consulta la documentación específica de cada componente para conocer los pasos de instalación y ejecución.

## 📚 Documentación
Puedes encontrar información técnica exhaustiva sobre la configuración, arquitectura y uso en los siguientes enlaces:

- 🔗 **[Guía y Documentación del Backend (API)](./openreserve-api/README.md)**

## 📄 Licencia

Este proyecto se distribuye bajo la licencia **MIT**.

Consulta el archivo [LICENSE](./LICENSE) para obtener más información.
