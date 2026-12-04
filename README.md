# API Ecommerce de Libros (Node.js + Express + Firebase)

API REST para administrar un catálogo de libros de un ecommerce. Proyecto final del curso de Node.js (TalentoTech).

Permite listar, consultar, crear, actualizar y eliminar productos (libros), con autenticación JWT para proteger las operaciones de escritura y persistencia en Firebase Firestore.

## Tecnologías

- **Node.js** (ES Modules)
- **Express** (servidor HTTP y ruteo)
- **Firebase / Firestore** (base de datos en la nube)
- **JSON Web Token (jsonwebtoken)** (autenticación)
- **dotenv** (variables de entorno)
- **cors** (habilita peticiones de origen cruzado)
- **body-parser** (parseo de JSON en el body)

## Estructura del proyecto

```text
.
├── index.js
├── package.json
├── .env.example
└── src/
    ├── controller/
    │   ├── auth.controller.js
    │   └── products.controller.js
    ├── data/
    │   └── data.js                  # Configuración/conexión a Firebase
    ├── middleware/
    │   └── authentication.js        # Middleware JWT
    ├── models/
    │   └── products.model.js        # Acceso a Firestore
    ├── routes/
    │   ├── auth.routes.js
    │   └── products.routes.js
    ├── services/
    │   ├── auth.services.js
    │   └── products.services.js
    └── utils/
        └── token-generator.js
```

Arquitectura por capas: **rutas → controladores → servicios → modelos**.

## Requisitos previos

- Node.js 18+
- pnpm o npm
- Un proyecto de Firebase

## Instalación

```bash
pnpm install
```

o

```bash
npm install
```

## Configuración de entorno

1. Copiá el archivo de ejemplo:

```bash
cp .env.example .env
```

2. Completá los valores en `.env`:

```env
PORT=3000
JWT_SECRET_KEY=tu_clave_secreta

# Credenciales de admin (demo)
ADMIN_EMAIL=admin@prueba.com
ADMIN_PASSWORD=123456789

# Firebase
apiKey=...
authDomain=...
projectId=...
storageBucket=...
messagingSenderId=...
appId=...
```

> Las credenciales de Firebase se obtienen desde la consola de Firebase (Configuración del proyecto > SDK setup).

## Configuración de Firestore

1. Crear un proyecto en [Firebase](https://console.firebase.google.com/).
2. Habilitar **Firestore Database**.
3. Crear una colección llamada `products`.
4. (Opcional) Crear un documento de ejemplo con campos como:

```json
{
  "title": "El nombre del viento",
  "author": "Patrick Rothfuss",
  "isbn": "978-8401352347",
  "category": "Fantasía",
  "price": 25000,
  "stock": 10,
  "description": "Primer libro de la Crónica del Asesino de Reyes.",
  "coverUrl": "https://example.com/cover.jpg",
  "featured": true
}
```

## Ejecución

```bash
# Producción
npm run start

# Desarrollo (watch mode)
npm run dev
```

Servidor por defecto: `http://localhost:3000`

## Credenciales de prueba (login)

```json
{
  "email": "admin@prueba.com",
  "password": "123456789"
}
```

> Estas credenciales son las de demo por defecto. Se pueden cambiar con `ADMIN_EMAIL` y `ADMIN_PASSWORD` en el `.env`.

## Autenticación

Las rutas protegidas requieren un header:

```http
Authorization: Bearer <token>
```

El token se obtiene desde `POST /auth/login`.

## Endpoints

### Auth

| Método | Ruta          | Auth | Descripción                           |
| ------ | ------------- | ---: | ------------------------------------- |
| POST   | `/auth/login` |   No | Inicia sesión y devuelve un token JWT |

**Body (login):**

```json
{
  "email": "admin@prueba.com",
  "password": "123456789"
}
```

**Respuesta exitosa (200):**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Errores:** `400` (faltan credenciales), `401` (credenciales inválidas).

---

### Productos (libros)

| Método | Ruta                   | Auth | Descripción                                   |
| ------ | ---------------------- | ---: | --------------------------------------------- |
| GET    | `/api/products`        |   No | Lista todos los productos                     |
| GET    | `/api/products/:id`    |   No | Obtiene un producto por ID                    |
| GET    | `/api/feature`         |   No | Lista productos destacados (`featured: true`) |
| POST   | `/api/products/create` |   Sí | Crea un producto                              |
| PUT    | `/api/products/:id`    |   Sí | Actualiza un producto                         |
| DELETE | `/api/products/:id`    |   Sí | Elimina un producto                           |

#### GET `/api/products`

Soporta filtros opcionales por query string:

- `category` (ej. `?category=Fantasía`)
- `author` (ej. `?author=Patrick%20Rothfuss`)
- `featured` (`true`/`false`)
- `search` (busca por título o autor, ej. `?search=viento`)

Ejemplo:

```http
GET /api/products?category=Fantasía&featured=true
```

#### GET `/api/products/:id`

```http
GET /api/products/abc123
```

**Respuesta 404:**

```json
{
  "message": "Producto no encontrado"
}
```

#### POST `/api/products/create` (protegido)

**Headers:**

```http
Content-Type: application/json
Authorization: Bearer <token>
```

**Body:**

```json
{
  "title": "El nombre del viento",
  "author": "Patrick Rothfuss",
  "isbn": "978-8401352347",
  "category": "Fantasía",
  "price": 25000,
  "stock": 10,
  "description": "Primer libro de la Crónica del Asesino de Reyes.",
  "coverUrl": "https://example.com/cover.jpg",
  "featured": true
}
```

Campos obligatorios: `title`, `author`, `price`.

**Respuesta exitosa (201):** devuelve el producto creado (incluye `id`).

#### PUT `/api/products/:id` (protegido)

Actualiza campos de un libro existente.

**Body (ejemplo parcial):**

```json
{
  "price": 27000,
  "stock": 8
}
```

**Respuestas:** `200` (actualizado), `400` (sin campos), `404` (no existe).

#### DELETE `/api/products/:id` (protegido)

```http
DELETE /api/products/abc123
Authorization: Bearer <token>
```

**Respuesta exitosa (200):**

```json
{
  "message": "Producto eliminado correctamente",
  "id": "abc123"
}
```

## Manejo de errores

- `400`: petición inválida (body incompleto / datos faltantes).
- `401`: no autenticado (falta token o credenciales inválidas).
- `403`: token inválido o sin permisos.
- `404`: ruta o recurso no encontrado.
- `500`: error interno / fallo de servicio externo.
