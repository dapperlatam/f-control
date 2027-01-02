# Sitio financiero Dapper

Sitio web que lee el **Maestro financiero Dapper** (Google Sheets) y lo muestra. Los archivos de Google siguen siendo la fuente de la verdad: si cambias algo allá, el sitio lo refleja (se actualiza solo cada 30 segundos o con el botón Actualizar).

Etapa actual: pantalla **Resumen** con el diseño nuevo (preguntas, filtro por periodo, cuatro cifras, ARR por persona), conectada a los Sheets. Gastos e Ingresos vienen después, con la misma línea de diseño.

## Cómo está armado

- `public/`: lo que ve el navegador (HTML, estilos, `app.js`, tipografía Outfit en `fonts/`, logos `logo.png` y `logo-dark.png`).
- `api/data.js`: lee el Maestro con la cuenta de servicio y devuelve los datos ya ordenados.
- `api/login.js`: acceso temporal con una clave compartida (luego se cambia por inicio de sesión con Google).
- `data/sample.json`: datos de ejemplo para probar sin Google.

## Publicar en Vercel (una sola vez)

1. Sube esta carpeta a un repositorio de GitHub (el `.gitignore` ya excluye claves y archivos `.env`).
2. En Vercel: **Add New > Project**, elige el repositorio y pulsa Deploy.
3. En **Settings > Environment Variables** agrega estas variables (las mismas del archivo `.env.example`):
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL`: el correo de la cuenta de servicio.
   - `GOOGLE_PRIVATE_KEY`: el valor `private_key` del archivo JSON, completo, con las comillas y los `\n`.
   - `SHEET_MAESTRO_ID` y `SHEET_INGRESOS_ID`: los IDs de los dos archivos.
   - `APP_PASSWORD` y `SESSION_SECRET`: una clave para entrar y un texto largo aleatorio.
4. Pulsa **Redeploy** para que tome las variables.
5. Comparte los archivos con el correo de la cuenta de servicio como **Lector** (el Maestro y el archivo de Ingresos). El Maestro trae sus datos de los otros archivos con IMPORTRANGE, así que solo necesita acceso a esos dos.

## Probar en tu computador

```
npm install
copy .env.example .env   (y llena los valores; o usa SAMPLE=1 para datos de ejemplo)
npm run dev
```
Abre http://localhost:3000

## Seguridad

- La clave JSON de la cuenta de servicio es como una contraseña: no la pegues en chats ni la subas a GitHub. Solo va en las variables de Vercel.
- Si se filtra: bórrala en Google Cloud y crea otra.


## Pestaña Ingresos (fase 1, solo lectura)
- Subpestañas en el menú lateral: Resumen (causado, facturado, recaudado, por cobrar, ARR; tabla por cliente paginada), Cierres (con PAE, tipo y número de renovación) y Negociación (en negociación y perdidos).
- - Lee `Contratos!A6:V` (T = Tipo, U = PAE, V = N° renovación) y `Negociación!A5:M` del archivo Ingresos_Dapper (variable `SHEET_INGRESOS_ID`).


## Edición de Negociación (fase 2)
- Variable nueva en Vercel: `EDIT_PASSWORD` (clave de edición, aparte de `APP_PASSWORD`). Sin ella no aparece el botón Editar.
- La cuenta de servicio debe ser **Editor** del archivo Ingresos_Dapper (el Maestro y los demás siguen en solo lectura).
- Desde Negociación: nueva cuenta, editar, pasar a perdido (con motivo) y pasar a cerrado (crea la fila en Contratos con sus fórmulas).
- Antes de escribir se verifica que la cuenta siga en la misma fila del Sheet.


## Ingresos: Facturación

Sub-pestaña **Facturación** del menú Ingresos. Lee la pestaña `Facturación` de Ingresos_Dapper (fila de encabezado 5, datos desde la fila 6):

| Columna | Contenido |
|---|---|
| A Cliente | nombre del cliente |
| B Fecha estimada de factura | define en qué mes sale la factura |
| C Valor, D Moneda | valor de la factura en COP o USD (el USD se convierte con la TRM del sitio) |
| E Estado | Pendiente de factura, Facturada o Pagada |
| F Fecha de factura, G Fecha esperada de pago, H Fecha de pago | fechas reales o esperadas |
| I Comentario | texto libre |
| J Registro de prueba | `PRUEBA` marca un ejemplo (se ve con etiqueta punteada en el sitio) |

**Retrasado no se guarda en el Sheet, lo calcula el sitio con la fecha de hoy (hora de Colombia):**
- Pendiente de factura con fecha estimada anterior a hoy: *Factura atrasada*.
- Facturada con fecha esperada de pago anterior a hoy: *Pago atrasado*.
- Pagada nunca se marca como retrasada.

**Edición** (botón Editar, misma clave de edición que Negociación): `+ Nueva factura` y `Editar` por fila. Escribe solo en la pestaña `Facturación` (`api/facturacion.js`). Antes de escribir verifica que el cliente siga en esa fila. Pide fecha de factura para Facturada y fecha de pago para Pagada.

**Registros de prueba:** las filas con `PRUEBA` en la columna J son ejemplos. Se borran a mano del Sheet cuando ya no se necesiten. Los indicadores de facturado, recaudado y por cobrar del Resumen todavía no leen esta pestaña.
