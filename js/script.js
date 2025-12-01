 const form = document.querySelector('.form');

    form.addEventListener('submit', function(event) {

        const nombre = document.querySelector('#nombre').value.trim();
        const motivo = document.querySelector('#motivo').value.trim();
        const correo = document.querySelector('#correo').value.trim();

        if (nombre === '' || motivo === '' || correo === '') {
            alert('Por favor, completa todos los campos.');
            event.preventDefault(); 
        } else {
            alert('¡Formulario enviado correctamente!');
        }
    });
