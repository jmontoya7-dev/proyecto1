const estudiantes = [
    {nombre: "Juan", edad:"26",carrera: "Ingenieria",notas :[4,3.5,5,3.2],activo:true},
    {nombre: "Ana", edad:"22",carrera: "Medicina",notas :[4.3,3,2.8,3],activo:true},
    {nombre: "Pedro", edad:"20",carrera: "Musica",notas :[4.6,3.9,4.5,3.5],activo:true},
    {nombre: "Ramiro", edad:"27",carrera: "Ingenieria",notas :[2,1,1.5,5],activo:true},
];

// Punto 1 — nombre y promedio de cada estudiante
estudiantes.forEach(estudiante => {
  let sumaNotas = 0;
  estudiante.notas.forEach(nota => sumaNotas += nota);
  const promedio = sumaNotas / estudiante.notas.length;
  estudiante.avg=promedio;
  console.log(`${estudiante.nombre} — Promedio: ${promedio.toFixed(2)}`);
});

const activos = estudiantes.filter(e=>e.activo===true);
console.log(`Estudiantes activos:`,activos);

let mejorEstudiante = estudiantes[0];
estudiantes.forEach(estudiante => {
  if (estudiante.avg > mejorEstudiante.avg) {
    mejorEstudiante = estudiante;
  }
});
console.log("Mayor promedio:", mejorEstudiante.nombre, mejorEstudiante.avg.toFixed(2));

function calcularPromedio(nota1,nota2,nota3,nota4){
    const resultado = (nota1+nota2+nota3+nota4)/4;
    return resultado
}

function obtenerEstado(notaP){
    if(notaP>=90){
        return "Excelente";
    }else if(notaP<90 && notaP>=60){
        return "Aprobado";
    } else if(notaP<60&&notaP>=40){
        return "En riesgo";
    } else {
        return "Reprobado";
    }
}

function calcularBeca(prom,asistencia){
    if(prom>=90&&asistencia>=90){
        return "Beca Completa"
    }else if(prom>=75&&asistencia>=80){
        return "Media Beca"
    }else{
        return "Sin Beca"
    }
}

function reporteEstudiante(nombre, nota1, nota2, nota3, nota4, asistencia){
    const a = calcularPromedio(nota1,nota2,nota3,nota4);
    const b = calcularBeca(a,asistencia);
    console.log(`Estudante: ${nombre}`);
    console.log(`Promedio: ${a}`);
    console.log("Estado:",obtenerEstado(a));
    console.log(`Beca: ${b}`);
}

reporteEstudiante(
  estudiantes[0].nombre,
  estudiantes[0].notas[0],
  estudiantes[0].notas[1],
  estudiantes[0].notas[2],
  estudiantes[0].notas[3],
  100
);