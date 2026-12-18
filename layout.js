(function(){
  var U='https://primary.jwwb.nl/public/t/a/q/temp-ckoirnygwiviqjzrtozy/';
  var links=[['/','Inicio'],['/terapias-individuales','Terapias Individuales'],['/talleres-grupales','Talleres Grupales'],['/quien-soy','¿Quién soy?'],['/preguntas-frecuentes','Preguntas Frecuentes'],['/blog','Blog'],['/metodo-sakura','Método Sakura']];
  var p=location.pathname.replace(/\.html$/,'').replace(/\/index$/,'/').replace(/\/$/,'')||'/';
  var nav=links.map(function(l){var act=(l[0]==='/'?p==='/':p.indexOf(l[0])===0);return '<a href="'+l[0]+'"'+(act?' class="active"':'')+'>'+l[1]+'</a>';}).join('');
  var h=document.getElementById('header');
  if(h){h.outerHTML='<header class="site-header"><a class="brand" href="/"><img src="'+U+'logo-javier-de-molina-sin-texto-high-l8nd3s.jpg" alt="Logo Paloma Prada"><span>Paloma Prada</span></a><br><button class="menu-toggle" onclick="document.querySelector(\'.menu\').classList.toggle(\'open\')">☰ Menú</button><nav class="menu">'+nav+'</nav></header>';}
  var f=document.getElementById('footer');
  if(f){f.outerHTML='<footer class="site-footer">© '+new Date().getFullYear()+' Paloma Prada <a href="/aviso-legal">Aviso Legal</a><a href="/politica-de-privacidad">Política de Privacidad</a></footer>';}
})();
