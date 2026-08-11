# API-NodeJS

API REST desarrollada con Node.js, Express, Sequelize y PostgreSQL (Neon), con autenticación JWT e integración de pagos con Stripe. Proyecto de la clase de Desarrollo Web — UMG.

## Tecnologías

- Node.js + Express
- Sequelize + PostgreSQL (Neon)
- JWT (jsonwebtoken) para autenticación
- bcryptjs para hash de contraseñas
- Joi para validación de datos
- Stripe para procesamiento de pagos
- dotenv para variables de entorno

## Cómo correr el proyecto en modo desarrollo

1. Clona el repositorio e instala las dependencias:
```bash
   git clone https://github.com/cuch009/API-NodeJS.git
   cd API-NodeJS
   npm install
```

2. Crea un archivo `.env.development` en la raíz del proyecto con el siguiente formato (no se incluye en el repositorio por seguridad):
```
   NODE_ENV=development
   PORT=8081
   DB_HOST=tu_host_de_neon
   DB_USER=tu_usuario
   DB_PASSWORD=tu_password
   DB_NAME=tu_base_de_datos
   DB_DIALECT=postgres
   DB_SSL=true
   JWT_SECRET=un_secreto_para_desarrollo
   JWT_EXPIRES_IN=1h
   STRIPE_SECRET_KEY=sk_test_tu_clave
   STRIPE_WEBHOOK_SECRET=whsec_tu_secreto_local
```

3. Corre el servidor en modo desarrollo:

   En Windows (PowerShell):
```powershell
   $env:NODE_ENV="development"; node server.js
```

   En macOS/Linux:
```bash
   NODE_ENV=development node server.js
```

   El servidor arrancará en `http://localhost:8081` y mostrará:
```
   Server is running on port 8081 [ambiente: development].
```

4. (Opcional) Para probar el webhook de Stripe localmente, usa la Stripe CLI:
```bash
   stripe listen --forward-to localhost:8081/api/pago/webhook
```

## Cómo correr el proyecto en modo producción

```bash
NODE_ENV=production node server.js
```

En producción (Render), este proyecto usa el script `npm start`, que ejecuta `node server.js`, tomando `NODE_ENV=production` desde las variables de entorno configuradas en el dashboard de Render.

## Despliegue

- **URL pública:** https://api-nodejs-aukv.onrender.com
- **Repositorio:** https://github.com/cuch009/API-NodeJS

### Variables de entorno configuradas en Render

`NODE_ENV`, `PORT` (asignado automáticamente por Render), `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_DIALECT`, `DB_SSL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`.

### Webhook de Stripe

⚠️ **Importante:** el webhook de Stripe en producción está configurado directamente desde el **Dashboard de Stripe** (Developers → Webhooks / Destinos de eventos), apuntando a:
```
https://api-nodejs-aukv.onrender.com/api/pago/webhook
```
**No** se usa `stripe listen` en producción — esa herramienta es únicamente para pruebas locales. El `STRIPE_WEBHOOK_SECRET` de producción es distinto al que genera `stripe listen` en desarrollo, ya que cada endpoint registrado en Stripe tiene su propio signing secret.

## Endpoints disponibles

### Autenticación (`/api/auth`)

| Método | Endpoint | Descripción | Requiere token |
|--------|----------|-------------|-----------------|
| POST | `/api/auth/signup` | Registra un nuevo usuario | No |
| POST | `/api/auth/signin` | Inicia sesión y devuelve un `accessToken` | No |

### Clientes (`/api/customer`)

| Método | Endpoint | Descripción | Requiere token |
|--------|----------|-------------|-----------------|
| POST | `/api/customer/create/` | Crea un nuevo cliente | ✅ Sí |
| GET | `/api/customer/` | Lista todos los clientes | No |
| GET | `/api/customer/status` | Lista clientes activos | No |
| GET | `/api/customer/:id` | Obtiene un cliente por id | No |
| PUT | `/api/customer/update/:id` | Actualiza un cliente | ✅ Sí |
| DELETE | `/api/customer/delete/:id` | Elimina un cliente | ✅ Sí |
| DELETE | `/api/customer/delete/` | Elimina todos los clientes | ✅ Sí |

### Productos (`/api/producto`)

| Método | Endpoint | Descripción | Requiere token |
|--------|----------|-------------|-----------------|
| POST | `/api/producto/create/` | Crea un nuevo producto | No |
| GET | `/api/producto/` | Lista todos los productos | No |
| GET | `/api/producto/status` | Lista productos activos | No |
| GET | `/api/producto/:id` | Obtiene un producto por id | No |
| PUT | `/api/producto/update/:id` | Actualiza un producto | No |
| DELETE | `/api/producto/delete/:id` | Elimina un producto | No |
| DELETE | `/api/producto/delete/` | Elimina todos los productos | No |

### Proveedores (`/api/proveedor`)

| Método | Endpoint | Descripción | Requiere token |
|--------|----------|-------------|-----------------|
| POST | `/api/proveedor/create/` | Crea un nuevo proveedor | No |
| GET | `/api/proveedor/` | Lista todos los proveedores | No |
| GET | `/api/proveedor/status` | Lista proveedores activos | No |
| GET | `/api/proveedor/:id` | Obtiene un proveedor por id | No |
| PUT | `/api/proveedor/update/:id` | Actualiza un proveedor | No |
| DELETE | `/api/proveedor/delete/:id` | Elimina un proveedor | No |
| DELETE | `/api/proveedor/delete/` | Elimina todos los proveedores | No |

### Tutoriales (`/api/tutorial`)

| Método | Endpoint | Descripción | Requiere token |
|--------|----------|-------------|-----------------|
| POST | `/api/tutorial/create/` | Crea un nuevo tutorial | No |
| GET | `/api/tutorial/` | Lista todos los tutoriales | No |
| GET | `/api/tutorial/status` | Lista tutoriales publicados | No |
| GET | `/api/tutorial/:id` | Obtiene un tutorial por id | No |
| PUT | `/api/tutorial/update/:id` | Actualiza un tutorial | No |
| DELETE | `/api/tutorial/delete/:id` | Elimina un tutorial | No |
| DELETE | `/api/tutorial/delete/` | Elimina todos los tutoriales | No |

### Pagos (`/api/pago`)

| Método | Endpoint | Descripción | Requiere token |
|--------|----------|-------------|-----------------|
| POST | `/api/pago/crear-sesion` | Crea una sesión de pago (Stripe Checkout) | No |
| POST | `/api/pago/webhook` | Recibe eventos de Stripe (uso exclusivo de Stripe) | No |

## Autenticación

Las rutas protegidas requieren un header `Authorization` con el token obtenido en `/api/auth/signin`:

```
Authorization: Bearer <accessToken>
```

Si el token falta, responde `403`. Si el token es inválido o expiró, responde `401`.