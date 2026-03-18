
const formulario = document.getElementById('formulario-registro');
const password = document.getElementById('contraseña');
const seguridad = document.getElementById('nivelseguridad');
const usuario = document.getElementById('nombreusuario');
const correoElectronico = document.getElementById('correo');

password.addEventListener('input', () => {
  const valor = password.value;
  let fortaleza = 0;

  if (valor.length > 7)      fortaleza += 20;
  if (valor.match(/[A-Z]/))  fortaleza += 25;
  if (valor.match(/[0-9]/))  fortaleza += 25;
  if (valor.match(/[^A-Za-z0-9]/)) fortaleza += 30;

  seguridad.style.width = fortaleza + '%';

  if (fortaleza < 40)       seguridad.style.background = '#ef4444';
  else if (fortaleza < 70)  seguridad.style.background = '#f59e0b';
  else                      seguridad.style.background = '#22c55e';
});

formulario.addEventListener('submit', (e) => {
  e.preventDefault();

  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const regexPassword = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

  const usuarioValido = usuario.value.trim().length >= 4;
  const correoValido = regexCorreo.test(correoElectronico.value.trim());
  const passwordValido = regexPassword.test(password.value);

  if (usuarioValido && correoValido && passwordValido) {

    const datosUsuario = {
      nombreusuario: usuario.value,
      email: correoElectronico.value,
      password: password.value,
      fecha: new Date().toLocaleString()
    };

    const usuariosGuardados = JSON.parse(localStorage.getItem('usuarios')) || [];
    usuariosGuardados.push(datosUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuariosGuardados));

    alert(`Registro exitoso. Total de usuarios registrados: ${usuariosGuardados.length}`);
    console.log('Todos los usuarios:', usuariosGuardados);

    formulario.reset();
    seguridad.style.width = '0%';

  } else {
    alert('Por favor, corrige los errores en el formulario.');
  }
});