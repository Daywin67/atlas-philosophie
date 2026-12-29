const currents = [
{id:"presoc",name:"Présocratiques",start:-600,end:-400,trad:"Europe",theme:"Métaphysique",desc:"Recherche d'un principe rationnel (archè) pour expliquer la nature et le devenir.",color:"#b49a6a"},
{id:"socr",name:"Socratisme & platonisme",start:-450,end:250,trad:"Europe",theme:"Connaissance",desc:"Dialogue, examen de soi, théorie des Formes et recherche du juste.",color:"#9d8053"},
{id:"arist",name:"Aristotélisme",start:-380,end:600,trad:"Europe",theme:"Métaphysique",desc:"Logique, causalité, vertu, politique et étude systématique du vivant.",color:"#8c9b8c"},
{id:"hell",name:"Écoles hellénistiques",start:-330,end:300,trad:"Europe",theme:"Éthique",desc:"Stoïcisme, épicurisme et scepticisme : apprendre à vivre et à juger.",color:"#b68a72"},
{id:"neo",name:"Néoplatonisme",start:200,end:700,trad:"Europe",theme:"Métaphysique",desc:"Hiérarchie du réel et cheminement de l'âme vers l'unité.",color:"#9b8aaf"},
{id:"conf",name:"Confucianismes",start:-500,end:2025,trad:"Asie de l'Est",theme:"Éthique",desc:"Éthique relationnelle, rites, éducation et gouvernement par la vertu.",color:"#bd8d55"},
{id:"dao",name:"Daoïsmes",start:-400,end:2025,trad:"Asie de l'Est",theme:"Métaphysique",desc:"Non-agir, spontanéité, transformation et accord avec le Dao.",color:"#78988c"},
{id:"bouddh",name:"Bouddhismes philosophiques",start:-500,end:2025,trad:"Inde",theme:"Conscience",desc:"Impermanence, non-soi, souffrance et analyse de l'expérience.",color:"#b78d77"},
{id:"ved",name:"Vedānta & écoles indiennes",start:-300,end:2025,trad:"Inde",theme:"Métaphysique",desc:"Conscience, réalité ultime, connaissance et libération.",color:"#c09c54"},
{id:"islam",name:"Falsafa & kalām",start:800,end:1300,trad:"Monde islamique",theme:"Connaissance",desc:"Dialogue entre philosophie grecque, théologie, médecine et sciences.",color:"#648b9c"},
{id:"scol",name:"Scolastique",start:1050,end:1500,trad:"Europe",theme:"Religion & spiritualité",desc:"Articulation de la raison, de la foi et de la méthode disputative.",color:"#a08d78"},
{id:"human",name:"Humanismes & Renaissance",start:1350,end:1650,trad:"Europe",theme:"Politique",desc:"Retour aux textes, dignité humaine, éducation et renouvellement politique.",color:"#b69a67"},
{id:"ratio",name:"Rationalisme",start:1600,end:1800,trad:"Europe",theme:"Connaissance",desc:"La raison et les idées structurent l'accès à la connaissance.",color:"#6f8fa7"},
{id:"emp",name:"Empirisme",start:1600,end:1800,trad:"Europe",theme:"Connaissance",desc:"L'expérience sensible et l'observation fondent le savoir.",color:"#7d9a8b"},
{id:"lum",name:"Lumières",start:1700,end:1820,trad:"Europe",theme:"Politique",desc:"Critique de l'autorité, autonomie, progrès et réforme des institutions.",color:"#c2a15f"},
{id:"kant",name:"Criticisme",start:1780,end:1850,trad:"Europe",theme:"Connaissance",desc:"Examen des conditions et des limites de la connaissance et de la morale.",color:"#8e8db0"},
{id:"ideal",name:"Idéalisme allemand",start:1780,end:1850,trad:"Europe",theme:"Métaphysique",desc:"Sujet, histoire, liberté et développement de l'esprit.",color:"#9c7e9c"},
{id:"util",name:"Utilitarisme",start:1780,end:2025,trad:"Europe",theme:"Éthique",desc:"Évaluation des actions par leurs conséquences et le bien-être.",color:"#72968d"},
{id:"marx",name:"Marxisme & critiques sociales",start:1840,end:2025,trad:"Europe",theme:"Société & pouvoir",desc:"Capitalisme, classes, idéologie, exploitation et émancipation.",color:"#bd7565"},
{id:"pos",name:"Positivismes & sciences sociales",start:1830,end:1930,trad:"Europe",theme:"Science & technique",desc:"Étude scientifique des sociétés et confiance dans les méthodes positives.",color:"#7d9eb0"},
{id:"prag",name:"Pragmatisme",start:1870,end:2025,trad:"Europe",theme:"Connaissance",desc:"Sens des idées par leurs effets pratiques, enquête et expérimentation.",color:"#7d9b91"},
{id:"phen",name:"Phénoménologies",start:1900,end:2025,trad:"Europe",theme:"Conscience",desc:"Description de l'expérience vécue, du corps et de l'intentionnalité.",color:"#a18baf"},
{id:"exist",name:"Existentialismes",start:1930,end:1980,trad:"Europe",theme:"Éthique",desc:"Liberté, responsabilité, angoisse, engagement et finitude.",color:"#b38a72"},
{id:"anal",name:"Philosophie analytique",start:1900,end:2025,trad:"Europe",theme:"Logique & raisonnement",desc:"Analyse du langage, logique, argumentation et clarification conceptuelle.",color:"#6f91a9"},
{id:"crit",name:"Théorie critique",start:1920,end:2025,trad:"Europe",theme:"Société & pouvoir",desc:"Critique des formes de domination, de la culture de masse et de la rationalité instrumentale.",color:"#b16e63"},
{id:"struct",name:"Structuralismes & poststructuralismes",start:1950,end:2005,trad:"Europe",theme:"Société & pouvoir",desc:"Structures du langage, savoirs, discours, normes et pouvoir.",color:"#9b8ca5"},
{id:"decol",name:"Pensées décoloniales & postcoloniales",start:1950,end:2025,trad:"Afrique & diasporas",theme:"Société & pouvoir",desc:"Colonialité, race, émancipation, subalternité et pluralité des modernités.",color:"#bd8b55"},
{id:"fem",name:"Féminismes & philosophies du genre",start:1790,end:2025,trad:"Europe",theme:"Société & pouvoir",desc:"Critique des hiérarchies de sexe et de genre, du sujet et des normes.",color:"#b77d91"},
{id:"env",name:"Philosophies de l'environnement",start:1960,end:2025,trad:"Europe",theme:"Science & technique",desc:"Valeur du vivant, limites écologiques et responsabilité envers les générations futures.",color:"#75977c"},
{id:"tech",name:"Philosophie du numérique & des techniques",start:1980,end:2025,trad:"Europe",theme:"Science & technique",desc:"Technique, automatisation, données, IA et transformation de l'expérience humaine.",color:"#638ca4"}
];
const people = [
["Thalès",-624,"presoc","Europe","L'eau comme principe explicatif du réel.","Fragments et témoignages"],
["Héraclite",-535,"presoc","Europe","Le devenir et la tension des contraires structurent le monde.","Fragments"],
["Parménide",-515,"presoc","Europe","La pensée interroge l'être et les voies de la vérité.","De la nature"],
["Pythagore",-570,"presoc","Europe","Le nombre et l'harmonie comme principes d'intelligibilité.","Fragments et témoignages"],
["Socrate",-470,"socr","Europe","L'examen de soi et le dialogue comme pratiques philosophiques.","Apologie de Socrate"],
["Platon",-427,"socr","Europe","Les Formes, la connaissance et la justice comme objets de recherche.","La République"],
["Aristote",-384,"arist","Europe","Logique, causes, vertu, politique et sciences du vivant.","Éthique à Nicomaque"],
["Épicure",-341,"hell","Europe","La philosophie comme thérapie des désirs et des peurs.","Lettre à Ménécée"],
["Zénon de Citium",-334,"hell","Europe","La vertu et l'accord avec la nature comme voie de liberté.","Fragments stoïciens"],
["Pyrrhon",-360,"hell","Europe","La suspension du jugement comme voie vers la tranquillité.","Témoignages"],
["Plotin",204,"neo","Europe","Le réel procède de l'Un selon une hiérarchie de niveaux.","Ennéades"],
["Confucius",-551,"conf","Asie de l'Est","Rites, humanité et responsabilité dans les relations.","Entretiens"],
["Laozi",-500,"dao","Asie de l'Est","Le Dao, le non-agir et la simplicité comme sagesse.","Dao De Jing"],
["Zhuangzi",-369,"dao","Asie de l'Est","Relativité des perspectives et liberté de l'esprit.","Zhuangzi"],
["Bouddha",-480,"bouddh","Inde","La souffrance, l'impermanence et la voie de sa cessation.","Discours attribués"],
["Nāgārjuna",150,"bouddh","Inde","La vacuité et la coproduction conditionnée.","Stances du milieu"],
["Śaṅkara",788,"ved","Inde","Non-dualité et identité ultime de l'ātman et du brahman.","Commentaire aux Brahma-sūtra"],
["Al-Kindī",801,"islam","Monde islamique","La philosophie grecque est traduite et retravaillée en arabe.","Sur la philosophie première"],
["Al-Fārābī",872,"islam","Monde islamique","Logique, cité vertueuse et articulation des savoirs.","La Cité vertueuse"],
["Avicenne",980,"islam","Monde islamique","Distinction entre essence et existence ; métaphysique et médecine.","Livre de la guérison"],
["Averroès",1126,"islam","Monde islamique","Commentaire d'Aristote et réflexion sur raison et révélation.","Discours décisif"],
["Augustin",354,"scol","Europe","Intériorité, temps, mémoire et volonté dans la pensée chrétienne.","Confessions"],
["Thomas d'Aquin",1225,"scol","Europe","Synthèse entre aristotélisme et théologie chrétienne.","Somme théologique"],
["Ibn Khaldūn",1332,"islam","Monde islamique","Analyse historique des sociétés, du pouvoir et de la cohésion.","Muqaddima"],
["Machiavel",1469,"human","Europe","Autonomie du politique et analyse réaliste du pouvoir.","Le Prince"],
["Montaigne",1533,"human","Europe","Scepticisme, expérience de soi et pluralité des coutumes.","Essais"],
["Descartes",1596,"ratio","Europe","Doute méthodique, sujet pensant et fondation du savoir.","Méditations métaphysiques"],
["Spinoza",1632,"ratio","Europe","Dieu ou la Nature ; liberté par la compréhension des causes.","Éthique"],
["Leibniz",1646,"ratio","Europe","Pluralité des substances, raison suffisante et harmonie.","Monadologie"],
["Hobbes",1588,"emp","Europe","L'État comme réponse au conflit et à l'insécurité.","Léviathan"],
["Locke",1632,"emp","Europe","Expérience, identité personnelle et gouvernement limité.","Essai sur l'entendement humain"],
["Hume",1711,"emp","Europe","Critique de la causalité et analyse des croyances.","Enquête sur l'entendement humain"],
["Rousseau",1712,"lum","Europe","Inégalités, volonté générale et liberté politique.","Du contrat social"],
["Voltaire",1694,"lum","Europe","Tolérance, critique du fanatisme et liberté de penser.","Traité sur la tolérance"],
["Kant",1724,"kant","Europe","Conditions de l'expérience et autonomie morale.","Critique de la raison pure"],
["Mary Wollstonecraft",1759,"fem","Europe","Égalité intellectuelle et politique des femmes.","Défense des droits de la femme"],
["Hegel",1770,"ideal","Europe","La liberté se réalise dans l'histoire et les institutions.","Phénoménologie de l'esprit"],
["Bentham",1748,"util","Europe","Le principe d'utilité comme critère de législation.","Introduction aux principes de morale et de législation"],
["John Stuart Mill",1806,"util","Europe","Liberté individuelle et utilité sociale.","De la liberté"],
["Marx",1818,"marx","Europe","Critique de l'économie politique et matérialisme historique.","Le Capital"],
["Engels",1820,"marx","Europe","Analyse des rapports sociaux et du capitalisme industriel.","La Situation de la classe laborieuse"],
["Auguste Comte",1798,"pos","Europe","Projet d'une science positive de la société.","Cours de philosophie positive"],
["Kierkegaard",1813,"exist","Europe","Subjectivité, choix, angoisse et engagement existentiel.","Crainte et tremblement"],
["Nietzsche",1844,"exist","Europe","Généalogie des valeurs et critique de la morale.","Généalogie de la morale"],
["William James",1842,"prag","Europe","Vérité, expérience et conséquences pratiques des idées.","Le Pragmatisme"],
["John Dewey",1859,"prag","Europe","Démocratie et éducation comme enquêtes collectives.","Démocratie et éducation"],
["Husserl",1859,"phen","Europe","Retour à l'expérience et analyse de l'intentionnalité.","Méditations cartésiennes"],
["Freud",1856,"phen","Europe","L'inconscient transforme la compréhension du sujet.","L'Interprétation du rêve"],
["Bertrand Russell",1872,"anal","Europe","Logique, langage et connaissance scientifique.","Problèmes de philosophie"],
["Ludwig Wittgenstein",1889,"anal","Europe","Les limites du langage et les jeux de langage.","Recherches philosophiques"],
["Simone de Beauvoir",1908,"fem","Europe","Le genre comme situation historique et sociale.","Le Deuxième Sexe"],
["Hannah Arendt",1906,"crit","Europe","Action, pluralité, totalitarisme et espace public.","Condition de l'homme moderne"],
["Simone Weil",1909,"crit","Europe","Attention, travail, force et obligation envers autrui.","L'Enracinement"],
["Jean-Paul Sartre",1905,"exist","Europe","Liberté, responsabilité et mauvaise foi.","L'Être et le Néant"],
["Albert Camus",1913,"exist","Europe","L'absurde, la révolte et la solidarité.","L'Homme révolté"],
["Theodor Adorno",1903,"crit","Europe","Critique de la raison instrumentale et de l'industrie culturelle.","Dialectique négative"],
["Michel Foucault",1926,"struct","Europe","Savoirs, institutions et pouvoir façonnent les sujets.","Surveiller et punir"],
["Jacques Derrida",1930,"struct","Europe","Déconstruction des oppositions conceptuelles et de leurs hiérarchies.","De la grammatologie"],
["Frantz Fanon",1925,"decol","Afrique & diasporas","Colonialisme, aliénation et décolonisation des subjectivités.","Les Damnés de la terre"],
["Edward Said",1935,"decol","Afrique & diasporas","L'orientalisme comme production de savoir et de pouvoir.","L'Orientalisme"],
["Judith Butler",1956,"fem","Europe","Performativité du genre et critique des normes identitaires.","Trouble dans le genre"],
["Donna Haraway",1944,"tech","Europe","Hybridation humain-machine et savoirs situés.","Manifeste cyborg"],
["Achille Mbembe",1957,"decol","Afrique & diasporas","Nécropolitique, postcolonie et gouvernement des vies.","Critique de la raison nègre"],
["Amartya Sen",1933,"util","Inde","Capabilités, justice et libertés réelles.","L'Idée de justice"],
["Byung-Chul Han",1959,"crit","Asie de l'Est","Performance, transparence et fatigue dans les sociétés contemporaines.","La Société de la fatigue"],
["Hartmut Rosa",1965,"crit","Europe","Accélération sociale et recherche de résonance.","Résonance"],
["Bernard Stiegler",1952,"tech","Europe","Technique, mémoire, attention et devenir des sociétés.","La Technique et le temps"],
["Luciano Floridi",1964,"tech","Europe","Éthique de l'information et environnements numériques.","The Ethics of Information"],
["Yuk Hui",1982,"tech","Asie de l'Est","Pluralité des cosmotechnies et critique de l'universalité technique.","The Question Concerning Technology in China"],
["Kate Crawford",1970,"tech","Europe","Matérialité, extraction et politique des systèmes d'IA.","Atlas of AI"],
["Martha Nussbaum",1947,"util","Europe","Capabilités, émotions et justice sociale.","Frontiers of Justice"]
];
// Correct a deliberately human-readable year value typo before rendering.
people.find(p=>p[0]==="Kate Crawford")[1]=1970;

const relations = [
["influence","Platon → Plotin → Augustin","Réceptions successives du platonisme dans les traditions antiques tardives et chrétiennes."],
["influence","Aristote → Avicenne → Averroès → scolastique latine","Traductions, commentaires et transformations de l'aristotélisme."],
["influence","Stoïcisme → humanismes → philosophies modernes","Réappropriations de l'éthique stoïcienne, notamment autour de la maîtrise de soi."],
["influence","Hume → Kant","Kant explique que la critique humienne l'a tiré de son « sommeil dogmatique »."],
["influence","Hegel → Marx → théorie critique","Reprise critique de la dialectique et de l'analyse historique."],
["influence","Phénoménologie → existentialismes","L'analyse de l'expérience vécue nourrit les philosophies de l'existence."],
["influence","Nietzsche → Foucault","La généalogie devient une méthode de critique des valeurs et des dispositifs de pouvoir."],
["opposition","Rationalisme ⇄ empirisme","La raison seule peut-elle fonder le savoir, ou l'expérience est-elle première ?"],
["opposition","Platon ⇄ Aristote","Formes séparées et intelligibilité du monde, ou étude des substances et des causes ?"],
["opposition","Libéralisme ⇄ marxisme","Droits individuels et marché, ou critique des rapports de classe et de propriété ?"],
["opposition","Universalisme ⇄ relativisme","Existe-t-il des normes valables partout, ou sont-elles toujours situées ?"],
["opposition","Existentialisme ⇄ structuralisme","Le sujet est-il d'abord liberté, ou est-il constitué par des structures ?"]
];
const $=s=>document.querySelector(s), svgNS="http://www.w3.org/2000/svg";
const minYear=-600,maxYear=2025;
let currentYear=2025,playing=false,timer=null,selected=null;
const traditionFilter=$("#traditionFilter"),themeFilter=$("#themeFilter"),search=$("#search");
function yearLabel(y){return y<0?`${Math.abs(y)} av. J.-C.`:`${y}`;}
function xScale(y,left,width){return left+(y-minYear)/(maxYear-minYear)*width;}
function el(tag,attrs={},parent){const n=document.createElementNS(svgNS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(parent)parent.appendChild(n);return n;}
function textNode(parent,x,y,text,cls,attrs={}){const t=el("text",{x,y,class:cls,...attrs},parent);t.textContent=text;return t;}
function filteredCurrents(){const q=search.value.toLowerCase();return currents.filter(c=>(traditionFilter.value==="all"||c.trad===traditionFilter.value)&&(themeFilter.value==="all"||c.theme===themeFilter.value)&&(!q||`${c.name} ${c.desc}`.toLowerCase().includes(q)));}
function filteredPeople(){const q=search.value.toLowerCase();return people.filter(p=>(traditionFilter.value==="all"||p[3]===traditionFilter.value)&&(!q||`${p[0]} ${p[5]} ${p[6]}`.toLowerCase().includes(q)));}
function draw(){
 const svg=$("#timeline");svg.replaceChildren();
 const W=1100,left=180,right=24,top=38,laneH=27,rowGap=8,width=W-left-right;
 const cs=filteredCurrents().filter(c=>c.start<=currentYear);
 const ps=filteredPeople().filter(p=>p[1]<=currentYear);
 const H=top+cs.length*(laneH+rowGap)+70;svg.setAttribute("viewBox",`0 0 ${W} ${Math.max(260,H)}`);
 // axis and grid
 for(let y=-500;y<=2000;y+=250){const x=xScale(y,left,width);el("line",{x1:x,y1:22,x2:x,y2:H-28,stroke:"#e9e7e0","stroke-width":1},svg);textNode(svg,x,16,y<0?`${Math.abs(y)} av.`:`${y}`,"axis-label",{"text-anchor":"middle"});}
 const rowY={};
 cs.forEach((c,i)=>{
   const y=top+i*(laneH+rowGap);rowY[c.id]=y;
   el("rect",{x:left,y,width,height:laneH,class:"lane-bg"},svg);
   textNode(svg,left-12,y+17,c.name,"lane-label",{"text-anchor":"end"});
   const x1=xScale(c.start,left,width),x2=xScale(Math.min(c.end,currentYear),left,width);
   const bar=el("rect",{x:x1,y:y+5,width:Math.max(3,x2-x1),height:17,fill:c.color,class:"period-bar",tabindex:0,role:"button"},svg);
   bar.addEventListener("click",()=>showDetail({type:"current",id:c.id}));
   bar.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showDetail({type:"current",id:c.id});}});
   bar.appendChild(document.createElementNS(svgNS,"title")).textContent=`${c.name} (${yearLabel(c.start)} – ${yearLabel(c.end)})`;
 });
 // People dots are placed on their current lane; slight vertical offset avoids exact overlap.
 const peopleByCurrent={};ps.forEach(p=>(peopleByCurrent[p[2]]??=[]).push(p));
 Object.entries(peopleByCurrent).forEach(([cid,list])=>{
   const base=rowY[cid];if(base===undefined)return;const c=currents.find(x=>x.id===cid);
   list.forEach((p,i)=>{
     const x=xScale(p[1],left,width),y=base+13+(i%3-1)*5;
     const dot=el("circle",{cx:x,cy:y,r:selected?.type==="person"&&selected.name===p[0]?6:4.2,fill:c.color,class:"author-dot",tabindex:0,role:"button"},svg);
     dot.addEventListener("click",()=>showDetail({type:"person",name:p[0]}));
     dot.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showDetail({type:"person",name:p[0]});}});
     dot.appendChild(document.createElementNS(svgNS,"title")).textContent=`${p[0]} (${yearLabel(p[1])})`;
     if(list.length<7||i%2===0)textNode(svg,x+7,y-6,p[0],"author-label");
   });
 });
 $("#periodLabel").textContent=`De ${yearLabel(minYear)} à ${yearLabel(currentYear)}`;
 $("#yearValue").textContent=yearLabel(currentYear);
 $("#yearRange").value=currentYear;
}
function showDetail(sel){
 selected=sel;let title,meta,desc,work,extra;
 if(sel.type==="current"){const c=currents.find(x=>x.id===sel.id);title=c.name;meta=`${yearLabel(c.start)} — ${yearLabel(c.end)} · ${c.trad} · ${c.theme}`;desc=c.desc;work="Courant intellectuel";extra="Période indicative. Un courant rassemble des auteurs parfois très différents ; cette fiche donne un repère général.";}
 else{const p=people.find(x=>x[0]===sel.name);const c=currents.find(x=>x.id===p[2]);title=p[0];meta=`${yearLabel(p[1])} · ${p[3]} · ${c?.name||"Tradition"}`;desc=p[5];work=p[6];extra="Les dates des penseurs anciens sont parfois approximatives. L'appartenance à un courant est un repère de lecture, pas une étiquette exclusive.";}
 $("#detailPanel").innerHTML=`<div class="detail-content"><div><div class="detail-meta">${meta}</div><h3>${title}</h3><div class="detail-meta">${sel.type==="current"?"Courant philosophique":"Penseur / penseuse"}</div></div><p>${desc}<br><br>${extra}</p><div class="detail-work"><b>${sel.type==="current"?"Repère de lecture":"Œuvre repère"}</b>${work}</div></div>`;
 draw();
}
function renderCurrents(){const grid=$("#currentGrid");grid.innerHTML="";filteredCurrents().forEach(c=>{const a=document.createElement("article");a.className="current-card";a.innerHTML=`<div class="period">${yearLabel(c.start)} — ${yearLabel(c.end)}</div><h3>${c.name}</h3><p>${c.desc}</p><span class="tag">${c.trad} · ${c.theme}</span>`;a.addEventListener("click",()=>{showDetail({type:"current",id:c.id});$("#chronologie").scrollIntoView({behavior:"smooth"});});grid.appendChild(a);});}
function renderRelations(){const list=$("#relationList");list.innerHTML="";relations.forEach(r=>{const row=document.createElement("div");row.className="relation-row";row.innerHTML=`<span class="kind ${r[0]}">${r[0]==="influence"?"Influence":"Opposition"}</span><p><b>${r[1]}</b> — ${r[2]}</p>`;list.appendChild(row);});}
function refresh(){draw();renderCurrents();}
[traditionFilter,themeFilter].forEach(x=>x.addEventListener("change",refresh));search.addEventListener("input",refresh);
$("#yearRange").addEventListener("input",e=>{currentYear=+e.target.value;draw();});
$("#back100").addEventListener("click",()=>{currentYear=Math.max(minYear,currentYear-100);draw();});
$("#forward100").addEventListener("click",()=>{currentYear=Math.min(maxYear,currentYear+100);draw();});
$("#play").addEventListener("click",()=>{playing=!playing;$("#play").textContent=playing?"Ⅱ Pause":"▶ Lire la frise";if(playing){timer=setInterval(()=>{currentYear+=25;if(currentYear>maxYear){currentYear=minYear;}draw();},450);}else clearInterval(timer);});
renderRelations();refresh();
