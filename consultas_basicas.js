// Leer todos los estudiantes
db.estudiantes.find().pretty();

// Buscar estudiantes por semestre
db.estudiantes.find({ semestre: 6 });

// Buscar estudiante por nombre
db.estudiantes.findOne({ nombre: "Ana Pérez" });

// Actualizar nota en un curso
db.estudiantes.updateOne(
  { nombre: "Luis Martínez", "cursos.nombre": "Economía" },
  { $set: { "cursos.$.nota": 85 } }
);

// Eliminar un estudiante
db.estudiantes.deleteOne({ nombre: "María López" });
