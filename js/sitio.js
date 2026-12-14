// Menú móvil y alto automático de los bloques (iframes).
// Se carga en <head> para escuchar los avisos de altura antes de que los bloques terminen de cargar.
(function(){
  // Cada bloque avisa su altura con postMessage (funciona también abriendo
  // los archivos con doble clic, file://, donde no se puede leer el iframe).
  addEventListener('message',function(e){
    var h=e.data&&e.data.bloqueAltura;
    if(!(h>0))return;
    var bloques=document.querySelectorAll('iframe.bloque');
    for(var i=0;i<bloques.length;i++){
      if(bloques[i].contentWindow===e.source){
        bloques[i].style.height=h+'px';
        bloques[i].setAttribute('scrolling','no');
        break;
      }
    }
  });

  document.addEventListener('DOMContentLoaded',function(){
    var cab=document.querySelector('.cabecera'),btn=document.querySelector('.menu-btn');
    if(cab&&btn){
      btn.addEventListener('click',function(){
        var abierto=cab.classList.toggle('abierto');
        btn.setAttribute('aria-expanded',abierto);
        btn.setAttribute('aria-label',abierto?'Cerrar menú':'Abrir menú');
      });
    }
  });
})();
