// Filtrar estudiantes de Ingeniería con semestre mayor a 5
db.estudiantes.find({
  carrera: /Ingeniería/,
  semestre: { $gt: 5 }
});

// Ordenar estudiantes por edad descendente
db.estudiantes.find().sort({ edad: -1 });

// Calcular promedio de notas por estudiante
db.estudiantes.aggregate([
  { $unwind: "$cursos" },
  { $group: { _id: "$nombre", promedioNotas: { $avg: "$cursos.nota" } } },
  { $sort: { promedioNotas: -1 } }
]);

// Mostrar solo nombre y emails
db.estudiantes.find({}, { nombre: 1, "contacto.email": 1, _id: 0 });
