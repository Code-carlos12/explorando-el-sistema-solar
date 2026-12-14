// Astro, guía flotante: explica paso a paso qué hacer en cada actividad.
// Para cambiar lo que dice Astro, edita GUIA. "bloque" es el número del iframe
// en la página (0 = el primero). El último paso puede llevar "siguiente".
(function(){
  var GUIA={
    'index':[
      {bloque:0,titulo:'¡Hola! Soy Astro',texto:'Te voy a acompañar en toda la misión. Toca <b>Siguiente</b> para avanzar o baja por la página: yo te explico cada parte. Si te estorbo, tócame en la <b>✕</b> y me hago pequeño.'},
      {bloque:1,titulo:'Tu misión tiene 5 pasos',texto:'Lee los objetivos y mira el camino: <b>Aprende → Simula → Practica → Examen → Certificado</b>. Hazlos en ese orden. En cada paso ganas estrellas ⭐ e insignias 🏅.'},
      {bloque:2,titulo:'¿Listo para despegar?',texto:'Empieza por <b>Aprende</b>. También puedes moverte con el menú de arriba cuando quieras.',siguiente:{texto:'Empezar: Aprende 🚀',href:'aprende.html'}}
    ],
    'aprende':[
      {bloque:1,titulo:'Paso 1: Aprende',texto:'Aquí conocerás al Sol y a los 8 planetas. Primero mira el video y después recorre la guía interactiva.'},
      {bloque:2,titulo:'Mira el video',texto:'Toca <b>▶</b> para reproducirlo. Puedes activar los subtítulos con <b>CC</b> y verlo en pantalla completa con <b>⛶</b>. Si algo no te quedó claro, regrésalo.'},
      {bloque:3,titulo:'Recorre la guía interactiva',texto:'Avanza con las <b>flechas</b> y toca todos los <b>botones mágicos ✨</b> para descubrir datos curiosos. No te saltes ninguno: ¡los vas a necesitar en el examen!'},
      {bloque:5,titulo:'Tarjetas de repaso',texto:'Aquí está el resumen: el Sol, los planetas rocosos y gigantes, otros cuerpos, los movimientos de la Tierra y las fases de la Luna. Vuelve a leerlas cuando quieras repasar.'},
      {bloque:6,titulo:'¡Ya aprendiste lo básico!',texto:'Ahora vas a experimentar con las simulaciones.',siguiente:{texto:'Ir a Simula →',href:'simula.html'}}
    ],
    'simula':[
      {bloque:0,titulo:'Paso 2: Simula',texto:'Hay <b>3 simulaciones</b> y cada una tiene <b>3 niveles</b>. Empieza por el <b>Nivel 1</b>: el siguiente se desbloquea al terminarlo. Ganas hasta <b>3 ⭐</b> por nivel y, si te equivocas, te doy una pista.'},
      {bloque:1,titulo:'Simulación 1: Las órbitas',texto:'<b>Nivel 1:</b> toca un planeta de la bandeja y luego su órbita (el círculo). <b>Nivel 2:</b> cambia la velocidad, mira los contadores y responde. <b>Nivel 3:</b> lee el reto y toca la letra (A, B, C o D) donde estará el planeta.'},
      {bloque:2,titulo:'Simulación 2: Tamaños, viajes y peso',texto:'<b>Nivel 1:</b> toca un planeta para compararlo con la Tierra. <b>Nivel 2:</b> elige destino y vehículo y presiona <b>🚀 ¡Despegar!</b> <b>Nivel 3:</b> escribe cuánto pesas (en kg) y mira cuánto pesarías en otros mundos.'},
      {bloque:3,titulo:'Simulación 3: Tierra, Luna y Sol',texto:'<b>Nivel 1:</b> mueve el control para girar la Tierra y mira dónde es de día en Panamá 📍. <b>Nivel 2:</b> mueve la Luna y observa su fase. <b>Nivel 3:</b> ponlos en línea para encontrar los dos eclipses y toca <b>✔ Comprobar</b>.'},
      {bloque:4,titulo:'¡Gran trabajo, científico!',texto:'Si te faltan estrellas, repite un nivel con <b>↺ Repetir nivel</b>. Cuando quieras, sigue con los retos.',siguiente:{texto:'Ir a Practica →',href:'practica.html'}}
    ],
    'practica':[
      {bloque:1,titulo:'Paso 3: Practica',texto:'Hay <b>4 retos</b> y cada uno te da una insignia 🏅. Puedes repetirlos las veces que quieras: si te equivocas, recibes una pista.'},
      {bloque:1,titulo:'Reto A · Ordena los planetas',texto:'Ordena los planetas desde el más cercano al Sol hasta el más lejano. Cuando termines, marca <b>☐ Marcar reto completado</b> para ganar tu insignia.'},
      {bloque:1,titulo:'Reto B · Une cada planeta con su dato',texto:'Une cada planeta con el dato que le corresponde. Al terminar, marca <b>Marcar reto completado</b>.'},
      {bloque:1,titulo:'Reto C · ¿Mito o realidad?',texto:'Lee cada frase y decide si es un <b>mito</b> o una <b>realidad</b>. Al terminar, marca <b>Marcar reto completado</b>.'},
      {bloque:1,titulo:'Reto D · Crucigrama del cielo',texto:'Lee las pistas y completa el crucigrama. Cuando tengas las 4 insignias, ¡estás listo para el examen!'},
      {bloque:2,titulo:'¿Tienes tus 4 insignias?',texto:'Si te falta alguna, vuelve a ese reto. Si ya las tienes, ¡vamos al examen!',siguiente:{texto:'Ir al Examen →',href:'examen.html'}}
    ],
    'examen':[
      {bloque:0,titulo:'Paso 4: Examen',texto:'Antes de empezar, busca un lugar tranquilo. Si dudas de algún tema, repasa las tarjetas de <b>Aprende</b>.'},
      {bloque:1,titulo:'Responde las 10 preguntas',texto:'Son <b>2 preguntas de cada tema</b>. Después de cada respuesta lee la <b>ayuda</b>: así aprendes aunque te equivoques. Con <b>7 o más correctas</b> apruebas. Si no lo logras, repasa y vuelve a intentarlo.'},
      {bloque:2,titulo:'¿Aprobaste?',texto:'Con 7 o más respuestas correctas ya puedes hacer tu certificado.',siguiente:{texto:'Ir al Certificado →',href:'certificado.html'}}
    ],
    'certificado':[
      {bloque:0,titulo:'Paso 5: Certificado',texto:'¡Llegaste al final de la misión! Aquí haces tu certificado y nos cuentas cómo te fue.'},
      {bloque:1,titulo:'Haz tu certificado',texto:'Escribe tu <b>nombre y apellido</b>, toca <b>Generar mi certificado</b> y luego descárgalo en PNG o PDF. Tu nombre no se guarda ni se envía a ningún lado.'},
      {bloque:2,titulo:'Autoevaluación',texto:'Marca cómo te sientes con cada tema y envía el formulario. <b>No es para nota</b> y es anónimo.'},
      {bloque:3,titulo:'¡Felicidades, explorador! 🏅',texto:'Completaste la misión. Puedes volver a cualquier paso cuando quieras para jugar y repasar.',siguiente:{texto:'Volver al Inicio',href:'index.html'}}
    ],
    'para-docentes':[
      {bloque:0,titulo:'Hola, docente',texto:'Aquí encontrará por qué se creó el portal, la estrategia de gamificación, la seguridad, la accesibilidad y la conectividad.'},
      {bloque:1,titulo:'Cómo usarlo en clase',texto:'Siga la misión en orden: <b>Aprende → Simula → Practica → Examen → Certificado</b>. Funciona con proyector para toda la clase o en parejas por dispositivo. Cada estudiante avanza a su ritmo; yo le explico qué hacer en cada página.'},
      {bloque:2,titulo:'Privacidad y conectividad',texto:'El portal no pide datos personales. Pida a sus estudiantes que no escriban datos en ningún campo y que cierren el navegador al terminar si el equipo es compartido.'},
      {bloque:3,titulo:'¿Listo para empezar?',texto:'Puede recorrer la misión como si fuera un estudiante.',siguiente:{texto:'Ir al Inicio',href:'index.html'}}
    ]
  };

  var ASTRO_SVG='<svg viewBox="0 -6 160 196" aria-hidden="true"><rect x="40" y="96" width="80" height="70" rx="30" fill="#fff" stroke="#2b2160" stroke-width="4"/><rect x="116" y="88" width="22" height="46" rx="11" fill="#fff" stroke="#2b2160" stroke-width="4" transform="rotate(-35 127 111)"/><circle cx="138" cy="74" r="12" fill="#fff" stroke="#2b2160" stroke-width="4"/><rect x="14" y="98" width="30" height="52" rx="10" fill="#ff6b2c" stroke="#2b2160" stroke-width="4"/><rect x="58" y="160" width="18" height="24" rx="8" fill="#fff" stroke="#2b2160" stroke-width="4"/><rect x="86" y="160" width="18" height="24" rx="8" fill="#fff" stroke="#2b2160" stroke-width="4"/><rect x="64" y="116" width="34" height="22" rx="6" fill="#6a2fe0"/><circle cx="73" cy="127" r="4" fill="#ffcc33"/><circle cx="88" cy="127" r="4" fill="#38d27f"/><circle cx="80" cy="58" r="50" fill="#fff" stroke="#2b2160" stroke-width="4"/><rect x="44" y="34" width="72" height="50" rx="24" fill="#2b2160"/><circle cx="66" cy="58" r="7" fill="#fff"/><circle cx="94" cy="58" r="7" fill="#fff"/><circle cx="68" cy="56" r="3" fill="#2b2160"/><circle cx="96" cy="56" r="3" fill="#2b2160"/><path d="M68 72 Q80 82 92 72" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="56" cy="70" r="5" fill="#ff8fb1" opacity=".8"/><circle cx="104" cy="70" r="5" fill="#ff8fb1" opacity=".8"/><path d="M52 40 Q60 30 72 32" stroke="#8fb8ff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>';

  var pagina=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
  var pasos=GUIA[pagina];
  if(!pasos)return;
  var bloques=document.querySelectorAll('iframe.bloque');
  var actual=0,bloqueo=0;

  function leer(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function guardar(k,v){try{localStorage.setItem(k,v)}catch(e){}}

  var raiz=document.createElement('aside');
  raiz.className='astro';
  raiz.setAttribute('aria-label','Astro, tu guía');
  raiz.innerHTML=
    '<div class="astro-globo" id="astro-globo">'+
      '<button class="astro-cerrar" type="button" aria-label="Minimizar a Astro">✕</button>'+
      '<p class="astro-paso"></p>'+
      '<div aria-live="polite"><h2 class="astro-titulo"></h2><p class="astro-texto"></p></div>'+
      '<div class="astro-botones">'+
        '<button class="astro-ant" type="button">◀ Anterior</button>'+
        '<button class="astro-sig" type="button">Siguiente ▶</button>'+
        '<a class="astro-ir"></a>'+
      '</div>'+
    '</div>'+
    '<button class="astro-boton" type="button" aria-controls="astro-globo">'+ASTRO_SVG+'</button>';
  document.body.appendChild(raiz);

  var el=function(s){return raiz.querySelector(s)};
  var globo=el('.astro-globo'),btnAstro=el('.astro-boton'),ant=el('.astro-ant'),sig=el('.astro-sig'),ir=el('.astro-ir');

  function mostrar(i){
    actual=Math.max(0,Math.min(pasos.length-1,i));
    var p=pasos[actual];
    el('.astro-paso').textContent='Astro te guía · '+(actual+1)+' de '+pasos.length;
    el('.astro-titulo').textContent=p.titulo;
    el('.astro-texto').innerHTML=p.texto;
    ant.disabled=actual===0;
    sig.hidden=!!p.siguiente&&actual===pasos.length-1;
    sig.disabled=actual===pasos.length-1;
    ir.hidden=!p.siguiente;
    if(p.siguiente){ir.textContent=p.siguiente.texto;ir.href=p.siguiente.href;}
    raiz.classList.remove('habla');void raiz.offsetWidth;raiz.classList.add('habla');
  }

  function irA(i){
    mostrar(i);
    var b=bloques[pasos[actual].bloque];
    if(!b)return;
    bloqueo=Date.now()+1200;// mientras hace scroll, no sincronizar con lo que pasa por pantalla
    b.scrollIntoView({behavior:'smooth',block:'start'});
  }

  function abrir(si){
    raiz.classList.toggle('minimizado',!si);
    btnAstro.setAttribute('aria-expanded',si);
    btnAstro.setAttribute('aria-label',si?'Astro, tu guía':'Abrir la guía de Astro');
    guardar('astroMinimizado',si?'0':'1');
  }

  ant.addEventListener('click',function(){irA(actual-1)});
  sig.addEventListener('click',function(){irA(actual+1)});
  el('.astro-cerrar').addEventListener('click',function(){abrir(false);btnAstro.focus()});
  btnAstro.addEventListener('click',function(){abrir(raiz.classList.contains('minimizado'))});

  // Al bajar por la página, Astro explica el bloque que está en el centro de la pantalla.
  function sincronizar(){
    if(Date.now()<bloqueo)return;
    var doc=document.documentElement,n=-1;
    if(innerHeight+scrollY>=doc.scrollHeight-4){n=bloques.length-1;}
    else{
      var y=innerHeight*0.45;
      for(var i=0;i<bloques.length;i++){var r=bloques[i].getBoundingClientRect();if(r.top<=y&&r.bottom>y){n=i;break;}}
    }
    if(n<0)return;
    // El primer paso de ese bloque; si no tiene, el último paso de un bloque anterior (o el primero de todos).
    var meta=0;
    for(var j=0;j<pasos.length;j++){
      if(pasos[j].bloque===n){meta=j;break;}
      if(pasos[j].bloque<n)meta=j;
    }
    if(pasos[actual].bloque!==pasos[meta].bloque)mostrar(meta);
  }
  var pendiente=false;
  addEventListener('scroll',function(){
    if(pendiente)return;pendiente=true;
    requestAnimationFrame(function(){pendiente=false;sincronizar();});
  },{passive:true});

  mostrar(0);
  abrir(leer('astroMinimizado')!=='1');
})();
