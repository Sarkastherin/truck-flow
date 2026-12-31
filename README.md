# Truck-flow

**Sistema de gestión operativa para la industria carrocera.**

Truck-flow es una aplicación desarrollada para centralizar y digitalizar procesos administrativos, productivos y de recursos humanos en una empresa dedicada a la fabricación de carrocerías y tráileres.

El sistema permite gestionar el ciclo de trabajo de cada pedido, desde su registro y seguimiento hasta las órdenes de trabajo, controles de calidad y procesos administrativos asociados.

Está implementado en un entorno empresarial real y forma parte de las herramientas utilizadas diariamente por distintas áreas de la organización.

## Funcionalidades

### Gestión de pedidos y producción

- Registro y seguimiento de pedidos.
- Gestión de clientes, camiones, chasis y carrocerías.
- Administración de carrocerías nuevas y usadas.
- Registro de trabajos sobre chasis y datos de colocación.
- Gestión de órdenes de trabajo.
- Seguimiento de etapas del proceso productivo.
- Controles de calidad configurables según el tipo de carrozado.

### Administración

- Gestión de socios comerciales.
- Cuentas corrientes de clientes.
- Registro y seguimiento de movimientos.
- Gestión de cheques.
- Consulta de saldos y documentación asociada.

### Recursos Humanos

- Gestión de empleados y nómina.
- Importación de fichadas desde archivos CSV y XLSX.
- Procesamiento y validación de registros de asistencia.
- Cálculo de horas regulares y extraordinarias.
- Control de tardanzas, ausencias y salidas anticipadas.
- Gestión de premios, descuentos y anticipos.
- Generación de liquidaciones y conservación de su historial.

### Configuración y administración del sistema

- Gestión de usuarios y roles.
- Configuración de parámetros generales.
- Administración de tipos de carrozado.
- Definición de valores preestablecidos.
- Configuración de controles de calidad.

### Documentación y archivos

- Generación de documentos PDF.
- Procesamiento de archivos CSV y XLSX.
- Compresión y conversión de imágenes a WebP.
- Almacenamiento y asociación de archivos a los registros del sistema.

## Tecnologías

| Área | Tecnologías |
|---|---|
| Frontend | React 19, TypeScript |
| Framework y routing | React Router 7 |
| Estilos y componentes | Tailwind CSS 4, Flowbite React |
| Formularios | React Hook Form |
| Validación | Zod |
| Persistencia | Google Sheets API |
| Archivos | Google Drive API, Cloudinary |
| Autenticación | Google OAuth |
| Documentos | React PDF, pdf-lib |
| Procesamiento de datos | PapaParse, SheetJS |
| Herramientas | Vite, TypeScript |

## Arquitectura

Truck-flow utiliza una arquitectura de aplicación cliente integrada con servicios de Google y Cloudinary.

- **Google Sheets API:** persistencia y gestión de los datos del sistema.
- **Google Drive API:** organización y almacenamiento de archivos.
- **Cloudinary:** almacenamiento y procesamiento de imágenes.
- **Google OAuth:** autenticación y autorización para el acceso a los servicios de Google.

La aplicación organiza la lógica de negocio en contextos, hooks, componentes, formularios y funciones auxiliares, separando las distintas áreas funcionales del sistema.

La persistencia de datos se apoya en Google Sheets, en lugar de una base de datos relacional tradicional.

## Desarrollo

El proyecto utiliza Node.js y npm.

Instalar dependencias:

```bash
npm install
```

Iniciar el entorno de desarrollo:

```bash
npm run dev
```

Generar la compilación de producción:

```bash
npm run build
```

Ejecutar el chequeo de tipos:

```bash
npm run typecheck
```

La ejecución local requiere configuración de las integraciones externas y acceso autorizado a los recursos correspondientes. No es una demo autónoma que pueda ejecutarse únicamente con la instalación de dependencias.

## Sobre el proyecto

Truck-flow fue desarrollado a partir del relevamiento y análisis de procesos operativos de la industria carrocera.

El trabajo comprende el análisis de necesidades, diseño funcional, desarrollo de módulos, integración de servicios externos y evolución de funcionalidades según los requerimientos de las áreas usuarias.

El proyecto refleja la aplicación de desarrollo de software y análisis funcional a procesos empresariales reales.