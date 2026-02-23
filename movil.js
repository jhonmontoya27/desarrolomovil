function hello(name){
    return `hello, ${name}! welcome this class`;
};

function calculeAverage(grades){
const sum=grades.reduce((acc,cal)=>acc+cal,0)
return sum/grades.length
};

const obtenerCalificacion=function(promedio) {
    if(promedio<=60){
        return "Reprobado"
    }
    else if(promedio>60 && promedio<=85){
        return "Aceptable"
    }
    else return "Exelente"
};

const mostrarReporte=(estudiante)=>{
    const promedio=calcularAverage(estudiante.calificaciones);
    const estado=obtenerCalificacion(promedio);
    console.log(`El estado de ${estudiante.nombre} es ${estado}`);  
    console.log(`Su promedio es ${promedio}`);
    console.log(`Su calificacion es ${estado}`);
}
