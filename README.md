# ADL_desafio_softjobs

## Descripción

Proyecto backend desarrollado con Node.js y Express, que utiliza JSON Web Tokens (JWT) para la autenticación. Permite la gestión de usuarios a través de endpoints para registro, login y consulta protegida.

## Estructura del Proyecto

- **app.js**: Archivo principal que inicializa el servidor.
- **config/db.js**: Configuración y conexión a la base de datos PostgreSQL usando `dotenv` y `pg`.
- **middlewares/auth.middleware.js**: Middleware para la validación del token JWT.
- **models/user.model.js**: Definición del modelo de usuario y funciones para interactuar con la base de datos.
- **routes/user.route.js**: Rutas para operaciones relacionadas con los usuarios.
- **services/user.service.js**: Lógica de negocio para autenticación y registro de usuarios.

## Instalación

1. Clonar el repositorio:
   ```sh
   git clone <URL-del-repositorio>
   ```

2. Instalar las dependencias:
   ```sh
   npm install
   ```

3. Configurar las variables de entorno. Crear un archivo `.env` en la raíz del proyecto con el siguiente contenido de ejemplo:
   ```env
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=softjobs
   DB_PASS=postgres
   DB_PORT=5432
   ```

## Uso

### Levantar el Servidor

- Para modo producción:
   ```sh
   npm start
   ```

- Para modo desarrollo (con nodemon):
   ```sh
   npm run dev
   ```

El servidor se inicia en el puerto **3000**.

### Endpoints

#### GET /

Devuelve un mensaje de bienvenida.

**Ejemplo de respuesta:**
   ```json
   { "message": "Holaa Mundo!!" }
   ```

#### POST /login

Endpoint para autenticar usuarios.

**Body esperado:**
   ```json
   {
     "email": "usuario@example.com",
     "password": "contraseña"
   }
   ```

**Ejemplo de respuesta:**
   ```json
   { "token": "<jwt>" }
   ```

#### POST /usuarios

Registro de nuevos usuarios.

**Body esperado:**
   ```json
   {
     "email": "usuario@example.com",
     "password": "contraseña",
     "rol": "rol-del-usuario",
     "lenguage": "lenguaje"
   }
   ```

**Ejemplo de respuesta:**
   ```json
   { /* datos del usuario sin la contraseña */ }
   ```

#### GET /usuarios

Endpoint protegido que devuelve los datos del usuario autenticado. Es necesario enviar el header:
   ```http
   Authorization: Bearer <token>
   ```

**Ejemplo de respuesta:**
   ```json
   [ { "id": "...", "email": "usuario@example.com" } ]
   ```


## Autor

framirezj
