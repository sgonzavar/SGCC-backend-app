# SGCC — Sistema de Gestión de Casos Clínicos

Backend de la plataforma SGCC, diseñada para médicos que atienden pacientes con enfermedades crónicas (diabetes, hipertensión). Permite registrar pacientes, diagnósticos y exámenes médicos, generar alertas automáticas cuando valores clínicos superan umbrales, programar controles periódicos y generar reportes de evolución.

---

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Runtime | Node.js |
| Framework | NestJS v11 |
| Lenguaje | TypeScript v5 (strict: true) |
| ORM relacional | TypeORM v0.3 + PostgreSQL v16 |
| ODM documental | Mongoose v8 + MongoDB v7 |
| Autenticación | JWT — @nestjs/jwt + @nestjs/passport |
| Validación | class-validator + class-transformer |
| Eventos de dominio | @nestjs/event-emitter |
| Tareas programadas | @nestjs/schedule |
| Documentación | @nestjs/swagger |
| Contenerización | Docker + Docker Compose |
| Testing | Jest |

---

## Arquitectura

Hexagonal (Ports & Adapters). Cada módulo tiene 3 capas internas:

```
módulo/
├── domain/          → Entidades puras, Value Objects, puertos, eventos de dominio.
│                      CERO dependencias externas.
├── application/     → Casos de uso. Orquestan el dominio.
│                      Solo dependen de domain/.
└── infrastructure/  → Controladores REST, repositorios TypeORM/Mongoose,
                       servicios externos. Implementan los puertos del domain/.
```

---

## Estructura del proyecto

```
src/
├── shared/
│   └── domain/
│       ├── base.entity.ts       → Clase abstracta base para todas las entidades
│       └── enums.ts             → Enums compartidos del sistema
├── modules/
│   ├── auth/                    → Autenticación JWT
│   ├── users/                   → Gestión de usuarios (DOCTOR / ADMIN)
│   └── exams/                   → Registro y evaluación de exámenes clínicos
└── app.module.ts
```

---

## Módulos implementados

### Fase 1 — Infraestructura base
- Configuración del proyecto NestJS con TypeScript strict
- Conexión a PostgreSQL (TypeORM) y MongoDB (Mongoose)
- EventEmitterModule y ScheduleModule configurados
- Docker Compose con servicios: `postgres`, `mongo`, `api`
- Variables de entorno via `@nestjs/config`
- ValidationPipe global, CORS habilitado

### Fase 2 — Auth & Users
- Entidad `User` con roles `DOCTOR` y `ADMIN`
- Registro de usuarios con hash bcrypt
- Login con JWT (access token)
- `JwtStrategy` — extrae y valida el token del header
- `JwtAuthGuard` — protege rutas que requieren autenticación
- `RolesGuard` — control de acceso por rol con `@Roles()`
- Puerto `IUserRepository` implementado con TypeORM

### Módulo Exams — Referencia canónica de arquitectura hexagonal
- Entidad `Exam` con evaluación automática de umbrales clínicos
- Strategy Pattern: `IThresholdEvaluationStrategy` → `SimpleThresholdEvaluator`
- Evento de dominio `ExamValueOutOfRangeEvent` emitido cuando un valor es anómalo
- Tres casos de uso: `RegisterExamUseCase`, `ListPatientExamsUseCase`, `GetExamUseCase`
- Todos los endpoints protegidos con `JwtAuthGuard`
- Carpetas `interfaces/` y `mock/` dentro de `infrastructure/` para organización

---

## Requisitos previos

- Node.js 20+
- Docker y Docker Compose

---

## Instalación y ejecución

### 1. Clonar e instalar dependencias

```bash
git clone <repositorio>
cd sgcc-backend-app
npm install
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env
# Editar .env con los valores correspondientes
```

### 3. Levantar bases de datos

```bash
docker-compose up -d postgres mongo
```

### 4. Iniciar la API en modo desarrollo

```bash
npm run start:dev
```

La API estará disponible en `http://localhost:3000`.
TypeORM creará las tablas automáticamente con `synchronize: true`.

### 5. Otros comandos

```bash
npm run build          # Compilar TypeScript
npm run start:prod     # Iniciar en modo producción
npm run test           # Ejecutar tests unitarios
npm run test:e2e       # Ejecutar tests e2e
npm run lint           # Lint del código
```

---

## Variables de entorno

| Variable | Descripción | Ejemplo |
|---|---|---|
| `DB_HOST` | Host de PostgreSQL | `DB_HOST` |
| `DB_PORT` | Puerto de PostgreSQL | `DB_PORT` |
| `DB_NAME` | Nombre de la base de datos | `DB_NAME` |
| `DB_USER` | Usuario de PostgreSQL | `DB_USER` |
| `DB_PASSWORD` | Contraseña de PostgreSQL | `DB_PASSWORD` |
| `MONGODB_URI` | URI de conexión a MongoDB | `MONGODB_URI` |
| `JWT_SECRET` | Clave secreta para firmar JWT | `JWT_SECRET` |
| `JWT_EXPIRES_IN` | Expiración del token | `JWT_EXPIRES_IN` |
| `PORT` | Puerto de la API | `3000` |
| `NODE_ENV` | Entorno de ejecución | `development` |

---

## Documentación de endpoints

Ver [ENDPOINTS.md](./ENDPOINTS.md)

---

## Roles del sistema

| Rol | Permisos |
|---|---|
| `DOCTOR` | Registrar pacientes, exámenes, diagnósticos, ver alertas y reportes |
| `ADMIN` | Todo lo anterior + gestionar usuarios |
