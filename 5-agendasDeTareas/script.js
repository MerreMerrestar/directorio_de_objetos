const agendador = document.getElementById('agendador');
const caja = document.getElementById('caja')
const btn = document.getElementById('btn')
const borrarbtn = document.getElementById('borrarbtn')

let arrTareas = []

btn.addEventListener('click' , CrearTarea)

document.addEventListener('keydown' , function(event){
    if (event.key === "Enter") {
        CrearTarea()
    }
})


document.addEventListener('keydown' , function(event){
    if (event.key === "Backspace") {
        borrar()
    }
})

borrarbtn.addEventListener('click' , borrar)

function CrearTarea() {

    if(agendador.value === ""){
        console.log('no hay nada');
    }
    else{
    
    const nuevaTarea = document.createElement('li');
    let tarea = agendador.value;
    
    nuevaTarea.textContent = `${tarea}`
    
    const checkbox = document.createElement('input')
    checkbox.setAttribute('type', 'checkbox');
    caja.appendChild(nuevaTarea); 
    caja.appendChild(checkbox);
    
    arrTareas.push(agendador.value)

    agregar(arrTareas)

    agendador.value = ""
}
}


function agregar (arr) {
    localStorage.setItem('tareas' , JSON.stringify(arr))
}


if (localStorage.getItem('tareas')) {
    arrTareas = JSON.parse(localStorage.getItem('tareas'));

    arrTareas.forEach(el => {

         const nuevaTarea = document.createElement('li');
            nuevaTarea.textContent = el

         const checkbox = document.createElement('input')
            checkbox.setAttribute('type', 'checkbox');

        caja.appendChild(nuevaTarea); 
        caja.appendChild(checkbox);

    });
}

function borrar () {

        console.log('se borro to');
        
        localStorage.clear()
        caja.innerHTML = ""
    }