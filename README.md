# Inventario D&D – PWA

![Logo](public/pwa-192x192.png)

## Descripción

**Inventario D&D** es una aplicación web progresiva (PWA) desarrollada en **React + TypeScript + Vite**, diseñada para gestionar tus objetos, armas, armaduras y consumibles en partidas de **Dungeons & Dragons**.  

La aplicación:

- Permite **agregar, editar y borrar items** del inventario.  
- Calcula automáticamente el **peso total y el valor de los objetos**.  
- Funciona completamente **offline**, utilizando **IndexedDB con Dexie.js**.  
- Es **descargable en PC y dispositivos móviles** gracias a la PWA.  
- Permite **exportar e importar tu inventario** en archivos JSON.

---

## Características principales

- Agregar items con: nombre, cantidad, peso, valor, categoría y notas extra.  
- Editar y eliminar items guardados.  
- Indicador de peso total y máximo, con colores que reflejan la carga: ligera, media, pesada o sobrecargada.  
- Búsqueda por nombre y filtrado por categoría.  
- Exportar e importar inventario en formato JSON.  
- Interfaz intuitiva y responsiva para escritorio y móvil.

---

## Tecnologías

- **React** con **TypeScript**  
- **Vite** (build tool moderna)  
- **Dexie.js** para almacenamiento offline en IndexedDB  
- **Zustand** para manejo de estado global (peso y dinero total)  
- **SweetAlert2** para notificaciones  
- **Lucide React** para iconos  
- **Vite PWA** para convertir la app en una Progressive Web App  

---

## Instalación

1. Clonar el repositorio:

```bash
git clone <URL_REPO>
cd inventario-dnd
```

2. Instalar dependencias:

```bash
npm install
```

3. Correr en desarrollo:

```bash
npm run dev
```

Abre la URL que te da Vite (por defecto `http://localhost:5173`) en tu navegador.

---

## Build y Deploy como PWA

1. Construir la app:

```bash
npm run build
```

2. Probar la build localmente:

```bash
npm run preview
```

3. Subir la carpeta `dist/` a un hosting estático compatible con PWA, por ejemplo:

- **Vercel**: `vercel --prod`
- **Netlify**: arrastrar `dist/` o usar CLI
- **GitHub Pages**: usar `gh-pages`

> La PWA soporta instalación en Android, iOS y escritorio.

---

## Uso

1. **Agregar items**: completar el formulario con nombre, cantidad, peso, valor, categoría y notas extra.  
2. **Editar items**: hacer click sobre un item en el inventario.  
3. **Eliminar items**: botón dentro de cada item.  
4. **Filtrar**: usar la barra de búsqueda y el select de categorías.  
5. **Exportar inventario**: botón de exportar crea un archivo JSON descargable.  
6. **Importar inventario**: cargar un JSON previamente exportado para restaurar tu inventario.  

---

## Estructura del proyecto

```
src/
 ├─ components/
 │   ├─ AddItemSection/
 │   ├─ InventorySection/
 │   ├─ ItemCard/
 │   └─ CustomSelect/
 ├─ db/
 │   └─ inventoryDB.ts
 ├─ store/
 │   ├─ useStoreWeight.ts
 │   └─ useStoreItems.ts
 ├─ types/
 │   └─ IItem.ts
 └─ App.tsx
```

- `db/inventoryDB.ts` → Configuración de **Dexie**.  
- `store/` → Estado global con **Zustand**.  
- `types/IItem.ts` → Tipado de los items.  

---

## Contribuir

1. Hacer un fork del proyecto.  
2. Crear una rama nueva: `git checkout -b feature/nueva-funcionalidad`.  
3. Hacer commit de los cambios: `git commit -m "Descripción del cambio"`.  
4. Hacer push: `git push origin feature/nueva-funcionalidad`.  
5. Abrir un Pull Request.

---

## Licencia

MIT License – libre para uso personal y educativo.

