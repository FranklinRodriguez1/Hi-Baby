# Epic HIBABY-01: Desarrollo E-commerce & Landing Page Hi Baby

## Estado de validación
- El proyecto ya cuenta con una base inicial de Next.js funcional.
- Se verificó que el proyecto compila correctamente con: `bun run build`.
- Por lo tanto, la Epic está bien planteada, pero la primera feature ya está parcialmente cubierta por la inicialización base del scaffold.

## Estructura recomendada en Jira

### Epic
- HIBABY-01 — Desarrollo E-commerce & Landing Page Hi Baby

### Features
1. HIBABY-101 — Inicialización base del proyecto
2. HIBABY-102 — Integración de Prisma ORM con MongoDB
3. HIBABY-103 — Seed de catálogo inicial
4. HIBABY-104 — Autenticación y roles de usuario
5. HIBABY-105 — Protección de rutas por rol
6. HIBABY-106 — Landing page y catálogo público
7. HIBABY-107 — Carrito de compras con persistencia
8. HIBABY-108 — Checkout y creación de órdenes
9. HIBABY-109 — CRUD de productos en administración
10. HIBABY-110 — Gestión de pedidos en administración

## Orden lógico recomendado

### HIBABY-101 — Inicialización base del proyecto
- Objetivo: dejar la base técnica lista para el e-commerce.
- Tareas:
  - Crear la app con Next.js + TypeScript + App Router.
  - Definir estructura base de carpetas.
  - Configurar estilos base y paleta visual.
- Notas:
  - En este proyecto, Tailwind 4 se configura principalmente desde `app/globals.css`, por lo que la tarea debe mencionar estilos base y tokens de tema, no depender exclusivamente de `tailwind.config.ts`.

### HIBABY-102 — Integración de Prisma ORM con MongoDB
- Objetivo: conectar la base de datos al proyecto.
- Tareas:
  - Instalar Prisma y cliente.
  - Definir schema con `User`, `Product`, `Order`.
  - Crear singleton de conexión en `lib/prisma.ts`.

### HIBABY-103 — Seed de catálogo inicial
- Objetivo: poblar la base con productos de prueba.
- Tareas:
  - Crear script de seed.
  - Cargar productos iniciales con categorías y precios.
  - Ejecutar con un comando claro.

### HIBABY-104 — Autenticación y roles de usuario
- Objetivo: permitir registro/login y controlar accesos por rol.
- Tareas:
  - Configurar auth con credenciales.
  - Encriptar contraseñas con bcrypt.
  - Inyectar roles `ADMIN` o `CLIENT` en la sesión.

### HIBABY-105 — Protección de rutas por rol
- Objetivo: restringir acceso a zonas privadas.
- Tareas:
  - Crear middleware global.
  - Proteger `/checkout` para usuarios autenticados.
  - Proteger `/admin` para administradores.

### HIBABY-106 — Landing page y catálogo público
- Objetivo: exponer productos al usuario final.
- Tareas:
  - Diseñar Hero Section.
  - Consumir productos desde MongoDB mediante Server Components.
  - Añadir filtros por categoría y meses.

### HIBABY-107 — Carrito de compras con persistencia
- Objetivo: permitir agregar, quitar y modificar cantidades.
- Tareas:
  - Implementar estado global con Zustand.
  - Persistir datos en `localStorage`.
  - Mostrar resumen del carrito.

### HIBABY-108 — Checkout y creación de órdenes
- Objetivo: convertir el carrito en una orden real.
- Tareas:
  - Diseñar la vista `/checkout`.
  - Crear API route para guardar órdenes.
  - Congelar precios en `OrderItem`.

### HIBABY-109 — CRUD de productos en administración
- Objetivo: permitir administrar inventario.
- Tareas:
  - Crear panel en `/admin/products`.
  - Implementar formulario para crear/editar/borrar productos.
  - Manejar atributos en campo `Json`.

### HIBABY-110 — Gestión de pedidos en administración
- Objetivo: controlar el estado de las órdenes.
- Tareas:
  - Crear vista `/admin/orders`.
  - Listar pedidos entrantes.
  - Permitir cambiar estado de envío.

## Recomendaciones para que quede más limpio en Jira
- Mantener una Epic padre y 10 Features hijas.
- Cada Feature debe tener:
  - Resumen claro.
  - Criterios de aceptación.
  - Dependencias explícitas.
  - Etiquetas como `backend`, `frontend`, `auth`, `admin`, `ecommerce`.
- Para tareas muy grandes, dividirlas en subtareas tipo:
  - Backend
  - Frontend
  - QA
  - Documentación

## Criterio de aceptación general de la Epic
- El usuario puede ver el catálogo y comprar.
- El admin puede gestionar productos y pedidos.
- Las rutas sensibles están protegidas por rol.
- La app se despliega sin errores y la información se guarda correctamente en MongoDB.
