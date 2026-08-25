# Consumo Seguro de APIs Externas (M2M) con NestJS

Este proyecto es una prueba de concepto (PoC) que demuestra cómo diseñar una arquitectura backend escalable para permitir que sistemas externos consuman una API sin intervención humana, utilizando **API Keys**. La solución está diseñada bajo principios SOLID.

## Arquitectura y Patrones de Diseño

El sistema emplea tres patrones de diseño fundamentales para garantizar la seguridad, mantenibilidad y disponibilidad de la infraestructura:

*   **Patrón Proxy (Throttler):** Intercepta la petición en la periferia de la aplicación para limitar el tráfico masivo. Su objetivo principal en la defensa contra vulnerabilidades o ataques DDoS es mitigar el consumo de recursos físicos (saturación de CPU y agotamiento de RAM) para mantener el servidor vivo, priorizando la disponibilidad técnica por sobre el impacto económico.
*   **Patrón Decorator (Guards):** Aplica la capa de seguridad de forma declarativa. Esto mantiene a los controladores enfocados en su única responsabilidad, entregando datos sin mezclar lógica de seguridad.
*   **Patrón Strategy (Passport):** Encapsula el algoritmo de extracción de credenciales y delega la validación criptográfica unidireccional (Bcrypt) contra la base de datos de manera eficiente.

## Instrucciones de Instalación

1. Instalar las dependencias de seguridad y control de tráfico:
   `npm install @nestjs/throttler @nestjs/passport passport passport-headerapikey bcrypt`
   `npm install -D @types/bcrypt`
2. Levantar el entorno de desarrollo:
   `npm run start:dev`

## Pruebas de Ejecución (PowerShell)

Para auditar el correcto funcionamiento de los patrones, ejecuta los siguientes comandos con el servidor iniciado.

*   **Prueba 1: Intercepción de Seguridad (Acceso Denegado)**
    Simula una petición no autorizada. El Decorator bloqueará el acceso respondiendo `401 Unauthorized`.
    `curl.exe -X GET http://localhost:3000/dashboard/metrics`

*   **Prueba 2: Petición Exitosa (Credencial Válida)**
    Simula el comportamiento esperado del sistema cliente.
    `curl.exe -X GET http://localhost:3000/dashboard/metrics -H "X-API-KEY: cliente_123.cualquier_clave"`

*   **Prueba 3: Defensa de Recursos (Rate Limiting)**
    Envía 15 peticiones simultáneas para comprobar el Proxy. A partir de la petición 11, el tráfico se corta con un error `429 Too Many Requests`.
    `for ($i=1; $i -le 15; $i++) { curl.exe -X GET http://localhost:3000/dashboard/metrics -H "X-API-KEY: cliente_123.cualquier_clave" }`

    ![alt text](image.png)