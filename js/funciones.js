// Ruta Viva Viajes - funciones comunes
const APRENDICES=[
["1216727567","ANGELICA MARIA GIRALDO TORRES","Planificador de bodas"],["1025887328","CAROLINA ZAPATA OSPINA","Academia de Baile"],
["1022147104","DANIEL ESTEBAN ARRIETA GUERRA","Empresa Turismo"],["4867299","DARWUI ELIZANDE JIMÉNEZ LLOVERÁ","Veterinaria"],
["1083051182","ENDRY ALEJANDRO BERRIO VEITIA","Venta de Automóviles"],["1000205536","GEARLY LINEY ESPINOSA DOMICO","Venta de instrumentos musicales"],
["1007317543","GEIDY JOHANA RODRIGUEZ POSADA","Eventos"],["1031941668","JERONIMO GARCIA ARISTIZABAL","Venta de comics"],
["1002854511","JHON EDWIN RAMIREZ ARBOLEDA","Estudio de tatuajes"],["1006987032","JOHAN SEBASTIAN USME GÓMEZ","Gimnasio"],
["1078002158","JUAN CAMILO GUTIERREZ HENAO","Restaurante"],["1027941220","JUAN DAVID QUEJADA MENDOZA","Venta de videojuegos"],
["1000889107","JUAN PABLO BEDOYA TORRES","Consultorio odontológico"],["1023374102","LUNA SOFA ISAZA MORA","Comidas rápidas"],
["1033182661","MIGUEL CORDOBA ACEVEDO","Institución educativa"],["1017922431","SAMUEL OSORIO FRANCO","Biblioteca"]];

const leer=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};

function iniciarSesion(){
 const sesion=sessionStorage.getItem('sesion'),btn=document.getElementById('btnSesion');
 if(sesion){btn.textContent='Cerrar sesión ('+sesion+')';btn.removeAttribute('data-bs-toggle');btn.removeAttribute('data-bs-target');
  btn.onclick=()=>{sessionStorage.removeItem('sesion');location.href='index.html'}}
 document.getElementById('formLogin').addEventListener('submit',e=>{
  e.preventDefault();
  const u=lUser.value.trim(),p=lPass.value;
  const ok=(u==='admin'&&p==='1234')||leer('usuarios',[]).some(x=>x.usuario===u&&x.clave===p);
  if(!ok){lError.classList.remove('d-none');return}
  sessionStorage.setItem('sesion',u);location.href='registro.html';
 });
}

function iniciarRegistro(){
 const sesion=sessionStorage.getItem('sesion'),nuevo=new URLSearchParams(location.search).has('nuevo');
 const panelTabla=document.getElementById('panelTabla'),panelForm=document.getElementById('panelForm');
 if(!sesion&&!nuevo){document.getElementById('sinSesion').classList.remove('d-none');return}
 if(sesion){panelTabla.classList.remove('d-none');pintarTabla()}
 if(nuevo)panelForm.classList.remove('d-none');
 document.getElementById('btnNuevo')?.addEventListener('click',()=>{panelForm.classList.toggle('d-none');panelForm.scrollIntoView({behavior:'smooth'})});
 const f=document.getElementById('formRegistro');
 f.addEventListener('submit',e=>{
  e.preventDefault();
  const clave=rClave.value,conf=rConf.value;
  rConf.setCustomValidity(clave!==conf?'No coincide':'');
  const usuarios=leer('usuarios',[]);
  if(usuarios.some(x=>x.usuario===rUsuario.value.trim()))rUsuario.setCustomValidity('Usuario en uso');else rUsuario.setCustomValidity('');
  f.classList.add('was-validated');
  if(!f.checkValidity())return;
  usuarios.push({nombre:rNombre.value.trim(),documento:rDoc.value.trim(),correo:rCorreo.value.trim(),usuario:rUsuario.value.trim(),clave});
  localStorage.setItem('usuarios',JSON.stringify(usuarios));
  f.reset();f.classList.remove('was-validated');
  document.getElementById('okRegistro').classList.remove('d-none');
  if(sesion)pintarTabla();
 });
 rConf.addEventListener('input',()=>rConf.setCustomValidity(''));
}
function pintarTabla(){
 const extra=leer('usuarios',[]).map(u=>[u.documento,u.nombre.toUpperCase(),'Usuario registrado']);
 document.getElementById('cuerpoTabla').innerHTML=[...APRENDICES,...extra].map((r,i)=>
  `<tr><th scope="row">${i+1}</th><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');
}

function iniciarContacto(){
 const f=document.getElementById('formContacto');
 f.addEventListener('submit',e=>{e.preventDefault();f.classList.add('was-validated');
  if(f.checkValidity()){f.reset();f.classList.remove('was-validated');document.getElementById('okContacto').classList.remove('d-none')}});
}
document.addEventListener('DOMContentLoaded',()=>{
 iniciarSesion();
 if(document.getElementById('formRegistro'))iniciarRegistro();
 if(document.getElementById('formContacto'))iniciarContacto();
});
