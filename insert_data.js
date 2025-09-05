use universidad;

db.estudiantes.insertMany([
  {
    nombre: "Ana Pérez",
    edad: 22,
    carrera: "Ingeniería de Sistemas",
    semestre: 6,
    contacto: { email: "ana.perez@uni.edu", telefono: "555-1234" },
    cursos: [
      { nombre: "Bases de Datos", creditos: 4, nota: 85 },
      { nombre: "Programación Avanzada", creditos: 5, nota: 90 }
    ]
  },
  {
    nombre: "Luis Martínez",
    edad: 20,
    carrera: "Administración",
    semestre: 4,
    contacto: { email: "luis.martinez@uni.edu", telefono: "555-5678" },
    cursos: [
      { nombre: "Contabilidad", creditos: 3, nota: 75 },
      { nombre: "Economía", creditos: 4, nota: 80 }
    ]
  },
  {
    nombre: "María López",
    edad: 23,
    carrera: "Ingeniería Civil",
    semestre: 8,
    contacto: { email: "maria.lopez@uni.edu", telefono: "555-9876" },
    cursos: [
      { nombre: "Estructuras", creditos: 5, nota: 95 },
      { nombre: "Construcción", creditos: 4, nota: 88 }
    ]
  }
]);
