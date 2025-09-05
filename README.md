# Ejercicio Práctico - Creación y Manipulación de Datos con MongoDB

## 🎯 Objetivo
Demostrar comprensión teórica y práctica en el manejo de **MongoDB**, incluyendo diseño de bases de datos, operaciones CRUD y consultas avanzadas, en un escenario de **gestión de estudiantes**.

---

## 🛠️ 1. Diseño de la Base de Datos
Se crea la base de datos **universidad** con la colección principal **estudiantes**, que contiene información personal, académica y cursos inscritos.

### 📂 Colección: `estudiantes`
Ejemplo de documento:
```json
{
  "nombre": "Ana Pérez",
  "edad": 22,
  "carrera": "Ingeniería de Sistemas",
  "semestre": 6,
  "contacto": { "email": "ana.perez@uni.edu", "telefono": "555-1234" },
  "cursos": [
    { "nombre": "Bases de Datos", "creditos": 4, "nota": 85 },
    { "nombre": "Programación Avanzada", "creditos": 5, "nota": 90 }
  ]
}
```

---

## 📌 2. Inserción de Datos
Archivo: [`insert_data.js`](./insert_data.js)

Se insertan documentos representativos con campos de varios tipos, incluyendo documentos embebidos y arreglos.

---

## 🔄 3. Operaciones CRUD
Archivo: [`consultas_basicas.js`](./consultas_basicas.js)

- **Create:** Inserción de estudiantes.  
- **Read:** Búsqueda por nombre, semestre o curso.  
- **Update:** Actualización de datos de contacto o notas.  
- **Delete:** Eliminación de un estudiante.

---

## 📊 4. Consultas Avanzadas
Archivo: [`consultas_avanzadas.js`](./consultas_avanzadas.js)

Incluye ejemplos de:
- Filtrado por condición múltiple (`$and`, `$or`).  
- Ordenamiento por promedio de notas.  
- Agrupación y cálculo de promedios con `$group` y `$avg`.  
- Proyección selectiva de campos.  

---

## 📝 5. Reflexión
MongoDB permite modelar información de estudiantes con estructuras flexibles (documentos embebidos para cursos, arreglos dinámicos, campos anidados).  
A diferencia de una base de datos relacional, no es necesario normalizar tanto los datos ni definir esquemas rígidos.  

**Ventajas:**  
- Flexibilidad en el modelado.  
- Facilidad para consultas agregadas.  
- Escalabilidad horizontal.  

**Desafíos:**  
- Menor control transaccional que en SQL.  
- Puede aumentar la redundancia de datos.  
- Aprendizaje de operadores de agregación.  
