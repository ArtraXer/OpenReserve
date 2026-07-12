import swaggerJSDoc from 'swagger-jsdoc';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'OpenReserve API',
      version: '1.0.0',
      description: 'API para la gestión y reserva de salas en la plataforma OpenReserve.',
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT ?? 3000}/api/v1`,
        description: 'Servidor de Desarrollo',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Introduce el token JWT en el formato: Bearer <token>',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid', example: '123e4567-e89b-12d3-a456-426614174000' },
            name: { type: 'string', example: 'Juan Pérez' },
            email: { type: 'string', format: 'email', example: 'juan.perez@example.com' },
            role: { type: 'string', enum: ['USER', 'ADMIN'], example: 'USER' },
            createdAt: { type: 'string', format: 'date-time', example: '2026-07-09T00:59:00.000Z' },
            updatedAt: { type: 'string', format: 'date-time', example: '2026-07-09T00:59:00.000Z' },
          },
        },
        SafeUser: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid', example: '123e4567-e89b-12d3-a456-426614174000' },
            name: { type: 'string', example: 'Juan Pérez' },
            email: { type: 'string', format: 'email', example: 'juan.perez@example.com' },
            role: { type: 'string', enum: ['USER', 'ADMIN'], example: 'USER' },
            createdAt: { type: 'string', format: 'date-time', example: '2026-07-09T00:59:00.000Z' },
            updatedAt: { type: 'string', format: 'date-time', example: '2026-07-09T00:59:00.000Z' },
          },
        },
        Room: {
          type: 'object',
          required: ['id', 'name', 'capacity', 'location', 'createdAt', 'updatedAt'],
          properties: {
            id: { type: 'string', format: 'uuid', example: 'd0b8f36c-9ff4-4fa0-8f92-563b067d268d' },
            name: { type: 'string', example: 'Sala de Conferencias A' },
            capacity: { type: 'integer', example: 12 },
            location: { type: 'string', example: 'Piso 2, Oficina 204' },
            createdAt: { type: 'string', format: 'date-time', example: '2026-07-09T00:59:00.000Z' },
            updatedAt: { type: 'string', format: 'date-time', example: '2026-07-09T00:59:00.000Z' },
          },
        },
        Reservation: {
          type: 'object',
          required: ['id', 'userId', 'roomId', 'startTime', 'endTime', 'status', 'createdAt', 'updatedAt'],
          properties: {
            id: { type: 'string', format: 'uuid', example: '7d5ef0a5-a3d8-4f74-8b65-9856a907297e' },
            userId: { type: 'string', format: 'uuid', example: '123e4567-e89b-12d3-a456-426614174000' },
            roomId: { type: 'string', format: 'uuid', example: 'd0b8f36c-9ff4-4fa0-8f92-563b067d268d' },
            startTime: { type: 'string', format: 'date-time', example: '2026-07-10T09:00:00.000Z' },
            endTime: { type: 'string', format: 'date-time', example: '2026-07-10T11:00:00.000Z' },
            status: { type: 'string', enum: ['PENDING', 'CONFIRMED', 'CANCELLED'], example: 'PENDING' },
            createdAt: { type: 'string', format: 'date-time', example: '2026-07-09T00:59:00.000Z' },
            updatedAt: { type: 'string', format: 'date-time', example: '2026-07-09T00:59:00.000Z' },
            room: { $ref: '#/components/schemas/Room' },
            user: { $ref: '#/components/schemas/SafeUser' },
          },
        },
        RegisterInput: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', minLength: 2, maxLength: 100, example: 'Juan Pérez' },
            email: { type: 'string', format: 'email', example: 'juan.perez@example.com' },
            password: { type: 'string', minLength: 8, example: 'Password123' },
          },
        },
        LoginInput: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email', example: 'juan.perez@example.com' },
            password: { type: 'string', example: 'Password123' },
          },
        },
        CreateRoomInput: {
          type: 'object',
          required: ['name', 'capacity', 'location'],
          properties: {
            name: { type: 'string', minLength: 2, maxLength: 100, example: 'Sala de Reuniones B' },
            capacity: { type: 'integer', minimum: 1, example: 8 },
            location: { type: 'string', minLength: 2, maxLength: 100, example: 'Piso 1, Ala Oeste' },
          },
        },
        UpdateRoomInput: {
          type: 'object',
          properties: {
            name: { type: 'string', minLength: 2, maxLength: 100, example: 'Sala de Reuniones B Modificada' },
            capacity: { type: 'integer', minimum: 1, example: 10 },
            location: { type: 'string', minLength: 2, maxLength: 100, example: 'Piso 1, Ala Este' },
          },
        },
        CreateReservationInput: {
          type: 'object',
          required: ['roomId', 'startTime', 'endTime'],
          properties: {
            roomId: { type: 'string', format: 'uuid', example: 'd0b8f36c-9ff4-4fa0-8f92-563b067d268d' },
            startTime: { type: 'string', format: 'date-time', example: '2026-07-10T14:00:00.000Z' },
            endTime: { type: 'string', format: 'date-time', example: '2026-07-10T16:00:00.000Z' },
          },
        },
        UpdateReservationInput: {
          type: 'object',
          properties: {
            roomId: { type: 'string', format: 'uuid', example: 'd0b8f36c-9ff4-4fa0-8f92-563b067d268d' },
            startTime: { type: 'string', format: 'date-time', example: '2026-07-10T15:00:00.000Z' },
            endTime: { type: 'string', format: 'date-time', example: '2026-07-10T17:00:00.000Z' },
          },
        },
        StandardError: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Mensaje de error descriptivo.' },
          },
        },
        Pagination: {
          type: 'object',
          properties: {
            page: { type: 'integer', example: 1 },
            limit: { type: 'integer', example: 10 },
            total: { type: 'integer', example: 25 },
            totalPages: { type: 'integer', example: 3 },
            hasNextPage: { type: 'boolean', example: true },
            hasPrevPage: { type: 'boolean', example: false },
          },
        },
        ValidationError: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Petición de validación fallada.' },
            errors: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  field: { type: 'string', example: 'email' },
                  message: { type: 'string', example: 'Ingresa un email válido' },
                },
              },
            },
          },
        },
      },
    },
    paths: {
      '/auth/register': {
        post: {
          summary: 'Registrar un nuevo usuario',
          tags: ['Auth'],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/RegisterInput' },
              },
            },
          },
          responses: {
            201: {
              description: 'Usuario registrado exitosamente.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Usuario registrado con éxito.' },
                      data: { $ref: '#/components/schemas/SafeUser' },
                    },
                  },
                },
              },
            },
            400: {
              description: 'Error de validación.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ValidationError' },
                },
              },
            },
            409: {
              description: 'El correo electrónico ya está registrado.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
          },
        },
      },
      '/auth/login': {
        post: {
          summary: 'Iniciar sesión',
          tags: ['Auth'],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/LoginInput' },
              },
            },
          },
          responses: {
            200: {
              description: 'Sesión iniciada correctamente.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Inicio de sesión exitoso.' },
                      data: {
                        type: 'object',
                        properties: {
                          user: { $ref: '#/components/schemas/SafeUser' },
                          token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
                        },
                      },
                    },
                  },
                },
              },
            },
            400: {
              description: 'Error de validación.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ValidationError' },
                },
              },
            },
            401: {
              description: 'Credenciales inválidas.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
          },
        },
      },
      '/auth/me': {
        get: {
          summary: 'Obtener el perfil del usuario autenticado',
          tags: ['Auth'],
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: 'Perfil obtenido con éxito.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Perfil obtenido con éxito.' },
                      data: { $ref: '#/components/schemas/SafeUser' },
                    },
                  },
                },
              },
            },
            401: {
              description: 'No autorizado.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
          },
        },
      },
      '/rooms': {
        get: {
          summary: 'Obtener todas las salas',
          tags: ['Rooms'],
          parameters: [
            { in: 'query', name: 'page', schema: { type: 'integer', default: 1 }, description: 'Número de página' },
            { in: 'query', name: 'limit', schema: { type: 'integer', default: 10, maximum: 100 }, description: 'Límite de resultados por página' },
            { in: 'query', name: 'name', schema: { type: 'string' }, description: 'Filtrar por nombre' },
            { in: 'query', name: 'location', schema: { type: 'string' }, description: 'Filtrar por ubicación' },
            { in: 'query', name: 'capacity', schema: { type: 'integer' }, description: 'Filtrar por capacidad mínima' },
            { in: 'query', name: 'sortBy', schema: { type: 'string', enum: ['name', 'capacity', 'createdAt', 'updatedAt'], default: 'createdAt' }, description: 'Campo por el cual ordenar' },
            { in: 'query', name: 'order', schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' }, description: 'Orden (asc o desc)' }
          ],
          responses: {
            200: {
              description: 'Salas obtenidas con éxito.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Salas obtenidas con éxito.' },
                      data: {
                        type: 'array',
                        items: { $ref: '#/components/schemas/Room' },
                      },
                      pagination: { $ref: '#/components/schemas/Pagination' },
                    },
                  },
                },
              },
            },
          },
        },
        post: {
          summary: 'Crear una nueva sala (ADMIN)',
          tags: ['Rooms'],
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/CreateRoomInput' },
              },
            },
          },
          responses: {
            201: {
              description: 'Sala creada con éxito.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Sala creada con éxito.' },
                      data: { $ref: '#/components/schemas/Room' },
                    },
                  },
                },
              },
            },
            400: {
              description: 'Error de validación.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ValidationError' },
                },
              },
            },
            401: {
              description: 'No autorizado.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            403: {
              description: 'Prohibido.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            409: {
              description: 'Nombre de la sala ya existe.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
          },
        },
      },
      '/rooms/{id}': {
        get: {
          summary: 'Obtener una sala por ID',
          tags: ['Rooms'],
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: { type: 'string', format: 'uuid' },
              description: 'ID de la sala',
            },
          ],
          responses: {
            200: {
              description: 'Sala obtenida con éxito.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Sala obtenida con éxito.' },
                      data: { $ref: '#/components/schemas/Room' },
                    },
                  },
                },
              },
            },
            400: {
              description: 'ID no válido.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ValidationError' },
                },
              },
            },
            404: {
              description: 'Sala no encontrada.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
          },
        },
        patch: {
          summary: 'Actualizar una sala (ADMIN)',
          tags: ['Rooms'],
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: { type: 'string', format: 'uuid' },
              description: 'ID de la sala',
            },
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/UpdateRoomInput' },
              },
            },
          },
          responses: {
            200: {
              description: 'Sala actualizada con éxito.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Sala actualizada con éxito.' },
                      data: { $ref: '#/components/schemas/Room' },
                    },
                  },
                },
              },
            },
            400: {
              description: 'Datos inválidos.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ValidationError' },
                },
              },
            },
            401: {
              description: 'No autorizado.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            403: {
              description: 'Prohibido.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            404: {
              description: 'Sala no encontrada.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
          },
        },
        delete: {
          summary: 'Eliminar una sala (ADMIN)',
          tags: ['Rooms'],
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: { type: 'string', format: 'uuid' },
              description: 'ID de la sala',
            },
          ],
          responses: {
            200: {
              description: 'Sala eliminada con éxito.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Sala eliminada con éxito.' },
                      data: { $ref: '#/components/schemas/Room' },
                    },
                  },
                },
              },
            },
            400: {
              description: 'ID no válido.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ValidationError' },
                },
              },
            },
            401: {
              description: 'No autorizado.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            403: {
              description: 'Prohibido.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            404: {
              description: 'Sala no encontrada.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
          },
        },
      },
      '/reservations': {
        get: {
          summary: 'Obtener todas las reservas (ADMIN)',
          tags: ['Reservations'],
          security: [{ bearerAuth: [] }],
          parameters: [
            { in: 'query', name: 'page', schema: { type: 'integer', default: 1 }, description: 'Número de página' },
            { in: 'query', name: 'limit', schema: { type: 'integer', default: 10, maximum: 100 }, description: 'Límite de resultados por página' },
            { in: 'query', name: 'status', schema: { type: 'string', enum: ['PENDING', 'CONFIRMED', 'CANCELLED'] }, description: 'Filtrar por estado' },
            { in: 'query', name: 'roomId', schema: { type: 'string', format: 'uuid' }, description: 'Filtrar por ID de sala' },
            { in: 'query', name: 'userId', schema: { type: 'string', format: 'uuid' }, description: 'Filtrar por ID de usuario' },
            { in: 'query', name: 'startTime', schema: { type: 'string', format: 'date-time' }, description: 'Filtrar por fecha y hora de inicio' },
            { in: 'query', name: 'endTime', schema: { type: 'string', format: 'date-time' }, description: 'Filtrar por fecha y hora de fin' },
            { in: 'query', name: 'sortBy', schema: { type: 'string', enum: ['status', 'startTime', 'endTime', 'createdAt', 'updatedAt'], default: 'createdAt' }, description: 'Campo por el cual ordenar' },
            { in: 'query', name: 'order', schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' }, description: 'Orden (asc o desc)' }
          ],
          responses: {
            200: {
              description: 'Reservas obtenidas con éxito.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Reservas obtenidas con éxito.' },
                      data: {
                        type: 'array',
                        items: { $ref: '#/components/schemas/Reservation' },
                      },
                      pagination: { $ref: '#/components/schemas/Pagination' },
                    },
                  },
                },
              },
            },
            401: {
              description: 'No autorizado.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            403: {
              description: 'Prohibido.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
          },
        },
        post: {
          summary: 'Crear una reserva',
          tags: ['Reservations'],
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/CreateReservationInput' },
              },
            },
          },
          responses: {
            201: {
              description: 'Reserva creada con éxito.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Reserva creada con éxito.' },
                      data: { $ref: '#/components/schemas/Reservation' },
                    },
                  },
                },
              },
            },
            400: {
              description: 'Error de validación (por ejemplo, superposición de horario o duración mayor a 24 horas).',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ValidationError' },
                },
              },
            },
            401: {
              description: 'No autorizado.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
          },
        },
      },
      '/reservations/me': {
        get: {
          summary: 'Obtener mis reservas',
          tags: ['Reservations'],
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: 'Mis reservas obtenidas con éxito.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Reservas obtenidas con éxito.' },
                      data: {
                        type: 'array',
                        items: { $ref: '#/components/schemas/Reservation' },
                      },
                    },
                  },
                },
              },
            },
            401: {
              description: 'No autorizado.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
          },
        },
      },
      '/reservations/{id}': {
        get: {
          summary: 'Obtener una reserva por ID',
          tags: ['Reservations'],
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: { type: 'string', format: 'uuid' },
              description: 'ID de la reserva',
            },
          ],
          responses: {
            200: {
              description: 'Reserva obtenida con éxito.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Reserva obtenida con éxito.' },
                      data: { $ref: '#/components/schemas/Reservation' },
                    },
                  },
                },
              },
            },
            400: {
              description: 'ID no válido.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ValidationError' },
                },
              },
            },
            401: {
              description: 'No autorizado.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            403: {
              description: 'Prohibido (no eres el dueño ni ADMIN).',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            404: {
              description: 'Reserva no encontrada.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
          },
        },
        patch: {
          summary: 'Actualizar una reserva',
          tags: ['Reservations'],
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: { type: 'string', format: 'uuid' },
              description: 'ID de la reserva',
            },
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/UpdateReservationInput' },
              },
            },
          },
          responses: {
            200: {
              description: 'Reserva actualizada con éxito.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Reserva actualizada con éxito.' },
                      data: { $ref: '#/components/schemas/Reservation' },
                    },
                  },
                },
              },
            },
            400: {
              description: 'Datos inválidos o conflicto de horario.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ValidationError' },
                },
              },
            },
            401: {
              description: 'No autorizado.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            403: {
              description: 'Prohibido.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            404: {
              description: 'Reserva no encontrada.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
          },
        },
      },
      '/reservations/{id}/cancel': {
        patch: {
          summary: 'Cancelar una reserva',
          tags: ['Reservations'],
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: { type: 'string', format: 'uuid' },
              description: 'ID de la reserva',
            },
          ],
          responses: {
            200: {
              description: 'Reserva cancelada con éxito.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Reserva cancelada con éxito.' },
                      data: { $ref: '#/components/schemas/Reservation' },
                    },
                  },
                },
              },
            },
            400: {
              description: 'ID no válido.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ValidationError' },
                },
              },
            },
            401: {
              description: 'No autorizado.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            403: {
              description: 'Prohibido.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            404: {
              description: 'Reserva no encontrada.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
          },
        },
      },
      '/reservations/{id}/confirm': {
        patch: {
          summary: 'Confirmar una reserva (ADMIN)',
          tags: ['Reservations'],
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: { type: 'string', format: 'uuid' },
              description: 'ID de la reserva',
            },
          ],
          responses: {
            200: {
              description: 'Reserva confirmada con éxito.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean', example: true },
                      message: { type: 'string', example: 'Reserva confirmada con éxito.' },
                      data: { $ref: '#/components/schemas/Reservation' },
                    },
                  },
                },
              },
            },
            400: {
              description: 'ID no válido.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/ValidationError' },
                },
              },
            },
            401: {
              description: 'No autorizado.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            403: {
              description: 'Prohibido.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
            404: {
              description: 'Reserva no encontrada.',
              content: {
                'application/json': {
                  schema: { $ref: '#/components/schemas/StandardError' },
                },
              },
            },
          },
        },
      },
      '/health': {
        get: {
          summary: 'Endpoint de salud',
          tags: ['Health'],
          responses: {
            200: {
              description: 'Estado del servidor ok.',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      status: { type: 'string', example: 'ok' },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  apis: [],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
