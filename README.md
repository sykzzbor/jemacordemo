# Jemacor Repuestos para Tractores

Demo e-commerce responsive para un comercio de repuestos agrícolas de Jesús María, Córdoba.

## Ejecutar en local

No requiere compilación ni dependencias:

```powershell
npx serve .
```

Abrir `http://localhost:3000`.

También se puede abrir `index.html` directamente, aunque un servidor local representa mejor el entorno de producción.

## Editar productos

Los productos están definidos en el array `products` al inicio de `script.js`. Cada entrada incluye:

- nombre y categoría;
- precio demo (`null` muestra “Consultar”);
- disponibilidad (`available` o `check`);
- código demo;
- compatibilidad, descripción e imagen local.

El buscador consulta nombre, código, categoría, marca y compatibilidad. El carrito se guarda en
`localStorage` y genera el pedido completo para WhatsApp.

## Deploy en Vercel

Importar esta carpeta como proyecto. Vercel detectará el sitio estático automáticamente. No se requiere comando de build.

## Archivos principales

- `index.html`: contenido, SEO y datos estructurados.
- `styles.css`: sistema visual responsive y estados de la tienda.
- `script.js`: productos, filtros, carrito y WhatsApp.
- `assets/products/`: imágenes optimizadas de cada producto.
