(function(){
"use strict";
var P="../pages/",$=function(s){return document.querySelector(s)};
var inPages=location.pathname.indexOf("/pages/")>-1;P=inPages?"":"pages/";
var root=document.documentElement;
var AREAS=["Saúde","Educação","Exatas","Humanas","Negócios"];
var C=[
{id:"pedagogia",n:"Pedagogia",d:"4 anos",g:"Licenciatura",m:["Semipresencial"],a:"Educação",p:"2 primeiras parcelas: R$ 59,00"},
{id:"enfermagem",n:"Enfermagem",d:"5 anos",g:"Bacharelado",m:["Presencial"],a:"Saúde",p:"Primeira parcela: R$ 99,00",u:"AC",l:"Rio Branco"},
{id:"administracao",n:"Administração",d:"4 anos",g:"Bacharelado",m:["EAD","Presencial"],a:"Negócios",p:"2 primeiras parcelas: R$ 59,00"},
{id:"farmacia",n:"Farmácia",d:"5 anos",g:"Bacharelado",m:["Semipresencial","Presencial"],a:"Saúde",p:"2 primeiras parcelas: R$ 59,00"},
{id:"contabeis",n:"Ciências Contábeis",d:"4 anos",g:"Bacharelado",m:["EAD"],a:"Negócios",p:"2 primeiras parcelas: R$ 59,00"},
{id:"biomedicina",n:"Biomedicina",d:"4 anos",g:"Bacharelado",m:["Semipresencial"],a:"Saúde",p:"2 primeiras parcelas: R$ 59,00"},
{id:"fisioterapia",n:"Fisioterapia",d:"5 anos",g:"Bacharelado",m:["Semipresencial","Presencial"],a:"Saúde",p:"2 primeiras parcelas: R$ 59,00"},
{id:"direito",n:"Direito",d:"5 anos",g:"Bacharelado",m:["Presencial"],a:"Humanas",p:"Consulte valores (dado de demonstração)",u:"PA",l:"Belém"},
{id:"eng-civil",n:"Engenharia Civil",d:"5 anos",g:"Bacharelado",m:["Presencial"],a:"Exatas",p:"Consulte valores (dado de demonstração)",u:"PA",l:"Belém"},
{id:"sistemas",n:"Sistemas de Informação",d:"4 anos",g:"Bacharelado",m:["EAD"],a:"Exatas",p:"Consulte valores (dado de demonstração)"}];
function loc(c){return c.l?c.l+" – "+c.u:"Digital (todo o Brasil)"}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function norm(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}
function get(k){return new URLSearchParams(location.search).get(k)||""}
function store(k,v){try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
function load(k){try{return localStorage.getItem(k)}catch(e){return null}}

/* Ferramentas de acessibilidade (só aparecem se o JS rodar) */
var tools=$("#tools");
if(tools){
  tools.hidden=false;
  var sizes=[100,112.5,125,150,175],si=Math.max(0,sizes.indexOf(+load("fs")||100));
  var setS=function(d){si=Math.max(0,Math.min(4,si+d));root.style.fontSize=sizes[si]+"%";store("fs",sizes[si])};
  root.style.fontSize=sizes[si]+"%";
  $("#fm").onclick=function(){setS(-1)};$("#fp").onclick=function(){setS(1)};
  var ct=$("#ct"),setC=function(on){ct.setAttribute("aria-pressed",String(on));if(on)root.setAttribute("data-contrast","high");else root.removeAttribute("data-contrast");store("hc",on?"1":null)};
  setC(load("hc")==="1");ct.onclick=function(){setC(ct.getAttribute("aria-pressed")!=="true")};
}

/* Validação acessível: resumo de erros + mensagem por campo */
function validar(form,rules){
  var box=form.querySelector(".erros"),bad=[];
  rules.forEach(function(r){
    var ok=r.ok(form),el=document.getElementById(r.id),er=document.getElementById(r.id+"-erro");
    if(er)er.textContent=ok?"":r.msg;
    if(el&&el.tagName!=="FIELDSET")el.setAttribute("aria-invalid",ok?"false":"true");
    if(!ok)bad.push(r);
  });
  if(bad.length){
    box.hidden=false;
    box.innerHTML='<h2>'+(bad.length===1?'Há 1 erro no formulário':'Há '+bad.length+' erros no formulário')+'</h2><ul>'+bad.map(function(r){return '<li><a href="#'+r.focus+'">'+esc(r.msg)+'</a></li>'}).join("")+'</ul>';
    box.focus();
  }else{box.hidden=true;box.innerHTML=""}
  return !bad.length;
}
document.addEventListener("click",function(e){
  var a=e.target.closest(".erros a");if(!a)return;
  e.preventDefault();var t=document.getElementById(a.getAttribute("href").slice(1));if(t)t.focus();
});
function radio(form,name){return !!form.querySelector("input[name="+name+"]:checked")}
var EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Cursos */
function cardHTML(c){
  return '<li><article class="card"><h3>'+esc(c.n)+'</h3><p>'+c.d+' · '+esc(c.g)+'</p><p>Área: '+esc(c.a)+'</p><p>Local: '+esc(loc(c))+'</p><p>'+(c.m.length>1?'Modalidades: ':'Modalidade: ')+c.m.join(", ")+'</p><p><strong>'+esc(c.p)+'</strong></p><a class="btn" href="'+P+'curso.html?id='+c.id+'">Mais sobre o curso<span class="sr"> de '+esc(c.n)+'</span></a></article></li>';
}
var lista=$("#lista-cursos");
if(lista){
  var sa=$("#area");AREAS.forEach(function(a){sa.add(new Option(a,a))});
  var uf=$("#uf"),cid=$("#cidade"),CIDADES={AC:["Rio Branco"],PA:["Belém","Santarém"],RR:["Boa Vista"]};
  "AC AL AM AP BA CE DF GO MA MG PA PB PE PI PR RJ RN RO RR RS SC SE SP TO".split(" ").forEach(function(u){uf.add(new Option(u,u))});
  uf.addEventListener("change",function(){
    var l=CIDADES[uf.value]||[];cid.length=0;
    if(!uf.value){cid.add(new Option("Escolha um estado primeiro",""));cid.disabled=true;return}
    cid.add(new Option(l.length?"Todas as cidades":"Nenhuma cidade na demonstração",""));
    l.forEach(function(x){cid.add(new Option(x,x))});cid.disabled=!l.length;
  });
  var pm=get("mod");[].forEach.call(document.querySelectorAll("input[name=mod]"),function(i){if(i.value===pm)i.checked=true});
  if(AREAS.indexOf(get("area"))>-1)sa.value=get("area");
  var render=function(){
    var q=norm($("#curso").value.trim()),ar=sa.value;
    var ms=[].map.call(document.querySelectorAll("input[name=mod]:checked"),function(i){return i.value});
    var out=C.filter(function(c){return(!q||norm(c.n).indexOf(q)>-1)&&(!ar||c.a===ar)&&(!uf.value||!c.u||c.u===uf.value)&&(!cid.value||!c.l||c.l===cid.value)&&(!ms.length||ms.some(function(m){return c.m.indexOf(m)>-1}))});
    lista.innerHTML=out.map(cardHTML).join("");
    $("#resultado").textContent=out.length?(out.length===1?"1 curso encontrado.":out.length+" cursos encontrados."):"Nenhum curso encontrado. Altere os filtros e tente novamente.";
  };
  $("#busca").addEventListener("submit",function(e){e.preventDefault();render()});
  render();
}
var dest=$("#destaques");
if(dest)dest.innerHTML=C.slice(0,4).map(cardHTML).join("");

/* Detalhe do curso */
var dc=$("#detalhe");
if(dc){
  var c=C.filter(function(x){return x.id===get("id")})[0];
  if(c){
    document.title=c.n+" | UNAMA";
    dc.innerHTML='<h1 tabindex="-1" data-focus>'+esc(c.n)+'</h1><p class="lead">Descrição de demonstração: formação em '+esc(c.n)+' com foco no mercado de trabalho da região amazônica.</p><dl><dt>Duração</dt><dd>'+c.d+'</dd><dt>Grau</dt><dd>'+esc(c.g)+'</dd><dt>Área</dt><dd>'+esc(c.a)+'</dd><dt>Local</dt><dd>'+esc(loc(c))+'</dd><dt>Modalidade</dt><dd>'+c.m.join(", ")+'</dd><dt>Investimento</dt><dd>'+esc(c.p)+'</dd></dl><p><a class="btn" href="inscricao.html?curso='+c.id+'">Inscrever-se em '+esc(c.n)+'</a></p>';
  }else dc.innerHTML='<h1 tabindex="-1" data-focus>Curso não encontrado</h1><p>Não encontramos este curso. <a href="cursos.html">Volte à lista de cursos</a> e escolha outro.</p>';
}

/* Login */
var lf=$("#login");
if(lf){
  $("#ver").addEventListener("change",function(){$("#senha").type=this.checked?"text":"password"});
  lf.addEventListener("submit",function(e){
    e.preventDefault();
    var ok=validar(lf,[
      {id:"email",focus:"email",msg:"Informe um e-mail válido, como nome@exemplo.com.",ok:function(){return EMAIL.test($("#email").value)}},
      {id:"senha",focus:"senha",msg:"Informe a senha.",ok:function(){return $("#senha").value.length>0}}]);
    if(ok)$("#status").textContent="Demonstração: a autenticação não está implementada neste protótipo.";
  });
}

/* Inscrição */
var inf=$("#inscricao");
if(inf){
  var sc=$("#curso-sel");C.forEach(function(x){sc.add(new Option(x.n,x.id))});sc.value=get("curso");
  inf.addEventListener("submit",function(e){
    e.preventDefault();
    var ok=validar(inf,[
      {id:"nome",focus:"nome",msg:"Informe seu nome completo (nome e sobrenome).",ok:function(){return $("#nome").value.trim().split(/\s+/).length>1}},
      {id:"email",focus:"email",msg:"Informe um e-mail válido, como nome@exemplo.com.",ok:function(){return EMAIL.test($("#email").value)}},
      {id:"tel",focus:"tel",msg:"Informe o telefone com DDD, somente números (10 ou 11 dígitos).",ok:function(){return/^\d{10,11}$/.test($("#tel").value.replace(/[\s()-]/g,""))}},
      {id:"curso-sel",focus:"curso-sel",msg:"Escolha um curso.",ok:function(){return!!sc.value}},
      {id:"mod",focus:"mod-pres",msg:"Escolha uma modalidade.",ok:function(f){return radio(f,"modalidade")}},
      {id:"aceite",focus:"aceite",msg:"Aceite os termos para continuar.",ok:function(){return $("#aceite").checked}}]);
    if(ok)location.href="sucesso.html?nome="+encodeURIComponent($("#nome").value.trim())+"&curso="+encodeURIComponent(sc.value);
  });
}

/* Sucesso */
var sn=$("#s-nome");
if(sn){
  sn.textContent=get("nome")||"candidato(a)";
  var cc=C.filter(function(x){return x.id===get("curso")})[0];
  $("#s-curso").textContent=cc?cc.n:"o curso escolhido";
}

/* Teste vocacional */
var tv=$("#teste");
if(tv){
  var Q=[["Que atividade você mais gosta de fazer?",["Cuidar das pessoas","Ensinar e explicar","Resolver problemas lógicos","Debater ideias e escrever","Organizar e liderar projetos"]],
  ["Em um trabalho em grupo, você costuma…",["Cuidar do bem-estar do time","Ajudar os colegas a aprender","Montar a solução técnica","Pesquisar e argumentar","Dividir tarefas e cobrar prazos"]],
  ["Qual notícia chamaria mais a sua atenção?",["Uma nova descoberta na saúde","Um novo método de ensino","Uma nova tecnologia","Uma mudança nas leis","O crescimento de uma empresa"]],
  ["Onde você se imagina trabalhando?",["Hospital ou clínica","Escola ou universidade","Laboratório ou empresa de tecnologia","Redação, tribunal ou ONG","Escritório ou empresa própria"]]];
  $("#perguntas").innerHTML=Q.map(function(q,i){
    return '<fieldset id="q'+i+'" aria-describedby="q'+i+'-erro"><legend>'+(i+1)+'. '+esc(q[0])+'</legend><div class="opts">'+q[1].map(function(o,j){return '<label><input type="radio" id="q'+i+'-'+j+'" name="q'+i+'" value="'+j+'"> '+esc(o)+'</label>'}).join("")+'</div><p class="erro" id="q'+i+'-erro"></p></fieldset>';
  }).join("");
  tv.addEventListener("submit",function(e){
    e.preventDefault();
    var ok=validar(tv,Q.map(function(q,i){return{id:"q"+i,focus:"q"+i+"-0",msg:"Responda a pergunta "+(i+1)+".",ok:function(f){return radio(f,"q"+i)}}}));
    if(!ok)return;
    var t=[0,0,0,0,0];Q.forEach(function(q,i){t[+tv.querySelector("input[name=q"+i+"]:checked").value]++});
    var best=t.indexOf(Math.max.apply(null,t)),r=$("#resultado-tv");
    r.hidden=false;
    r.innerHTML='<h2 tabindex="-1" id="rt">Sua área de maior afinidade: '+AREAS[best]+'</h2><p>Este resultado é uma sugestão de demonstração e não substitui orientação profissional.</p><p><a class="btn" href="cursos.html?area='+encodeURIComponent(AREAS[best])+'">Ver cursos de '+AREAS[best]+'</a></p>';
    $("#rt").focus();
  });
}

/* FAQ (texto de demonstração) */
var faq=$("#faq");
if(faq){
  var FAQ=["Como funciona o processo seletivo?","A instituição possui PROUNI, FIES ou algum financiamento?","Quais modalidades de ensino são oferecidas?","A instituição é reconhecida pelo MEC?","Como posso entrar em contato?","Existe algum programa de bolsas de estudo?"];
  faq.innerHTML=FAQ.map(function(q,i){
    return '<h3><button type="button" aria-expanded="false" aria-controls="faq-p'+i+'" id="faq-b'+i+'"><span>'+esc(q)+'</span><span aria-hidden="true">+</span></button></h3><div class="panel" id="faq-p'+i+'" role="region" aria-labelledby="faq-b'+i+'" hidden><p>Texto de demonstração. A resposta oficial deve ser fornecida pela UNAMA.</p></div>';
  }).join("");
  faq.addEventListener("click",function(e){
    var b=e.target.closest("button");if(!b)return;
    var open=b.getAttribute("aria-expanded")==="true";
    b.setAttribute("aria-expanded",String(!open));
    b.lastChild.textContent=open?"+":"−";
    document.getElementById(b.getAttribute("aria-controls")).hidden=open;
  });
}

var fx=$("[data-focus]");if(fx)fx.focus();
})();
