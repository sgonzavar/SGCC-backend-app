# SGCC — Endpoints disponibles

Base URL: `http://localhost:3000`

Los endpoints protegidos requieren el header:
```
Authorization: Bearer <accessToken>
```

---

## Autenticación — `/auth`

### POST /auth/register
Registra un nuevo usuario en el sistema.

**Acceso:** Público

**Body:**
```json
{
  "email": "doctor@sgcc.com",
  "password": "password123",
  "firstName": "Juan",
  "lastName": "Pérez",
  "role": "DOCTOR"
}
```

| Campo | Tipo | Requerido | Descripción |
|---|---|---|---|
| `email` | string | Si | Email válido y único |
| `password` | string | Si | Mínimo 8 caracteres |
| `firstName` | string | Si | Nombre |
| `lastName` | string | Si | Apellido |
| `role` | `DOCTOR` \| `ADMIN` | No | Default: `DOCTOR` |

**Respuesta exitosa — 201:**
```json
{
  "id": "uuid",
  "email": "doctor@sgcc.com",
  "firstName": "Juan",
  "lastName": "Pérez",
  "role": "DOCTOR",
  "createdAt": "2026-04-05T00:00:00.000Z"
}
```

**Errores:**
| Código | Motivo |
|---|---|
| 400 | Datos inválidos o campos faltantes |
| 409 | El email ya está registrado |

---

### POST /auth/login
Inicia sesión y obtiene el access token JWT.

**Acceso:** Público

**Body:**
```json
{
  "email": "doctor@sgcc.com",
  "password": "password123"
}
```

**Respuesta exitosa — 200:**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "tokenType": "Bearer",
  "expiresIn": "24h",
  "user": {
    "id": "uuid",
    "email": "doctor@sgcc.com",
    "firstName": "Juan",
    "lastName": "Pérez",
    "role": "DOCTOR"
  }
}
```

**Errores:**
| Código | Motivo |
|---|---|
| 400 | Datos inválidos |
| 401 | Credenciales inválidas |

**Ejemplo curl:**
```bash
curl -s -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"doctor@sgcc.com","password":"password123"}' \
  | jq .
```

---

## Exámenes clínicos — `/exams`

> Todos los endpoints de este módulo requieren autenticación JWT.
> El `registeredByUserId` se extrae automáticamente del token — no se envía en el body.

---

### POST /exams
Registra un nuevo examen clínico. Evalúa automáticamente si el valor supera los umbrales configurados.

**Acceso:** Autenticado (DOCTOR o ADMIN)

**Headers:**
```
Authorization: Bearer <accessToken>
Content-Type: application/json
```

**Body:**
```json
{
  "patientId": "uuid-del-paciente",
  "diagnosisId": "uuid-del-diagnostico",
  "disease": "DIABETES",
  "parameterName": "glucosa",
  "value": 145,
  "unit": "mg/dL",
  "examDate": "2026-04-05T10:00:00.000Z"
}
```

| Campo | Tipo | Requerido | Descripción |
|---|---|---|---|
| `patientId` | UUID v4 | Si | ID del paciente |
| `diagnosisId` | UUID v4 | Si | ID del diagnóstico |
| `disease` | `DIABETES` \| `HYPERTENSION` | Si | Enfermedad asociada |
| `parameterName` | string | Si | Nombre del parámetro (`glucosa`, `hba1c`, `sistolica`, `diastolica`) |
| `value` | number >= 0 | Si | Valor medido |
| `unit` | string | Si | Unidad de medida (`mg/dL`, `mmHg`, `%`) |
| `examDate` | ISO 8601 | No | Fecha del examen. Default: fecha actual |

**Respuesta exitosa — 201:**
```json
{
  "id": "uuid",
  "patientId": "uuid-del-paciente",
  "diagnosisId": "uuid-del-diagnostico",
  "disease": "DIABETES",
  "parameterName": "glucosa",
  "value": 145,
  "unit": "mg/dL",
  "examDate": "2026-04-05T10:00:00.000Z",
  "isOutOfRange": true,
  "registeredByUserId": "uuid-del-medico",
  "createdAt": "2026-04-05T21:37:57.570Z"
}
```

**Umbrales configurados (SimpleThresholdEvaluator):**

| Parámetro | Rango normal | Rango crítico | Unidad |
|---|---|---|---|
| `glucosa` | 70 – 100 | < 50 o > 200 | mg/dL |
| `hba1c` | 4.0 – 5.6 | < 0 o > 9.0 | % |
| `sistolica` | 90 – 120 | < 80 o > 180 | mmHg |
| `diastolica` | 60 – 80 | < 50 o > 120 | mmHg |

- Dentro del rango normal → `isOutOfRange: false`
- Fuera del rango normal pero dentro del crítico → `isOutOfRange: true` (severidad MEDIUM)
- Fuera del rango crítico → `isOutOfRange: true` (severidad HIGH, emite evento de dominio)

**Errores:**
| Código | Motivo |
|---|---|
| 400 | Datos inválidos (UUID mal formado, value negativo, etc.) |
| 401 | Token ausente o inválido |

**Ejemplo curl:**
```bash
TOKEN="tu-access-token"
PATIENT_ID=$(node -e "console.log(require('crypto').randomUUID())")
DIAGNOSIS_ID=$(node -e "console.log(require('crypto').randomUUID())")

curl -s -X POST http://localhost:3000/exams \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"patientId\": \"$PATIENT_ID\",
    \"diagnosisId\": \"$DIAGNOSIS_ID\",
    \"disease\": \"DIABETES\",
    \"parameterName\": \"glucosa\",
    \"value\": 145,
    \"unit\": \"mg/dL\"
  }" | jq .
```

---

### GET /exams/patient/:patientId
Retorna todos los exámenes de un paciente, ordenados por fecha descendente.

**Acceso:** Autenticado

**Parámetros de ruta:**
| Parámetro | Tipo | Descripción |
|---|---|---|
| `patientId` | UUID v4 | ID del paciente |

**Respuesta exitosa — 200:**
```json
[
  {
    "id": "uuid",
    "patientId": "uuid",
    "diagnosisId": "uuid",
    "disease": "DIABETES",
    "parameterName": "glucosa",
    "value": 145,
    "unit": "mg/dL",
    "examDate": "2026-04-05T10:00:00.000Z",
    "isOutOfRange": true,
    "registeredByUserId": "uuid",
    "createdAt": "2026-04-05T21:37:57.570Z"
  }
]
```

**Ejemplo curl:**
```bash
curl -s http://localhost:3000/exams/patient/$PATIENT_ID \
  -H "Authorization: Bearer $TOKEN" \
  | jq '[.[] | {parameterName, value, isOutOfRange}]'
```

---

### GET /exams/:id
Retorna un examen específico por su ID.

**Acceso:** Autenticado

**Parámetros de ruta:**
| Parámetro | Tipo | Descripción |
|---|---|---|
| `id` | UUID v4 | ID del examen |

**Respuesta exitosa — 200:** mismo shape que el registro.

**Errores:**
| Código | Motivo |
|---|---|
| 401 | Token ausente o inválido |
| 404 | Examen no encontrado |

**Ejemplo curl:**
```bash
EXAM_ID="uuid-del-examen"

curl -s http://localhost:3000/exams/$EXAM_ID \
  -H "Authorization: Bearer $TOKEN" \
  | jq .
```

---

## Flujo completo de prueba

```bash
# 1. Registrar usuario
curl -s -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"doctor@sgcc.com","password":"password123","firstName":"Juan","lastName":"Pérez"}' \
  | jq .

# 2. Login y guardar token
TOKEN=$(curl -s -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"doctor@sgcc.com","password":"password123"}' \
  | jq -r .accessToken)

# 3. Generar UUIDs de prueba
PATIENT_ID=$(node -e "console.log(require('crypto').randomUUID())")
DIAGNOSIS_ID=$(node -e "console.log(require('crypto').randomUUID())")

# 4. Registrar examen normal
curl -s -X POST http://localhost:3000/exams \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"patientId\":\"$PATIENT_ID\",\"diagnosisId\":\"$DIAGNOSIS_ID\",\"disease\":\"DIABETES\",\"parameterName\":\"glucosa\",\"value\":85,\"unit\":\"mg/dL\"}" \
  | jq '{value, isOutOfRange}'

# 5. Registrar examen fuera de rango
curl -s -X POST http://localhost:3000/exams \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"patientId\":\"$PATIENT_ID\",\"diagnosisId\":\"$DIAGNOSIS_ID\",\"disease\":\"DIABETES\",\"parameterName\":\"glucosa\",\"value\":210,\"unit\":\"mg/dL\"}" \
  | jq '{value, isOutOfRange}'

# 6. Listar exámenes del paciente
curl -s http://localhost:3000/exams/patient/$PATIENT_ID \
  -H "Authorization: Bearer $TOKEN" \
  | jq '[.[] | {parameterName, value, isOutOfRange}]'
```
