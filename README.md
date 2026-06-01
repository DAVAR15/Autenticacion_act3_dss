# Autenticacion y autorizacion con NodeJs y JWT

API REST academica para gestionar usuarios, funcionarios, inventarios, estados de equipos, marcas y tipos de equipos usando Node.js, Express, MySQL, JWT, bcrypt y patron DAO.

El proyecto no requiere Front-End para la entrega. Incluye una demo visual opcional en `/demo` para facilitar la exposicion y pruebas.

## Tecnologias

- Node.js
- Express
- MySQL2
- JWT
- bcrypt
- dotenv
- cors
- nodemon
- MySQL en XAMPP

## Arquitectura

```text
src/
├── config/
├── controllers/
├── dao/
├── middlewares/
├── models/
├── routes/
├── services/
├── utils/
app.js
```

La aplicacion separa responsabilidades por capas:

- `routes`: define endpoints y aplica middlewares.
- `middlewares`: valida JWT, roles y creacion inicial de usuarios.
- `controllers`: atiende peticiones HTTP.
- `services`: contiene reglas de negocio, validaciones, bcrypt y JWT.
- `dao`: contiene todo el acceso a MySQL.
- `config`: centraliza la conexion a base de datos.
- `utils`: agrupa validaciones, roles y respuestas seguras.

## Base de datos

Base de datos:

```text
autenticacion_act3dss
```

Script completo:

```text
database/schema.sql
```

Tablas:

- `usuarios`
- `funcionarios`
- `inventarios`
- `estados_equipos`
- `marcas`
- `tipos_equipos`

Credenciales iniciales:

```text
Administrador:
email: admin@act3dss.com
password: 123456

Docente:
email: docente@act3dss.com
password: 123456
```

## Instalacion

1. Iniciar MySQL desde XAMPP.
2. Ejecutar `database/schema.sql` en phpMyAdmin o cliente MySQL.
3. Instalar dependencias:

```bash
npm install
```

En Windows, si PowerShell bloquea `npm`, usar:

```powershell
npm.cmd install
```

4. Ejecutar:

```bash
npm run dev
```

O en Windows:

```powershell
npm.cmd run dev
```

Servidor:

```text
http://localhost:3000
```

Demo visual opcional:

```text
http://localhost:3000/demo
```

## Autenticacion

Login:

```http
POST /api/auth/login
```

Body:

```json
{
  "email": "admin@act3dss.com",
  "password": "123456"
}
```

El JWT generado contiene:

- `id`
- `email`
- `rol`

Expiracion:

```text
8 horas
```

Las rutas protegidas requieren:

```http
Authorization: Bearer TOKEN
```

## Roles

Roles permitidos:

- `administrador`
- `docente`

Permisos:

| Modulo | administrador | docente |
| --- | --- | --- |
| Usuarios | CRUD | Consultar |
| Funcionarios | CRUD | Consultar |
| Inventarios | CRUD | Consultar |
| Estados de equipos | CRUD | Consultar |
| Marcas | CRUD | Consultar |
| Tipos de equipos | CRUD | Consultar |

La regla central de la actividad se cumple asi:

- El administrador crea usuarios, inventarios, estados, marcas y tipos.
- El docente visualiza inventarios.
- Adicionalmente, el docente puede leer tablas relacionadas para interpretar los inventarios.

## Endpoints

### Auth

```http
POST /api/auth/login
```

### Usuarios

```http
GET /api/usuarios
GET /api/usuarios/:id
POST /api/usuarios
PUT /api/usuarios/:id
DELETE /api/usuarios/:id
```

### Funcionarios

```http
GET /api/funcionarios
GET /api/funcionarios/:id
POST /api/funcionarios
PUT /api/funcionarios/:id
DELETE /api/funcionarios/:id
```

### Inventarios

```http
GET /api/inventarios
GET /api/inventarios/:id
POST /api/inventarios
PUT /api/inventarios/:id
DELETE /api/inventarios/:id
```

### Estados de equipos

```http
GET /api/estados-equipos
GET /api/estados-equipos/:id
POST /api/estados-equipos
PUT /api/estados-equipos/:id
DELETE /api/estados-equipos/:id
```

### Marcas

```http
GET /api/marcas
GET /api/marcas/:id
POST /api/marcas
PUT /api/marcas/:id
DELETE /api/marcas/:id
```

### Tipos de equipos

```http
GET /api/tipos-equipos
GET /api/tipos-equipos/:id
POST /api/tipos-equipos
PUT /api/tipos-equipos/:id
DELETE /api/tipos-equipos/:id
```

## Ejemplo crear inventario

```http
POST /api/inventarios
Authorization: Bearer TOKEN_ADMIN
Content-Type: application/json
```

```json
{
  "serial": "SN-LEN-004",
  "descripcion": "Portatil Lenovo ThinkPad",
  "funcionario_id": 1,
  "estado_equipo": "Asignado",
  "ubicacion": "Bloque C - Oficina 302",
  "fecha_asignacion": "2026-05-31"
}
```

## Coleccion Postman

Importar:

```text
postman/Autenticacion_Act3dss.postman_collection.json
```

Flujo recomendado:

1. Ejecutar `Login Administrador`.
2. Copiar el token o dejar que la coleccion lo guarde.
3. Probar consultas y CRUD.
4. Ejecutar `Login Docente`.
5. Verificar que `GET` funciona y que `POST`, `PUT`, `DELETE` responden `403 Forbidden`.

## Seguridad aplicada

- Password encriptada con bcrypt.
- Login por email y password.
- JWT con expiracion de 8 horas.
- Middleware para `Authorization: Bearer TOKEN`.
- Middleware de roles.
- Variables sensibles en `.env`.
- No se devuelven contrasenas en respuestas.
- Validacion de datos antes del acceso DAO.
- Acceso a MySQL concentrado en clases DAO.

## Entregables complementarios

- `docs/prompt-actividad.md`: prompt refinado para documentar o reconstruir la actividad.
- `docs/guion-video.md`: estructura sugerida para el video de YouTube.
- `/demo`: interfaz visual opcional para mostrar autenticacion, roles y consumo de endpoints.
