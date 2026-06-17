const apiUrl = '/api/consultas';
const formulario = document.getElementById('formularioConsulta');
const idConsulta = document.getElementById('idConsulta');
const mascota = document.getElementById('mascota');
const fecha = document.getElementById('fecha');
const motivo = document.getElementById('motivo');
const cuerpoTabla = document.getElementById('cuerpoTabla');
const templateFila = document.getElementById('filaConsultaTemplate');
const sinRegistros = document.getElementById('sinRegistros');
const mensaje = document.getElementById('mensaje');
const tituloFormulario = document.getElementById('tituloFormulario');
const btnGuardar = document.getElementById('btnGuardar');
const btnCancelar = document.getElementById('btnCancelar');

let listaConsultas = [];
document.addEventListener('DOMContentLoaded', cargarConsultas);
formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    await guardarConsulta();
});
btnCancelar.addEventListener('click', limpiarFormulario);
async function cargarConsultas() {
    try {
        const respuesta = await fetch(apiUrl);
        const datos = await respuesta.json();
        if (!respuesta.ok) {
            throw new Error(datos.mensaje);
        }
        listaConsultas = datos;
        mostrarConsultas();
    } catch (error) {
        mostrarMensaje('No se pudieron cargar las consultas', 'error');
        console.log(error);
    }
}
function mostrarConsultas() {
    cuerpoTabla.innerHTML = '';
    if (listaConsultas.length === 0) {
        sinRegistros.classList.remove('d-none');
        return;
    }
    sinRegistros.classList.add('d-none');
    listaConsultas.forEach((consulta) => {
        const fila = templateFila.content.cloneNode(true);
        fila.querySelector('.consulta-id').textContent = consulta.id;
        fila.querySelector('.consulta-mascota').textContent = consulta.mascota;
        fila.querySelector('.consulta-fecha').textContent = mostrarFecha(consulta.fecha);
        fila.querySelector('.consulta-motivo').textContent = consulta.motivo;
        fila.querySelector('.btn-editar').addEventListener('click', () => {
            cargarDatosEnFormulario(consulta.id);
        });
        fila.querySelector('.btn-eliminar').addEventListener('click', () => {
            eliminarConsulta(consulta.id);
        });
        cuerpoTabla.appendChild(fila);
    });
}
async function guardarConsulta() {
    const nombreMascota = mascota.value.trim();
    const fechaConsulta = fecha.value;
    const motivoConsulta = motivo.value.trim();
    if (nombreMascota === '' || fechaConsulta === '' || motivoConsulta === '') {
        mostrarMensaje('Debes completar todos los campos', 'error');
        return;
    }
    const datos = {
        mascota: nombreMascota,
        fecha: fechaConsulta,
        motivo: motivoConsulta
    };
    const editando = idConsulta.value !== '';
    const url = editando ? `${apiUrl}/${idConsulta.value}` : apiUrl;
    const metodo = editando ? 'PUT' : 'POST';
    try {
        btnGuardar.disabled = true;
        const respuesta = await fetch(url, {
            method: metodo,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });
        const resultado = await respuesta.json();
        if (!respuesta.ok) {
            throw new Error(resultado.mensaje);
        }
        mostrarMensaje(resultado.mensaje, 'exito');
        limpiarFormulario();
        await cargarConsultas();
    } catch (error) {
        mostrarMensaje(error.message || 'Ocurrió un error', 'error');
        console.log(error);
    } finally {
        btnGuardar.disabled = false;
    }
}
function cargarDatosEnFormulario(id) {
    const consulta = listaConsultas.find((item) => {
        return Number(item.id) === Number(id);
    });
    if (!consulta) {
        mostrarMensaje('No se encontró la consulta', 'error');
        return;
    }
    idConsulta.value = consulta.id;
    mascota.value = consulta.mascota;
    fecha.value = consulta.fecha;
    motivo.value = consulta.motivo;
    tituloFormulario.textContent = 'Editar consulta';
    btnGuardar.textContent = 'Actualizar';
    mascota.focus();
}
async function eliminarConsulta(id) {
    const consulta = listaConsultas.find((item) => {
        return Number(item.id) === Number(id);
    });
    if (!consulta) {
        return;
    }
    const confirmar = confirm(
        `¿Seguro que quieres eliminar la consulta de ${consulta.mascota}?`
    );
    if (!confirmar) {
        return;
    }
    try {
        const respuesta = await fetch(`${apiUrl}/${id}`, {
            method: 'DELETE'
        });
        const resultado = await respuesta.json();
        if (!respuesta.ok) {
            throw new Error(resultado.mensaje);
        }
        mostrarMensaje(resultado.mensaje, 'exito');
        if (Number(idConsulta.value) === Number(id)) {
            limpiarFormulario();
        }
        await cargarConsultas();
    } catch (error) {
        mostrarMensaje(error.message || 'No se pudo eliminar', 'error');
        console.log(error);
    }
}
function limpiarFormulario() {
    formulario.reset();
    idConsulta.value = '';
    tituloFormulario.textContent = 'Agregar consulta';
    btnGuardar.textContent = 'Guardar';
    mascota.focus();
}
function mostrarFecha(fechaConsulta) {
    const partes = fechaConsulta.split('-');

    if (partes.length !== 3) {
        return fechaConsulta;
    }
    return `${partes[2]}-${partes[1]}-${partes[0]}`;
}
function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = tipo === 'exito'
        ? 'alert alert-success'
        : 'alert alert-danger';
    setTimeout(() => {
        mensaje.className = 'alert d-none';
        mensaje.textContent = '';
    }, 3000);
}