# Prompt para Desarrollo de Frontend - Marketflow

## ⚠️ INSTRUCCIÓN CRÍTICA PARA EL AGENTE

### Estado Actual del Proyecto

✅ **Proyecto YA CREADO** en `marketflow-frontend/`
- React 18 + Vite + TypeScript configurado
- Tailwind CSS instalado
- Dependencias base instaladas (react-router-dom, zustand, axios, etc.)

**NO ejecutar:** `npm create vite` ni instalaciones iniciales de dependencias.

**Comandos para continuar:**
```bash
cd /home/staggs/Desktop/developer/marketflow-frontend
npm run dev     # Iniciar servidor de desarrollo
npm run build   # Build de producción
```

---

Durante TODO el desarrollo del frontend, **DEBES usar estas skills de Kimi**:

### 1. **`/ui-ux-pro-max`** - OBLIGATORIO para diseño UI/UX
- Paleta de colores, tipografía, layout
- Componentes (botones, tablas, formularios)
- Accesibilidad y responsive design
- Animaciones y transiciones

### 2. **`/vercel-react-best-practices`** - OBLIGATORIO para código React
- Optimización de performance
- Evitar re-renders innecesarios
- Manejo de data fetching
- Bundle optimization

### Workflow Obligatorio

Para CADA página o componente significativo que crees:

1. **Diseño**: Ejecuta UI-UX Pro Max
   ```bash
   python3 skills/ui-ux-pro-max/scripts/search.py "<descripción>" --design-system
   ```

2. **Código**: Aplica Vercel React Best Practices
   - Revisa las reglas de `async-*` para data fetching
   - Aplica `rerender-*` para optimizar renders
   - Usa `bundle-*` para lazy loading

3. **Verifica** contra ambos checklists

4. **Luego** escribe el código

**NO escribas código sin aplicar ambas skills.**

---

## Contexto del Proyecto

Este es el prompt para desarrollar el **frontend** del sistema **Marketflow**, una aplicación de gestión de inventario/market. El backend ya está completamente desarrollado y funcional.

---

# 📘 AGENTS.md - Contexto del Backend

## Project Overview

Marketflow is a **NestJS-based REST API** for a market/inventory management system. It provides comprehensive backend services for managing products, categories, suppliers, customers, orders, purchases, inventory (stocks), warehouses, employees, shippers, deliveries, discounts, and user authentication.

### Key Characteristics
- **Framework**: NestJS (v11.0.0) with TypeScript
- **Database**: PostgreSQL (v15.1) with TypeORM (v0.3.20)
- **Authentication**: JWT-based with role-based access control (RBAC)
- **API Documentation**: Swagger/OpenAPI (available at `/documentacion` in development mode)
- **Architecture**: Modular monolith with clear separation of concerns

---

## Technology Stack (Backend)

| Component | Technology | Version |
|-----------|------------|---------|
| Runtime | Node.js | - |
| Framework | NestJS | ^11.0.0 |
| Language | TypeScript | ^5.1.3 |
| Database | PostgreSQL | 15.1 |
| ORM | TypeORM | ^0.3.20 |
| Authentication | @nestjs/jwt | ^11.0.0 |
| Validation | class-validator | ^0.14.1 |
| API Docs | @nestjs/swagger | ^11.0.0 |
| Logging | morgan | ^1.10.0 |

---

## API Endpoints Disponibles

### Autenticación (`/auth`)
- `POST /auth/register` - Registro de usuarios
- `POST /auth/login` - Login (rate limiting: 5 intentos/min)

### Usuarios (`/users`)
- `GET /users` - Listar usuarios (paginado)
- `POST /users` - Crear usuario (ADMIN)
- `GET /users/:id` - Obtener usuario por ID
- `PATCH /users/:id` - Actualizar usuario (ADMIN)
- `DELETE /users/:id` - Eliminar usuario (ADMIN)

### Productos (`/products`)
- `GET /products` - Listar productos (paginado)
- `POST /products` - Crear producto (ADMIN)
- `GET /products/:id` - Obtener producto
- `PATCH /products/:id` - Actualizar producto (ADMIN)
- `DELETE /products/:id` - Eliminar producto (ADMIN)

### Categorías (`/categories`)
- `GET /categories` - Listar categorías
- `POST /categories` - Crear categoría (ADMIN)
- `GET /categories/:id` - Obtener categoría
- `PATCH /categories/:id` - Actualizar categoría (ADMIN)
- `DELETE /categories/:id` - Eliminar categoría (ADMIN)

### Clientes (`/customers`)
- `GET /customers` - Listar clientes
- `POST /customers` - Crear cliente (ADMIN)
- `GET /customers/:id` - Obtener cliente
- `PATCH /customers/:id` - Actualizar cliente (ADMIN)
- `DELETE /customers/:id` - Eliminar cliente (ADMIN)

### Órdenes (`/orders`)
- `GET /orders` - Listar órdenes
- `POST /orders` - Crear orden (ADMIN)
- `GET /orders/:id` - Obtener orden
- `PATCH /orders/:id` - Actualizar orden (ADMIN)
- `DELETE /orders/:id` - Eliminar orden (ADMIN)

### Inventario (`/stocks`)
- `GET /stocks` - Listar inventario
- `POST /stocks` - Crear registro de inventario (ADMIN)
- `GET /stocks/:id` - Obtener registro
- `PATCH /stocks/:id` - Actualizar inventario (ADMIN)
- `DELETE /stocks/:id` - Eliminar registro (ADMIN)

### Bodegas (`/warehouses`)
- CRUD completo disponible

### Proveedores (`/suppliers`)
- CRUD completo disponible

### Empleados (`/employees`)
- CRUD completo disponible

### Envíos (`/shippers`)
- CRUD completo disponible

### Entregas (`/deliveries`)
- CRUD completo disponible

### Descuentos (`/discounts`)
- CRUD completo disponible

### Health Check (`/health`)
- `GET /health` - Verificar estado del sistema

---

## Modelos de Datos Principales

### User
```typescript
{
  id: string (UUID)
  name: string
  gender: 'male' | 'female'
  email: string (unique)
  role: 'ADMIN' | 'USER'
  photo?: string
  createdAt: Date
  updatedAt: Date
  isActive: boolean
}
```

### Product
```typescript
{
  id: string (UUID)
  name: string
  description?: string
  price: number
  unit: number
  category: Category | string
  supplier: Supplier | string
  createdAt: Date
  updatedAt: Date
  isActive: boolean
}
```

### Customer
```typescript
{
  id: string (UUID)
  name: string
  contact: string
  address: string
  city: string
  postalCode?: number
  country: string
  createdAt: Date
  updatedAt: Date
  isActive: boolean
}
```

### Order
```typescript
{
  id: string (UUID)
  orderDate: Date
  customer: Customer | string
  employee: Employee | string
  shipper: Shipper | string
  orderDetails: OrderDetail[]
  createdAt: Date
  updatedAt: Date
  isActive: boolean
}
```

### Stock
```typescript
{
  id: string (UUID)
  quantity: number
  product: Product | string
  warehouse: Warehouse | string
  createdAt: Date
  updatedAt: Date
  isActive: boolean
}
```

---

## Autenticación y Autorización

### JWT Token
- **Expiración**: 15 minutos
- **Header**: `Authorization: Bearer <token>`
- **Roles**: ADMIN, USER

### Permisos por Rol
- **ADMIN**: Acceso completo a todos los endpoints
- **USER**: Acceso de lectura a la mayoría, algunos endpoints restringidos

### Rate Limiting
- General: 100 requests/minuto
- Login: 5 requests/minuto

---

## Respuestas de API

### Respuesta Exitosa (Single)
```json
{
  "status": {
    "statusMsg": "OK",
    "statusCode": 200,
    "error": null
  },
  "data": { ... }
}
```

### Respuesta Exitosa (List - Paginada)
```json
{
  "status": {
    "statusMsg": "OK",
    "statusCode": 200,
    "error": null
  },
  "meta": {
    "page": 1,
    "limit": 10,
    "lastPage": 5,
    "total": 50
  },
  "data": [ ... ]
}
```

### Paginación
Parámetros de query:
- `page`: número de página (default: 1)
- `limit`: items por página (default: 10, max: 100)

---

## Requisitos del Frontend

### Funcionalidades Principales

1. **Autenticación**
   - Login con email y contraseña
   - Registro de nuevos usuarios
   - Manejo de tokens JWT (almacenamiento, refresh)
   - Protección de rutas según rol

2. **Dashboard Principal**
   - Resumen de métricas clave
   - Productos con bajo stock
   - Órdenes recientes
   - Estadísticas de ventas

3. **Gestión de Productos**
   - Listado paginado con búsqueda y filtros
   - CRUD completo (ADMIN)
   - Asignación de categorías y proveedores

4. **Gestión de Inventario (Stock)**
   - Visualizar stock por bodega
   - Alertas de stock bajo
   - Movimientos de inventario

5. **Gestión de Órdenes**
   - Crear nuevas órdenes
   - Listado con filtros (fecha, cliente, estado)
   - Detalle de orden con items

6. **Gestión de Clientes**
   - CRUD completo
   - Historial de órdenes por cliente

7. **Reportes (Opcional)**
   - Ventas por período
   - Productos más vendidos
   - Inventario actual

---

## Tecnologías del Frontend

### Stack Principal ✅ YA INSTALADO
- **Framework**: React 18+ con Vite
- **Lenguaje**: TypeScript
- **Routing**: React Router v6
- **Estilos**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts
- **Íconos**: Lucide React

**Ubicación del proyecto:** `/home/staggs/Desktop/developer/martketflow-backend/marketflow-frontend/`

**Dependencias ya instaladas:**
- `react`, `react-dom`
- `react-router-dom`
- `zustand`
- `axios`
- `react-hook-form`, `@hookform/resolvers`, `zod`
- `recharts`
- `lucide-react`
- `tailwindcss`, `postcss`, `autoprefixer`
- `clsx`, `class-variance-authority`, `tailwind-merge`

### Nota sobre shadcn/ui
Para instalar componentes de shadcn/ui, usar:
```bash
cd marketflow-frontend
npx shadcn-ui@latest add button    # o cualquier componente
```

### Skills de Kimi a Utilizar

#### 1. `/ui-ux-pro-max` - Para diseño UI/UX
- Diseño de componentes (botones, modales, tablas, formularios)
- Selección de paleta de colores
- Tipografía y font pairings
- Layout responsive
- Animaciones y transiciones
- Accesibilidad (a11y)
- Dark mode

**Cómo usar**:
```bash
python3 skills/ui-ux-pro-max/scripts/search.py "inventory dashboard admin panel" --design-system -p "Marketflow"
```

#### 2. `/vercel-react-best-practices` - Para código React optimizado

**Reglas CRÍTICAS para este proyecto**:

| Categoría | Reglas | Aplicación en Marketflow |
|-----------|--------|--------------------------|
| **Eliminating Waterfalls** | `async-parallel`, `async-defer-await` | Fetch múltiples entidades en paralelo (productos + categorías + proveedores) |
| **Bundle Size** | `bundle-dynamic-imports`, `bundle-barrel-imports` | Lazy loading de páginas pesadas (reportes), import directo de librerías |
| **Re-render Optimization** | `rerender-memo`, `rerender-dependencies`, `rerender-derived-state` | Tablas grandes con muchos datos, formularios complejos |
| **Client-Side Fetching** | `client-swr-dedup` | Usar SWR o React Query para caching de API calls |

**Ejemplos específicos para Marketflow**:

```tsx
// ✅ async-parallel: Cargar datos en paralelo, no secuencial
const [products, categories, suppliers] = await Promise.all([
  fetchProducts(),
  fetchCategories(),
  fetchSuppliers()
]);

// ✅ bundle-dynamic-imports: Lazy loading para páginas pesadas
const ReportsPage = lazy(() => import('./pages/Reports'));

// ✅ rerender-memo: Memorizar componentes de tabla costosos
const ProductTable = memo(({ products }) => { ... });

// ✅ client-swr-dedup: Usar SWR para caching automático
const { data: products } = useSWR('/products', fetcher);
```

**Anti-patrones a EVITAR** (de vercel-react-best-practices):
```tsx
// ❌ NO: Data fetching secuencial (waterfall)
const products = await fetchProducts();
const categories = await fetchCategories(); // Espera a products

// ❌ NO: Barrel imports (importar desde index.ts)
import { Button, Input, Card } from '@/components'; // Importa TODO

// ❌ NO: Re-crear objetos en cada render
<Component style={{ color: 'red' }} /> // Nuevo objeto cada vez

// ❌ NO: useEffect para derivar estado
useEffect(() => {
  setFullName(`${firstName} ${lastName}`);
}, [firstName, lastName]);
```

### Uso de Skills de Kimi Durante el Desarrollo

### Skill: /ui-ux-pro-max

**CUÁNDO USAR:**
- Diseño de cada página nueva (Dashboard, Productos, Órdenes, etc.)
- Creación de componentes UI (tablas, formularios, modales, cards)
- Selección de colores, tipografía, estilos
- Implementación de animaciones
- Revisión de accesibilidad
- Responsive design

**WORKFLOW OBLIGATORIO:**

1. **Antes de crear una página/componente**, ejecutar:
   ```bash
   cd /home/staggs/.agents
   python3 skills/ui-ux-pro-max/scripts/search.py "<descripción>" --design-system -p "Marketflow"
   ```

   Ejemplos:
   ```bash
   # Para el Dashboard
   python3 skills/ui-ux-pro-max/scripts/search.py "inventory dashboard admin panel data tables" --design-system -p "Marketflow"
   
   # Para Login
   python3 skills/ui-ux-pro-max/scripts/search.py "login form minimal clean professional" --design-system -p "Marketflow"
   
   # Para Productos
   python3 skills/ui-ux-pro-max/scripts/search.py "product catalog grid cards e-commerce" --design-system -p "Marketflow"
   ```

2. **Aplicar las recomendaciones** del design system generado

3. **Validar con checklist** de UI-UX Pro Max antes de finalizar

### Reglas CRÍTICAS de UI/UX (de /ui-ux-pro-max)

#### 1. Accesibilidad (CRITICAL)
- Contraste mínimo 4.5:1 para texto
- Focus rings visibles en elementos interactivos
- Labels descriptivos para inputs
- aria-labels para botones de íconos
- Soporte para keyboard navigation

#### 2. Touch & Interaction (CRITICAL)
- Touch targets mínimo 44×44px
- 8px+ spacing entre elementos táctiles
- Feedback visual inmediato (150-300ms)
- Estados de loading en botones async

#### 3. Performance (HIGH)
- Lazy loading de imágenes
- Code splitting por ruta
- Virtualización de listas largas
- Debounce/throttle en eventos frecuentes

#### 4. Style & Layout (HIGH)
- Mobile-first breakpoints
- Consistent spacing (sistema 4pt/8dp)
- No horizontal scroll en mobile
- Máximo 5 items en bottom nav

#### 5. Typography & Color (MEDIUM)
- Base font-size 16px
- Line-height 1.5
- Colores semánticos (no hex crudo)
- Soporte dark mode desde el inicio

#### 6. Animation (MEDIUM)
- Duración: 150-300ms
- Easing: ease-out para entrar, ease-in para salir
- No animar width/height (usar transform)
- Respetar prefers-reduced-motion

#### 7. Forms & Feedback (MEDIUM)
- Labels visibles (no placeholder-only)
- Errores cerca del campo
- Estados de carga en submit
- Confirmación antes de acciones destructivas

---

## Estructura de Carpetas Sugerida
```
src/
├── components/           # Componentes reutilizables
│   ├── ui/              # Componentes base (Button, Input, Modal) - de shadcn/ui
│   ├── layout/          # Sidebar, Header, Layout
│   └── forms/           # Formularios específicos
├── pages/               # Vistas/Páginas (rutas de React Router)
│   ├── auth/            # Login, Register
│   ├── dashboard/       # Dashboard principal
│   ├── products/        # Gestión de productos
│   ├── orders/          # Gestión de órdenes
│   ├── customers/       # Gestión de clientes
│   ├── inventory/       # Gestión de inventario
│   └── settings/        # Configuración
├── hooks/               # Custom React hooks
│   ├── useAuth.ts
│   ├── useApi.ts
│   └── usePagination.ts
├── services/            # Llamadas a API
│   ├── api.ts           # Configuración de Axios
│   ├── auth.service.ts
│   ├── product.service.ts
│   └── ...
├── store/               # Estado global (Zustand)
│   ├── auth.store.ts
│   └── ...
├── types/               # TypeScript interfaces
│   ├── auth.types.ts
│   ├── product.types.ts
│   └── ...
├── utils/               # Utilidades
│   ├── formatters.ts
│   └── validators.ts
├── constants/           # Constantes
│   └── routes.ts
├── App.tsx              # Componente principal con rutas
└── main.tsx             # Entry point
```

---

## Flujo de Autenticación en Frontend (React Router)

1. **Login**
   ```
   Usuario ingresa credenciales → POST /auth/login 
   → Guardar token en localStorage
   → Guardar datos de usuario en Zustand store
   → Redirigir a Dashboard (navigate)
   ```

2. **Protección de Rutas (React Router)**
   ```tsx
   // Componente ProtectedRoute
   <Route element={<ProtectedRoute requiredRole="ADMIN" />}>
     <Route path="/products" element={<ProductsPage />} />
   </Route>
   
   // Lógica:
   → Verificar token existe en localStorage
   → Si no existe: Redirigir a /login
   → Si existe: Verificar no expiró
   → Si expiró: Redirigir a /login
   → Si válido: Verificar rol tiene permiso
   → Si no tiene permiso: Mostrar <Forbidden /> o redirigir
   ```

3. **Axios Interceptor para 401**
   ```ts
   api.interceptors.response.use(
     (response) => response,
     (error) => {
       if (error.response?.status === 401) {
         // Token expirado o inválido
         logout();
         window.location.href = '/login';
       }
       return Promise.reject(error);
     }
   );
   ```

---

## Diseño UI/UX

### Paleta de Colores (Generar con /ui-ux-pro-max)

**NO uses colores hardcodeados.** En su lugar:

1. Ejecuta el comando de design system:
   ```bash
   python3 skills/ui-ux-pro-max/scripts/search.py "inventory management admin dashboard" --design-system -p "Marketflow"
   ```

2. Aplica la paleta recomendada para:
   - **Primario**: Acciones principales, botones CTA
   - **Secundario**: Acciones secundarias, links
   - **Éxito**: Confirmaciones, stock disponible
   - **Advertencia**: Alertas, stock bajo
   - **Error**: Errores, validaciones fallidas
   - **Superficie**: Fondos de cards, modales
   - **Texto**: Jerarquías de texto (primario, secundario, deshabilitado)

3. Define tokens CSS/Tailwind:
   ```css
   :root {
     --color-primary: <del-design-system>;
     --color-primary-dark: <del-design-system>;
     --color-surface: <del-design-system>;
     /* etc */
   }
   ```

### Recomendación de Estilo

Para un sistema de gestión de inventario, se recomienda:
- **Estilo**: Minimalista profesional con énfasis en claridad de datos
- **Densidad**: Moderada-alta (mucha información por pantalla)
- **Layout**: Sidebar de navegación + área de contenido principal
- **Tipografía**: Sans-serif legible (Inter, Roboto, o similar)
- **Componentes**: Tablas densas para datos, cards para resúmenes

**Consulta /ui-ux-pro-max para obtener recomendaciones específicas:**
```bash
# Buscar estilos para admin dashboard
python3 skills/ui-ux-pro-max/scripts/search.py "admin dashboard minimal professional" --domain style

# Buscar paletas para inventory management
python3 skills/ui-ux-pro-max/scripts/search.py "inventory logistics professional" --domain color

# Buscar font pairings
python3 skills/ui-ux-pro-max/scripts/search.py "professional clean data-heavy" --domain typography
```

### Layout
- **Sidebar navegación** (colapsable en móvil)
- **Header** con usuario y notificaciones
- **Content area** para vistas principales
- **Responsive**: Mobile-first approach

### Componentes Clave
- **DataTable**: Para listados con paginación, sorting, filtros
- **StatCard**: Tarjetas de métricas para dashboard
- **FormModal**: Modales para crear/editar registros
- **ConfirmDialog**: Diálogos de confirmación para eliminar
- **Toast notifications**: Para feedback de acciones

---

## Integración con Backend

### Base URL
```
Desarrollo: http://localhost:3000
Producción: (definir según despliegue)
```

### Configuración de Axios
```typescript
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

---

## Notas Importantes

1. **Manejo de Errores**: Implementar manejo global de errores 401 (token expirado) y 403 (sin permisos)

2. **Validación de Formularios**: Usar Zod para validar que coincidan con las validaciones del backend (@IsEmail, @MinLength, etc.)

3. **Optimistic Updates**: Para acciones como eliminar, actualizar estado inmediatamente en UI y revertir si falla el API

4. **Cache**: Considerar React Query o SWR para caching de datos y revalidación

5. **Documentación Swagger**: Usar `http://localhost:3000/documentacion` para ver detalles de todos los endpoints

---

## Checklist de Implementación

### Pre-Checklist Obligatorio

#### de /ui-ux-pro-max (Diseño)

Antes de marcar como completada cualquier tarea, verificar:

#### Visual Quality
- [ ] No emojis usados como íconos (usar Lucide React)
- [ ] Íconos de familia consistente (todos de Lucide)
- [ ] Estados pressed/hover no desplazan layout
- [ ] Colores usando tokens semánticos (no hex hardcodeado)

#### Interaction
- [ ] Feedback visual en tap (< 150ms)
- [ ] Touch targets >= 44×44px
- [ ] Animaciones 150-300ms con easing apropiado
- [ ] Estados disabled claramente visibles
- [ ] Orden de focus lógico para screen readers

#### Light/Dark Mode
- [ ] Contraste texto >= 4.5:1 en ambos modos
- [ ] Bordes/dividers visibles en ambos modos
- [ ] Estados de interacción distinguibles en ambos modos
- [ ] Ambos modos probados

#### Layout
- [ ] Safe areas respetadas (notch, status bar)
- [ ] Content no oculto detrás de fixed headers
- [ ] Mobile-first (375px base)
- [ ] Tablet y desktop adaptado
- [ ] No horizontal scroll en mobile

#### Accessibility
- [ ] Imágenes/iconos con labels
- [ ] Formularios con labels visibles
- [ ] Color no es el único indicador
- [ ] Reduced motion respetado
- [ ] Roles aria correctos

---

#### de /vercel-react-best-practices (Performance)

##### Data Fetching
- [ ] Usar `Promise.all()` para operaciones independientes (async-parallel)
- [ ] No usar await secuencial cuando los datos no dependen entre sí
- [ ] Usar SWR o React Query para deduplicación de requests

##### Re-renders
- [ ] Componentes pesados envueltos en `memo()`
- [ ] Callbacks estables con `useCallback()` cuando se pasan a hijos
- [ ] Valores computados con `useMemo()` para operaciones costosas
- [ ] No definir componentes dentro de otros componentes

##### Bundle
- [ ] Lazy loading de rutas pesadas (React.lazy + Suspense)
- [ ] Importar directamente de librerías (no barrel imports)
- [ ] Cargar analytics/scripts de terceros después de hydration

##### JavaScript
- [ ] Usar Map/Set para lookups frecuentes (O(1))
- [ ] Cachear resultados de funciones costosas
- [ ] Early returns en funciones

---

### ⚠️ NOTA: Proyecto Ya Creado

El proyecto React + Vite ya fue creado en la carpeta `marketflow-frontend/`.
Las dependencias base ya están instaladas.

**Ubicación:** `/home/staggs/Desktop/developer/martketflow-backend/marketflow-frontend/`

**Para iniciar el servidor de desarrollo:**
```bash
cd marketflow-frontend
npm run dev
```

---

### Fase 1: Setup y Autenticación
- [x] ~~Crear proyecto React + Vite + TypeScript~~ (YA CREADO)
- [x] ~~Configurar Tailwind CSS con dark mode~~ (YA CONFIGURADO)
- [x] ~~Instalar dependencias base~~ (YA INSTALADAS)
- [ ] Configurar React Router v6
- [ ] Configurar Axios y manejo de tokens
- [ ] Configurar Zustand para estado global
- [ ] **APLICAR /ui-ux-pro-max** para diseño de login
- [ ] **APLICAR /vercel-react-best-practices**: Lazy loading de página de auth
- [ ] Implementar Login y Registro
- [ ] Implementar ProtectedRoute para protección de rutas
- [ ] Crear layout principal con sidebar

### Fase 2: Dashboard y Productos
- [ ] **APLICAR /ui-ux-pro-max** para diseño de dashboard
- [ ] **APLICAR /vercel-react-best-practices**: Parallel fetching de métricas
- [ ] Dashboard con métricas (cards, charts)
- [ ] **APLICAR /ui-ux-pro-max** para diseño de tabla de productos
- [ ] **APLICAR /vercel-react-best-practices**: Memoización de tabla de productos
- [ ] CRUD de productos
- [ ] Gestión de categorías

### Fase 3: Inventario y Órdenes
- [ ] **APLICAR /ui-ux-pro-max** para diseño de inventario
- [ ] **APLICAR /vercel-react-best-practices**: Virtualización de listas largas
- [ ] Visualización de stock
- [ ] Alertas de stock bajo (diseño de badges/notificaciones)
- [ ] **APLICAR /ui-ux-pro-max** para diseño de órdenes
- [ ] **APLICAR /vercel-react-best-practices**: Optimización de formularios complejos
- [ ] CRUD de órdenes
- [ ] Gestión de clientes

### Fase 4: Reportes y Polish
- [ ] **APLICAR /ui-ux-pro-max** para diseño de reportes/charts
- [ ] **APLICAR /vercel-react-best-practices**: Lazy loading de página de reportes
- [ ] Reportes básicos
- [ ] Tests unitarios
- [ ] **APLICAR /vercel-react-best-practices**: Bundle analysis y optimización
- [ ] Responsive design completo
- [ ] Build de producción (`npm run build`)

---

## Recursos Adicionales

- **Backend corriendo**: `npm run start:dev` en puerto 3000
- **Documentación API**: `http://localhost:3000/documentacion`
- **Colección Postman**: Disponible en `postman-collection.json`

---

**Nota para el Agente**: Este prompt contiene toda la información necesaria sobre el backend. El frontend debe integrarse con los endpoints descritos aquí, respetando la autenticación JWT, roles de usuario, y formatos de respuesta.
