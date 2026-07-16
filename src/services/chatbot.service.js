function generarRespuesta(m){m=(m||'').toLowerCase().trim();
if(m==='hola'||m==='menu') return 'Bienvenido\n1.Horarios\n2.Proyectos';
if(m==='1') return 'Horario: Lunes y miércoles 2pm-4pm';
if(m==='2') return 'Proyecto: problema, objetivos, alcance, cronograma.';
return 'No comprendí. Escriba MENU.';}
module.exports={generarRespuesta};