// Mais ideias: cada projeto parte de UM material do jw.org (título e link reais).
// Linha: título | final do link | tema | textos bíblicos (opcional; sem ele valem os textos do tema)
const TEMAS = {
 com:{n:'Comunicação',r:'Provérbios 25:11; Tiago 1:19; Efésios 4:29',q:['Que palavras ajudam uma conversa a dar certo?','Quando é melhor ouvir do que falar?'],m:['Ouvir até o fim antes de responder','Fazer um elogio sincero por dia','Escolher uma hora calma para conversar']},
 res:{n:'Respeito',r:'Romanos 12:10; 1 Pedro 2:17',q:['Que atitudes mostram respeito aqui em casa?','Como mostrar respeito quando não concordamos?'],m:['Falar com tom de voz calmo','Pedir por favor e agradecer','Não interromper quem está falando']},
 per:{n:'Perdão',r:'Colossenses 3:13; Efésios 4:32',q:['O que torna difícil perdoar?','O que muda em casa quando pedimos desculpas logo?'],m:['Pedir desculpas primeiro','Não trazer de volta um erro já perdoado','Deixar passar uma coisa pequena']},
 pac:{n:'Paciência e autocontrole',r:'Provérbios 14:29; 15:1, 18; Gálatas 5:22, 23',q:['O que costuma tirar a sua paciência?','O que ajuda você a se acalmar?'],m:['Respirar e esperar antes de responder','Sair um pouco de perto quando a raiva subir','Esperar minha vez sem reclamar']},
 din:{n:'Dinheiro',r:'Lucas 14:28; Hebreus 13:5',q:['Qual é a diferença entre precisar e querer?','O que nos ajuda a ficar satisfeitos com o que temos?'],m:['Anotar os gastos da semana','Esperar um dia antes de comprar algo','Combinar uma meta de economia']},
 ami:{n:'Amizade',r:'Provérbios 13:20; 17:17',q:['Que qualidades você procura em um amigo?','Que tipo de amigo você tem sido?'],m:['Conversar com alguém que está sozinho','Convidar um amigo para uma atividade em casa','Mandar uma mensagem de encorajamento']},
 tec:{n:'Tecnologia',r:'Efésios 5:15, 16; 1 Coríntios 10:23',q:['Em que momentos o celular atrapalha a nossa família?','Que limite faria bem para todos?'],m:['Uma refeição por dia sem telas','Guardar o celular uma hora antes de dormir','Pensar antes de postar ou compartilhar']},
 esc:{n:'Escola e aprendizado',r:'Provérbios 1:5; 2 Timóteo 2:15',q:['O que mais desafia você nos estudos?','Como a família pode ajudar?'],m:['Separar um horário fixo para estudar','Pedir ajuda em uma matéria','Terminar uma tarefa sem adiar']},
 emo:{n:'Sentimentos',r:'Salmo 94:19; Filipenses 4:6, 7; 1 Pedro 5:7',q:['O que ajuda você em um dia difícil?','Como podemos perceber que alguém precisa de apoio?'],m:['Contar a alguém de confiança como me sinto','Orar sobre uma preocupação específica','Encorajar alguém que está triste']},
 mor:{n:'Decisões e valores',r:'Provérbios 4:23; Romanos 12:2',q:['Por que é bom decidir antes que a pressão apareça?','Que princípio bíblico protege você nesse assunto?'],m:['Decidir com antecedência o que vou responder','Conversar em família sobre uma pressão que enfrento','Evitar uma situação de risco']},
 fe:{n:'Fé',r:'Hebreus 11:1, 6; Romanos 10:17',q:['O que fortalece a sua fé?','Como você explicaria isso a um amigo?'],m:['Pesquisar uma dúvida no jw.org','Anotar um motivo para acreditar em Deus','Contar a alguém o que aprendi']},
 ora:{n:'Oração',r:'Mateus 6:9; Filipenses 4:6; 1 João 5:14',q:['Sobre o que você gosta de falar com Jeová?','Que assunto podemos incluir nas orações?'],m:['Orar por uma pessoa diferente por dia','Fazer uma oração só de agradecimento','Orar antes de uma decisão']},
 bib:{n:'Leitura da Bíblia',r:'Josué 1:8; Salmo 1:1-3; 2 Timóteo 3:16, 17',q:['O que torna a leitura da Bíblia mais interessante para você?','Que texto já ajudou você?'],m:['Ler um trecho da Bíblia todos os dias','Pesquisar um lugar ou costume bíblico','Compartilhar um texto com alguém']},
 hum:{n:'Humildade',r:'Provérbios 11:2; Filipenses 2:3, 4',q:['Como uma pessoa humilde reage quando é corrigida?','Em que situação é difícil ser humilde?'],m:['Aceitar um conselho sem me justificar','Deixar outra pessoa ir primeiro','Fazer uma tarefa que ninguém quer']},
 hon:{n:'Honestidade',r:'Provérbios 12:22; Hebreus 13:18',q:['Por que às vezes dá vontade de esconder a verdade?','O que ganhamos quando os outros confiam em nós?'],m:['Contar a verdade mesmo quando for difícil','Devolver algo que não é meu','Cumprir o que prometi']},
 ger:{n:'Bondade e generosidade',r:'Atos 20:35; Gálatas 6:10',q:['O que podemos dar além de coisas?','Quem precisa de ajuda nesta semana?'],m:['Ajudar sem ninguém pedir','Dividir algo de que gosto','Preparar uma surpresa para alguém']},
 cor:{n:'Coragem',r:'Josué 1:9; Salmo 56:3, 4',q:['Do que você já teve medo?','Como Jeová pode nos dar coragem?'],m:['Orar quando sentir medo','Fazer o certo mesmo sozinho','Falar sobre Jeová com alguém']},
 lea:{n:'Lealdade',r:'Provérbios 17:17; Rute 1:16, 17',q:['O que significa ser leal?','Como mostramos lealdade a Jeová e à família?'],m:['Apoiar alguém em um dia ruim','Guardar um assunto particular','Cumprir uma promessa']},
 cas:{n:'Casamento feliz',r:'Gênesis 2:24; Mateus 19:6; Efésios 5:33',q:['O que faz você se sentir amado?','O que já funciona bem no nosso casamento?'],m:['Separar um tempo só para nós dois','Dizer algo que admiro em você','Dividir uma tarefa da casa']},
 tem:{n:'Uso do tempo',r:'Eclesiastes 3:1; Efésios 5:15, 16',q:['O que tem ocupado mais tempo do que deveria?','O que merece mais do nosso tempo?'],m:['Fazer uma lista de prioridades','Começar pela tarefa mais difícil','Reservar um tempo para descansar']},
 apa:{n:'Identidade e aparência',r:'1 Samuel 16:7; 1 Pedro 3:3, 4',q:['O que Jeová mais valoriza em uma pessoa?','De onde vem a pressão para ser igual aos outros?'],m:['Escrever três qualidades que admiro em alguém','Elogiar alguém por uma qualidade','Escolher um bom exemplo para imitar']},
 sau:{n:'Bons hábitos',r:'2 Coríntios 7:1; Eclesiastes 4:6',q:['Que hábito faz bem para toda a família?','O que ajuda um bom hábito a durar?'],m:['Dormir em um horário melhor','Fazer uma caminhada juntos','Cuidar da limpeza do meu espaço']},
 fil:{n:'Criar os filhos',r:'Deuteronômio 6:6, 7; Efésios 6:4',q:['O que nós dois pensamos igual sobre esse assunto?','Que exemplo nossos filhos veem em nós?'],m:['Passar um tempo a sós com cada filho','Combinar uma regra e mantê-la juntos','Elogiar o esforço de um filho']},
 par:{n:'Família e parentes',r:'Efésios 6:2, 3; Romanos 12:18',q:['O que ajuda a manter a paz entre parentes?','Como mostrar honra a quem cuidou de nós?'],m:['Ligar para um parente','Oferecer ajuda aos pais ou avós','Falar bem de um parente']},
 nam:{n:'Namoro',r:'Provérbios 4:23; 1 Coríntios 13:4-8',q:['Que qualidades são importantes em alguém para casar?','Como os pais podem ajudar nessa fase?'],m:['Conversar com meus pais sobre o assunto','Escrever as qualidades que quero desenvolver','Pensar nas consequências antes de agir']},
 ale:{n:'Esperança',r:'Apocalipse 21:3, 4; Salmo 37:29',q:['O que você mais quer fazer no Paraíso?','Como essa esperança ajuda hoje?'],m:['Falar da esperança com alguém','Desenhar o Paraíso e deixar à vista','Ler um texto sobre o futuro']},
 cri:{n:'Criação',r:'Romanos 1:20; Salmo 104:24',q:['Que coisa da natureza mais impressiona você?','O que a criação ensina sobre Jeová?'],m:['Observar algo da natureza por cinco minutos','Agradecer a Jeová por algo que ele criou','Cuidar de uma planta ou animal']},
 obe:{n:'Obediência',r:'Efésios 6:1-3; 1 João 5:3',q:['Por que a obediência protege?','O que ajuda a obedecer mesmo sem ninguém olhando?'],m:['Obedecer na primeira vez','Cumprir minhas tarefas sem lembrete','Seguir uma regra da casa com alegria']},
 pre:{n:'Pregação',r:'Mateus 24:14; 28:19, 20',q:['Por que é importante falar sobre Jeová?','Com quem você gostaria de falar?'],m:['Treinar uma apresentação','Falar com uma pessoa nova','Convidar alguém para a reunião']},
 ado:{n:'Adoração',r:'Salmo 122:1; Hebreus 10:24, 25',q:['O que você mais gosta nas reuniões?','Como podemos nos preparar melhor?'],m:['Preparar um comentário','Conversar com alguém diferente na reunião','Aprender um cântico']},
 jes:{n:'Jesus',r:'João 3:16; 1 Pedro 2:21',q:['Que qualidade de Jesus você quer imitar?','O que Jesus fez por nós?'],m:['Tratar alguém como Jesus trataria','Ler uma história de Jesus','Agradecer a Jeová pelo resgate']},
 deu:{n:'Conhecer a Jeová',r:'Salmo 83:18; Tiago 4:8; 1 João 4:8',q:['Que qualidade de Jeová você mais admira?','Como você sente que Jeová cuida de você?'],m:['Contar algo a Jeová em oração','Falar a alguém o nome de Deus','Fazer algo que deixa Jeová feliz']},
 bat:{n:'Batismo e progresso',r:'Salmo 40:8; Mateus 28:19, 20',q:['Qual seria o próximo passo para você?','O que motiva alguém a servir a Jeová?'],m:['Escolher um alvo espiritual','Conversar com meus pais sobre meu progresso','Melhorar em uma atividade espiritual']},
 psv:{n:'Perseverança',r:'Gálatas 6:9; Tiago 1:12',q:['O que ajuda você a não desistir?','Quem é um exemplo de perseverança para você?'],m:['Terminar algo que comecei','Tentar de novo algo difícil','Encorajar quem está cansado']}
};

const LFB='biblioteca/livros/aprenda-historias-biblia/', GI='biblioteca/livros/aprenda-do-grande-instrutor-jesus/', ATV='biblioteca/series/torne-se-amigo-jeova-atividades-criancas/', HI='ensinos-biblicos/criancas/historias-biblicas-ilustradas/', AMI='biblioteca/videos/vamos-aprender-com-amigos-jeova/', JP='ensinos-biblicos/jovens/perguntam/', JT='ensinos-biblicos/jovens/tabelas/', JQ='ensinos-biblicos/jovens/animacoes-no-quadro-branco/', JD='ensinos-biblicos/jovens/que-outros-jovens-dizem/', JE='ensinos-biblicos/jovens/exercicios-biblicos/', VA='biblioteca/videos/Vida-de-Adolescente/', VF='biblioteca/videos/Por-Que-Temos-Fé/', FA='ensinos-biblicos/familia/', BF='biblioteca/brochuras/familia-feliz/', HM='ensinos-biblicos/fe-em-deus/homens-mulheres-biblia/';

// ---------- ideias de atividade por público: [nome, etapa] ----------
const at=(tit,min,texto,o={})=>({t:'atividade',tit,min,texto,...o});
const FK=[
 ['Teatro em casa',{t:'teatro',tit:'Vamos encenar',min:12,texto:'Escolham uma cena da história e representem com roupas e objetos da casa.',itens:['Personagem principal','Outro personagem','Narrador','Plateia que faz os sons']}],
 ['Quadrinhos',at('História em quadrinhos',15,'Contem a história em quatro quadrinhos.',{mat:['Papel','Lápis de cor'],passos:['Dividam a folha em quatro','Cada um desenha uma parte','Leiam juntos em voz alta'],cron:12})],
 ['Massinha',at('Cena de massinha',15,'Modelem a parte da história de que mais gostaram.',{mat:['Massinha'],passos:['Cada um escolhe uma parte','Modelem sem contar o que é','Os outros adivinham'],cron:12})],
 ['Jornal da família',{t:'teatro',tit:'Jornal da Bíblia',min:12,texto:'Contem o que aconteceu como se fosse uma notícia ao vivo.',itens:['Apresentador','Repórter','Testemunha','Personagem entrevistado']}],
 ['Detetive da Bíblia',at('Detetives em ação',10,'Procurem as pistas no material e na Bíblia.',{passos:['Quem aparece na história?','Onde ela acontece?','Que problema apareceu?','Como Jeová ajudou ou o que ele ensinou?']})],
 ['Desenho e exposição',at('Exposição da família',12,'Cada um desenha a lição principal e pendura na parede.',{mat:['Papel','Lápis de cor','Fita adesiva'],passos:['Desenhem o que aprenderam','Pendurem os desenhos','Cada artista explica o seu'],cron:10})],
 ['Fantoches',at('Fantoches de papel',15,'Façam os personagens em papel e contem a história.',{mat:['Papel','Palitos ou canudos','Cola'],passos:['Desenhem e recortem os personagens','Colem nos palitos','Apresentem a história'],cron:12})],
 ['Mímica',at('Mímica da história',8,'Um representa sem falar e os outros descobrem o que é.',{passos:['Escolham uma cena em segredo','Representem sem sons','Quem acertar é o próximo'],cron:1})],
 ['Caixa de lembranças',at('Caixa de lembranças',10,'Encontrem em casa três objetos que lembrem o que aprenderam.',{mat:['Uma caixa'],passos:['Procurem os objetos','Coloquem na caixa','Cada um explica por que escolheu'],cron:5})],
 ['Cada um ensina',at('Agora o professor é você',8,'A criança ensina a lição para os adultos com as próprias palavras.',{passos:['Pensem no ponto principal','A criança faz uma pergunta aos adultos','Os adultos respondem','Todos dizem o que aprenderam']})]
];
const FT=[
 ['Debate',{t:'teatro',tit:'Os dois lados',min:12,texto:'Uma pessoa apresenta a pressão comum entre os jovens. Outra responde com o que a matéria e a Bíblia ensinam. Depois troquem.',itens:['Quem pressiona','Quem responde','Quem observa e comenta']}],
 ['Plano de 7 dias',at('Meu plano de 7 dias',12,'Transformem o que leram em um plano simples.',{mat:['Papel ou celular para anotar'],passos:['Escolham uma sugestão da matéria','Escrevam o que fazer em cada dia','Pensem no que pode atrapalhar','Combinem como a família pode ajudar'],cron:8})],
 ['Entrevista',at('Entrevista entre gerações',12,'O jovem entrevista os pais sobre como era esse assunto na época deles.',{passos:['Como isso era quando você tinha minha idade?','O que você faria diferente?','O que ajudou você a decidir?','Agora os pais fazem uma pergunta ao jovem']})],
 ['Podcast caseiro',{t:'teatro',tit:'Podcast da família',min:12,texto:'Conversem sobre a matéria como se fosse um episódio de cinco minutos.',itens:['Apresentador','Convidado','Quem lê os textos bíblicos']}],
 ['O que eu diria',at('Respostas prontas',10,'Preparem respostas curtas para situações reais.',{passos:['Escrevam uma situação comum na escola','Cada um cria uma resposta em uma frase','Treinem em voz alta','Escolham a mais natural'],cron:6})],
 ['Lista de prós e contras',at('Prós e contras',10,'Façam duas colunas e comparem as consequências.',{mat:['Papel','Caneta'],passos:['Escrevam a decisão no topo','Listem os pontos dos dois lados','Marquem o que a matéria destaca','Conversem sobre a conclusão'],cron:7})],
 ['Marcar e comentar',at('Três marcações',10,'Cada um escolhe três pontos da matéria.',{passos:['Um ponto que surpreendeu','Um ponto que posso aplicar já','Um ponto que ajudaria um amigo'],cron:6})],
 ['Carta para mim',at('Carta para mim mesmo',10,'Escrevam uma carta curta para ler daqui a um mês.',{mat:['Papel','Envelope'],passos:['Como estou me sentindo sobre o assunto','O que decidi fazer','Que texto bíblico vai me ajudar'],cron:8})]
];
const FC=[
 ['Café a dois',at('Café a dois',15,'Preparem algo gostoso e conversem sem pressa, com os celulares guardados.',{passos:['Cada um conta um ponto da matéria de que gostou','Cada um conta um ponto que quer melhorar em si mesmo','Terminem com um agradecimento']})],
 ['Dez minutos de escuta',at('Cinco minutos para cada um',12,'Um fala, o outro só escuta. Depois troquem.',{passos:['Quem fala usa frases com "eu sinto"','Quem ouve não interrompe','Quem ouviu resume o que entendeu'],cron:5})],
 ['Bilhetes',at('Bilhetes um para o outro',10,'Escrevam bilhetes curtos e troquem no final.',{mat:['Papel','Caneta'],passos:['Algo que você faz e eu valorizo','Algo em que quero melhorar','Algo que quero fazer com você'],cron:7})],
 ['Caminhada',at('Conversa caminhando',20,'Saiam para caminhar e conversem sobre as perguntas.',{passos:['Na ida: o que já fazemos bem','Na volta: o que podemos ajustar','Ao chegar: escolham uma só mudança']})],
 ['Entrevista do casal',at('Entrevista do casal',12,'Um entrevista o outro com curiosidade, sem corrigir as respostas.',{passos:['O que fez você sorrir nesta semana?','O que pesou para você?','Como posso ajudar?'],cron:0})],
 ['Plano da semana',at('Um acordo simples',10,'Escolham uma sugestão da matéria e combinem os detalhes.',{mat:['Papel ou agenda'],passos:['O que vamos fazer','Em que dia','Quem cuida de quê','Quando vamos conversar sobre o resultado']})],
 ['Marcar em separado',at('Leitura com duas cores',12,'Cada um marca a matéria com sua cor e depois comparam.',{mat:['Duas cores de marcação'],passos:['Leiam em silêncio','Marquem o que serve para si mesmo, não para o outro','Comparem as marcações'],cron:8})],
 ['Linha do tempo',at('Nossa linha do tempo',15,'Lembrem momentos do casamento ligados ao assunto.',{mat:['Fotos ou papel'],passos:['Escolham três momentos','O que ajudou em cada um','O que queremos viver no próximo ano']})]
];

const FF=[
 ['Roda da família',at('Roda da família',10,'Sentem em roda. Cada um diz uma frase sobre o que aprendeu e passa a vez.',{passos:['O mais novo começa','Cada um completa: hoje eu aprendi que...','O último resume em uma frase'],cron:0})],
 ['Encenação',{t:'teatro',tit:'Vamos encenar',min:12,texto:'Escolham uma cena e representem. Leiam as falas direto da Bíblia.',itens:['Personagem principal','Outro personagem','Narrador','Quem faz os sons']}],
 ['Perguntas em duplas',at('Duplas de idades diferentes',12,'Cada dupla cria duas perguntas para os outros responderem.',{mat:['Papel','Caneta'],passos:['Formem duplas com idades diferentes','Criem duas perguntas sobre o que leram','Troquem as perguntas e respondam'],cron:8})],
 ['Mural',at('Mural da família',12,'Montem um cartaz com a lição principal.',{mat:['Cartolina','Lápis de cor'],passos:['Escrevam a lição em uma frase','Cada um desenha algo ao redor','Deixem à vista durante a semana'],cron:10})],
 ['Se eu estivesse lá',at('Se eu estivesse lá',10,'Fechem os olhos e imaginem a cena enquanto alguém lê devagar.',{passos:['O que você viu e ouviu?','O que sentiu?','O que perguntaria a quem estava lá?']})],
 ['Mapa e lugar',at('Onde e quando',10,'Procurem na sua Bíblia ou no material o lugar e a época.',{passos:['Encontrem o lugar em um mapa bíblico','Descubram quem estava lá','Contem um detalhe que ninguém sabia'],cron:7})]
];
const MAIS=[]; let mkIdeia;
{
 const clone0=o=>JSON.parse(JSON.stringify(o)), fim=PRONTAS[0].s.at(-1);
 const PUB={k:['Crianças',FK],t:['Adolescentes',FT],c:['Casais',FC],f:['Todos',FF]}, cores=CORES, vistos=new Set();
 const abre={
  k:{t:'conversa',tit:'O que você já sabe?',min:4,texto:'Antes de abrir o material, cada um conta o que já sabe.',perg:['O que você imagina que vamos aprender hoje?']},
  t:{t:'conversa',tit:'Primeira impressão',min:5,texto:'Respondam antes de ler. No final, vejam se algo mudou.',perg:['O que você pensa sobre este assunto hoje?']},
  f:{t:'conversa',tit:'Antes de começar',min:4,texto:'',perg:['O que cada um já sabe sobre isso?']},
  c:{t:'conversa',tit:'Antes de ler',min:5,texto:'Respondam com calma, um de cada vez.',perg:['Por que este assunto é importante para nós agora?']}};
 const PERGM={
  k:[['O que aconteceu?','De que parte você mais gostou?','O que isso ensina sobre Jeová?'],['Quem fez a coisa certa? Como?','O que você faria no lugar dessa pessoa?','O que podemos imitar?'],['O que você aprendeu de novo?','Como podemos fazer isso em casa?']],
  t:[['Qual é o ponto principal?','Que sugestão parece mais prática?','Com o que você se identificou?'],['O que surpreendeu você?','Que texto bíblico da matéria faz mais sentido para você? Por quê?'],['Que conselho você daria a um amigo com base nisso?','O que você quer testar nesta semana?']],
  f:[['Qual foi a parte mais interessante?','O que aprendemos sobre Jeová ou Jesus?','Como isso ajuda a nossa família?'],['Que detalhe você nunca tinha notado?','Quem podemos imitar? Como?'],['Que pergunta você gostaria de pesquisar?','O que podemos praticar nesta semana?']],
  c:[['Que ponto cada um quer aplicar em si mesmo?','Que sugestão combina com a nossa rotina?'],['O que já fazemos bem?','O que podemos ajustar juntos?'],['Que texto bíblico da matéria mais tocou você?','Que pequena mudança faria diferença?']]};
 // tipo: h história, v vídeo, m matéria, a atividade/tabela do site
 const usados=new Set(), WOL='https://wol.jw.org/pt/wol/d/r5/lp-t/';
 const mk=mkIdeia=(pub,tipo,base,txt,fonte,Fx)=>txt.trim().split('\n').forEach(l=>{
  const [tit0,slug,te,ref]=l.split('|').map(x=>x.trim()), url=fonte?WOL+slug:J+encodeURI(base+slug)+'/';
  const tit=fonte&&usados.has(pub+tit0)?tit0+' — '+fonte:tit0;
  if(vistos.has(url))return; vistos.add(url); usados.add(pub+tit0);
  const n=MAIS.length, th=TEMAS[te], [faixa,F0]=PUB[pub], F=Fx||F0, [fn,fe]=F[n%F.length], pg=PERGM[pub][(n/F.length|0)%3];
  const lei=ler(ref||th.r, tipo==='h'?'Leiam na Bíblia o trecho que conta esta história. Dividam os versículos.':'Cada um lê um texto e diz o que ele tem a ver com o assunto.', tipo==='h'?['O que chamou sua atenção na leitura?']:[th.q[0]], tipo==='h'?'A história na Bíblia':'O que a Bíblia diz');
  const onde=fonte?'na Biblioteca On-line':'no jw.org';
  const mat1= tipo==='c'?{t:'cantico',tit,min:6,texto:'Cantem juntos com a letra da página. Vejam também o texto bíblico indicado no cântico.'}
   : tipo==='v'?vid(tit,'','Assistam juntos e prestem atenção no ponto principal.',pg)
   : tipo==='a'?{t:'atividade',tit,min:15,texto:pub==='k'?'Abram a atividade no jw.org e façam juntos.':'Abram a página no jw.org. Cada um responde sozinho e depois compartilha o que quiser.',passos:['Abrir a página pelo botão','Ler as instruções','Fazer a atividade','Contar o que aprendeu']}
   : mat(tit,'',pub==='k'?`Leiam juntos ${onde} e observem as imagens.`:`Leiam juntos ${onde} e parem para comentar.`,pg);
  mat1.url=url;
  const fecho={t:'conversa',tit:pub==='c'?'Só entre nós':'E na nossa vida?',min:8,texto:pub==='c'?'Sem cobrança: falem de si mesmos e ouçam com carinho.':'',perg:tipo==='h'?th.q:[th.q[1],...(tipo==='a'?[pg[0]]:[])]};
  const mt={...meta(...th.m)}, ex=clone0(fe);
  const falar={t:'conversa',tit:'O que o cântico diz',min:8,texto:'Leiam a letra de novo, sem cantar.',perg:['Que frase do cântico você mais gostou?','O que ela nos lembra de fazer?']};
  const s= tipo==='c'?[orar,mat1,falar,lei,ex,mt,{t:'cantico',tit:'Cantar mais uma vez',min:4,texto:'Agora cantem de novo, pensando no que aprenderam.',url},fim]
   : tipo==='h'?[orar,...(n%2?[cant]:[]),lei,mat1,ex,fecho,mt,fim]
   : pub==='f'?[orar,lei,mat1,ex,fecho,mt,fim]
   : pub==='k'?[orar,...(n%2?[cant]:[]),...(tipo==='v'?[abre.k]:[]),mat1,lei,ex,fecho,mt,fim]
   : [orar,abre[pub],mat1,lei,ex,fecho,mt,fim];
  const jeito=fonte?fonte:tipo==='v'?'Vídeo':tipo==='a'?(pub==='k'?'Atividade':'Página para preencher'):tipo==='h'?'História':'Matéria';
  MAIS.push({k:'x'+n,tit,tema:th.n,faixa,cor:cores[n%6],desc:`${jeito}${fonte?'':' do jw.org'}. Dinâmica: ${fn}.`,s});
 });

// ================= CRIANÇAS =================
mk('k','h',LFB,`Deus fez os céus e a Terra|1/deus-fez-ceus-terra|cri|Gênesis 1:1-25
O primeiro homem e a primeira mulher|1/deus-fez-adao-eva|cri|Gênesis 1:26-31; 2:7-9, 15-25
Adão e Eva não obedeceram|2/adao-eva-nao-obedeceram|obe|Gênesis 3:1-13, 17-19, 23
Caim ficou com muita raiva|2/abel-caim-ficou-muita-raiva|pac|Gênesis 4:1-12
A arca de Noé|2/arca-de-noe|obe|Gênesis 6:9-22
Oito pessoas e um novo mundo|2/familia-noe-sobrevive|ale|Gênesis 7:7-24; 8:15-22; 9:8-17
A Torre de Babel|3/torre-babel|obe|Gênesis 11:1-9
Abraão e Sara obedeceram a Jeová|3/abraao-e-sara|obe|Gênesis 12:1-9
O filho que Jeová prometeu|3/isaque-e-ismael|fe|Gênesis 18:9-15; 21:1-7
Ló obedeceu a Deus|3/esposa-lo-vira-estatua-sal|obe|Gênesis 19:12-26
Um pedido muito difícil|3/abraao-isaque-teste-de-fe|fe|Gênesis 22:1-18
Dois gêmeos diferentes|3/jaco-esau-gemeos-diferentes|mor|Gênesis 25:24-34
Jacó e Esaú ficam de bem|3/jaco-luta-anjo-fica-bem-esau|per|Gênesis 33:1-11
Um jovem que obedeceu a Deus|4/jose|obe|Gênesis 37:1-28; 39:1-6
Jeová nunca esqueceu de José|4/sonhos-farao|psv|Gênesis 41:14-40
A história de Jó|4/jo|lea|Jó 1:6-22; 42:10-17
Moisés não se esqueceu de Jeová|4/moises|lea|Êxodo 2:1-10; Hebreus 11:24-26
Deus fala com Moisés|4/moises-espinheiro-sarca|deu|Êxodo 3:1-15
As três primeiras pragas|4/pragas-egito-1-2-3|deu|Êxodo 7:19-25; 8:1-19
Mais seis pragas|4/pragas-egito-4-9|deu|Êxodo 9:22-26; 10:12-15, 21-23
A décima praga|4/10-pragas-egito|obe|Êxodo 12:21-32
Um milagre no Mar Vermelho|4/abertura-mar-vermelho|cor|Êxodo 14:10-31
Uma promessa importante|5/moises-monte-sinai|obe|Êxodo 19:3-8
Eles não fizeram o que tinham prometido|5/moises-10-mandamentos-bezerro-ouro|lea|Êxodo 32:1-8
Um lugar para adorar a Jeová|5/tabernaculo-moises|ado|Êxodo 25:8, 9; 40:33-38
Os 12 espiões|5/12-espioes-josue-calebe|cor|Números 13:25-33; 14:6-9
Jeová castigou os rebeldes|5/cora-rebeldes-bastao-de-arao|res|Números 16:1-11; 17:8
A jumenta de Balaão|5/jumenta-de-balaao|obe|Números 22:21-35
Jeová escolhe Josué|6/josue-terra-prometida|cor|Josué 1:1-9
Raabe e os espiões|6/raabe-protege-os-espioes|cor|Josué 2:1-21
Josué e os gibeonitas|6/josue-gibeonita-sol-fica-parado|fe|Josué 10:6-14
Duas mulheres corajosas|6/debora-baraque-jael|cor|Juízes 4:4-9, 17-22
Rute e Noemi|6/rute-noemi|lea|Rute 1:6-18
Gideão e os 300 homens|6/gideao-homens-midianitas|cor|Juízes 7:2-22
A oração de Ana|6/oracao-ana|ora|1 Samuel 1:9-20
A promessa de Jefté|6/promessa-de-jefte|lea|Juízes 11:30-40
Jeová fala com Samuel|6/deus-chama-samuel|obe|1 Samuel 3:1-18
Jeová deu força para Sansão|6/sansao-e-dalila|psv|Juízes 16:4-21, 28-30
O primeiro rei de Israel|7/saul-rei-de-israel|hum|1 Samuel 9:15-17; 10:17-24
Davi e Golias|7/davi-golias|cor|1 Samuel 17:32-50
Davi e Saul|7/rei-saul-e-davi|res|1 Samuel 24:1-12
Jonatã foi um amigo corajoso e leal|7/jonata-davi|ami|1 Samuel 18:1-4; 20:41, 42
O erro do rei Davi|7/davi-e-bateseba|per|2 Samuel 12:1-13; Salmo 51:1-4
Um templo para Jeová|8/rei-salomao-templo|ado|1 Reis 6:1, 7; 8:22-30
A divisão do reino|8/divisao-reino-de-israel|hum|1 Reis 12:1-20
Um teste no monte Carmelo|8/elias-e-profetas-de-baal|cor|1 Reis 18:21-39
Jeová cuidou de Elias|8/profeta-elias-caverna-monte-horebe|emo|1 Reis 19:3-18
O filho de uma viúva volta a viver|8/viuva-de-sarefa-elias|ale|1 Reis 17:8-24
O fim de uma rainha má|8/acabe-jezabel|mor|1 Reis 21:1-16; 2 Reis 9:30-33
Jeová defende Jeosafá|8/rei-jeosafa|fe|2 Crônicas 20:1-22
Naamã e a menininha israelita|9/naama-curado|cor|2 Reis 5:1-14
O exército poderoso de Jeová|9/profeta-eliseu|cor|2 Reis 6:8-17
Jeoiada foi corajoso|9/jeoiada-jeoas|cor|2 Reis 11:1-12
Jeová foi paciente com Jonas|9/jonas|pac|Jonas 1:1-3, 17; 4:1-11
O anjo de Jeová protegeu Ezequias|9/ezequias|ora|2 Reis 19:14-20, 35
Josias amava aprender sobre Jeová|9/bom-rei-josias|bib|2 Reis 22:1-13
Jeremias pregou com coragem|10/profeta-jeremias|pre|Jeremias 1:4-8; 38:6-13
A destruição de Jerusalém|10/destruicao-de-jerusalem|obe|2 Reis 25:1-12
Quatro jovens obedecem a Jeová|10/rei-nabucodonosor-babilonia|obe|Daniel 1:3-17
Um Reino que vai durar para sempre|10/nabucodonosor-sonha-com-estatua|ale|Daniel 2:31-45
Eles não adoraram a estátua|10/sadraque-mesaque-abednego|lea|Daniel 3:13-28
Uma árvore muito alta|10/arvore-sonho-nabucodonosor|hum|Daniel 4:10-17, 30-37
As palavras que apareceram na parede|10/palavras-na-parede|hum|Daniel 5:1-6, 22-30
Daniel na cova dos leões|10/daniel-na-cova-dos-leoes|ora|Daniel 6:6-23
Ester salva o seu povo|10/rainha-ester-salva-seu-povo|cor|Ester 4:10-17; 7:1-6
Esdras ensinou a lei de Deus|10/esdras-ensinou-lei-de-deus|bib|Neemias 8:1-12
Os muros de Jerusalém|10/muros-de-jerusalem-neemias|psv|Neemias 2:17, 18; 4:14-18; 6:15
Elisabete fica grávida|11/zacarias-elisabete-joao|fe|Lucas 1:5-20, 57-64
O anjo Gabriel visita Maria|11/anjo-gabriel-visita-maria|hum|Lucas 1:26-38
O nascimento de Jesus|11/nascimento-de-jesus|jes|Lucas 2:1-20
Jeová protegeu Jesus|11/jeova-protegeu-jesus|deu|Mateus 2:1-15
Jesus vai ao templo|11/jesus-vai-ao-templo|ado|Lucas 2:41-52
A mensagem de João Batista|11/joao-batista|pre|Mateus 3:1-6
Jesus se torna o Messias|12/jesus-se-torna-o-messias|jes|Mateus 3:13-17
O Diabo testa Jesus|12/o-diabo-testa-jesus|mor|Mateus 4:1-11
Jesus expulsa os vendedores do templo|12/jesus-expulsa-os-vendedores-do-templo|res|João 2:13-17
Jesus e a mulher samaritana|12/jesus-mulher-samaritana|pre|João 4:5-26
Jesus prega sobre o Reino de Deus|12/jesus-prega|pre|Lucas 4:16-21, 42, 43
Jesus faz muitos milagres|12/jesus-faz-milagres|jes|Marcos 2:1-12
Jesus escolhe seus 12 apóstolos|12/jesus-12-apostolos|jes|Lucas 6:12-16
O Sermão do Monte|12/sermao-do-monte|jes|Mateus 5:1-12; 7:12
Jesus ensina o jeito certo de orar|12/jesus-ensina-jeito-certo-orar|ora|Mateus 6:5-13
Jesus alimenta uma multidão|12/jesus-alimenta-multidao|ger|João 6:1-14
Jesus anda por cima da água|12/jesus-anda-por-cima-da-agua|fe|Mateus 14:22-33
Jesus cura um cego|12/jesus-cura|jes|João 9:1-12
Jesus ressuscita Lázaro|12/jesus-ressuscita-lazaro|ale|João 11:32-44
Uma refeição especial|13/ceia-do-senhor-refeicao-especial|jes|Lucas 22:14-20
Os inimigos prendem Jesus|13/inimigos-prendem-jesus|cor|João 18:1-12
Pedro diz que não conhece Jesus|13/pedro-nega-jesus-3-vezes|per|Lucas 22:54-62
A morte de Jesus|13/morte-de-jesus|jes|Lucas 23:33-47
A ressurreição de Jesus|13/ressurreicao-de-jesus|ale|Mateus 28:1-10
Jesus aparece para seus discípulos|13/jesus-aparece-para-discipulos|fe|João 20:19-29
Jesus volta para o céu|13/jesus-volta-para-ceu|pre|Atos 1:6-11
Os discípulos recebem espírito santo|14/discipulos-recebem-espirito-santo-pentecostes|pre|Atos 2:1-12, 41
Eles pregaram com coragem|14/eles-pregaram-com-coragem|cor|Atos 5:17-32
Jesus escolhe Saulo|14/jesus-escolhe-saulo|per|Atos 9:1-19
Cornélio aprende sobre Jeová|14/cornelio-aprende-sobre-jeova|pre|Atos 10:1-8, 24-35
Muitos se tornam cristãos|14/muitos-se-tornam-cristaos|pre|Atos 13:1-5, 46-49
Um guarda se torna cristão|14/guarda-se-torna-cristao|ado|Atos 16:22-34
Paulo e Timóteo|14/paulo-e-timoteo|ami|Atos 16:1-5; 2 Timóteo 1:3-5
Paulo viaja para Roma|14/apostolo-paulo-viaja-roma|psv|Atos 27:20-44
As visões de João|14/visoes-apocalipse-apostolo-joao|ale|Apocalipse 1:9-11; 21:1-4
A Terra vai ser um paraíso!|14/terra-vai-ser-um-paraiso|ale|Apocalipse 21:3-5; Isaías 11:6-9`);
mk('k','h',HI,`Adão e Eva foram muito egoístas!|adao-e-eva-foram-egoistas|obe|Gênesis 3:1-19
Noé confiava em Jeová!|noe-confiava-em-jeova|fe|Gênesis 6:13-22
Abraão era amigo de Jeová|abraao-era-amigo-de-jeova|ami|Gênesis 12:1-5; Tiago 2:23
Ló e sua família|lo-e-familia|obe|Gênesis 19:12-26
Jacó e Esaú|jaco-esau|mor|Gênesis 25:27-34
Os filhos de Jacó|historia-ilustrada-filhos-de-jaco|per|Gênesis 37:3-28
José na terra do Egito|jose-na-terra-do-egito|psv|Gênesis 39:1-6, 20-23
José salva muitas vidas|jose-salva-muitas-vidas|per|Gênesis 45:1-15
Moisés cresce no Egito|moises-cresce-no-egito|cor|Êxodo 2:1-10
Deus envia Moisés ao Egito|deus-envia-moises-10-pragas|obe|Êxodo 5:1, 2; 12:29-32
Jeová salva os israelitas|jeova-salva-israelitas|fe|Êxodo 14:13-31
Os israelitas fazem um bezerro de ouro|israelitas-fazem-bezerro-de-ouro|lea|Êxodo 32:1-20
A rebelião de Corá|cora-desrespeita-moises-arao|res|Números 16:1-11, 31-33
Raabe obedece às instruções|raabe-sobrevive-destruicao-jerico|obe|Josué 2:17-21; 6:22-25
Jeová fortalece Gideão|jeova-ajuda-gideao|cor|Juízes 6:11-16; 7:16-22
O espírito santo dá poder a Sansão|sansao-espirito-santo|psv|Juízes 14:5, 6; 16:28-30
Rute é uma amiga leal|rute-amor-leal-noemi|lea|Rute 1:14-18; 2:2, 3
Samuel decidiu fazer seu melhor para Jeová|samuel-decidiu-fazer-melhor-para-jeova|obe|1 Samuel 2:18-21; 3:1-10
Davi foi muito corajoso!|davi-derrotou-golias|cor|1 Samuel 17:32-50
Jeová ajudou Salomão a ser muito inteligente|jeova-ajudou-salomao-a-ser-muito-inteligente|ora|1 Reis 3:5-14
Jeová perdoa de verdade|jeova-perdoa-de-verdade-manasses|per|2 Crônicas 33:9-13
Daniel obedece a Jeová|daniel-obedece-a-jeova|ora|Daniel 6:10-23`);
mk('k','v',AMI,`Eliseu|Eliseu|fe|2 Reis 6:15-17
Rute|Rute|lea|Rute 1:16-18
Elias|Elias|cor|1 Reis 18:36-39
Mefibosete|Mefibosete|psv|2 Samuel 9:1-13
José|José|obe|Gênesis 39:1-6
Josué e Calebe|Josué-e-Calebe|cor|Números 14:6-9
Abigail|Abigail|pac|1 Samuel 25:18-35
Débora|Débora|cor|Juízes 4:4-9
Abel|Abel|fe|Gênesis 4:3-5; Hebreus 11:4
Jeremias|Jeremias|cor|Jeremias 1:4-8
Hananias, Misael e Azarias|Hananias-Misael-e-Azarias|lea|Daniel 3:16-28`);
mk('k','m',GI,`Por que Jesus foi um grande instrutor|por-que-grande-instrutor|jes
Uma carta de um Deus amoroso|carta-de-deus|bib
Aquele que fez todas as coisas|aquele-que-fez-todas-as-coisas|cri
Deus tem nome|deus-tem-nome|deu
"Este é meu Filho"|este-e-meu-filho|jes
O grande instrutor fazia coisas pelos outros|ele-serviu-outras-pessoas|ger
A obediência nos protege|obediencia-protege|obe
Existem pessoas superiores a nós|existem-pessoas-superiores-a-nos|res
Precisamos resistir às tentações|precisamos-resistir-as-tentacoes|mor
Os anjos de Deus nos ajudam|anjos-de-deus-nos-ajudam|deu
Jesus nos ensinou a orar|nos-ensinou-a-orar|ora
Aqueles que se tornaram discípulos de Jesus|aqueles-que-se-tornaram-discipulos|jes
Por que devemos ser perdoadores|por-que-devemos-ser-perdoadores|per
Uma lição de bondade|licao-de-bondade|ger
O que é realmente importante?|o-que-e-importante-na-vida|din
O segredo da felicidade|segredo-da-felicidade|ger
Você costuma agradecer?|costuma-agradecer|ger
É certo brigar?|e-certo-brigar|pac
Gosta de ser sempre o primeiro?|gosta-de-ser-o-primeiro|hum
Devemos nos gabar?|devemos-nos-gabar|hum
Por que não devemos mentir?|no-lying|hon
Por que as pessoas ficam doentes?|por-que-pessoas-ficam-doentes|ale
É errado roubar!|ensine-criancas-nao-roubar|hon
Será que alguém mau pode mudar?|alguem-mau-pode-mudar|per
Por que é difícil fazer o que é bom|por-que-dificil-fazer-o-bem|mor
Quem é o seu Deus?|quem-e-seu-deus|deu
A quem devemos obedecer?|quem-devemos-obedecer|obe
Será que Deus gosta de todo tipo de festa?|sera-que-deus-gosta-de-todo-tipo-de-festa|mor
Como vencer o medo|ajude-criancas-vencer-o-medo|cor
Onde encontrar consolo|onde-encontrar-consolo|emo
Como Jesus foi protegido|com-jesus-foi-protegido|deu
Jesus pode nos proteger|jesus-pode-nos-proteger|jes
É possível voltar a viver!|e-possivel-voltar-a-viver|ale
Uma ocasião para se lembrar de Jeová e do seu Filho|lembrar-de-deus-e-do-filho|jes
Por que devemos amar a Jesus|por-que-devemos-amar-a-jesus|jes
Como podemos deixar Deus feliz|como-deixar-deus-feliz|deu
Crianças que deixaram Deus feliz|criancas-que-deixaram-deus-feliz|deu
Por que devemos trabalhar|por-que-devemos-trabalhar|tem
Quem são nossos irmãos?|quem-são-nossos-irmaos|ado
Seja amigo de quem ama a Deus|seja-amigo-de-quem-ama-a-deus|ami
O que é o Reino de Deus? Como mostramos que o apoiamos|o-que-e-o-reino-de-deus|ale
Você poderá viver para sempre no novo mundo pacífico de Deus|gods-peaceful-paradise-you-can-live-there|ale`);
mk('k','v',PV,`Jeová é uma pessoa real|Jeová-é-uma-pessoa-real|deu
Seja hospitaleiro|Seja-hospitaleiro|ger
Posso ser pioneiro?|Posso-ser-pioneiro|bat
O melhor presente de todos|O-melhor-presente-de-todos|jes
Jeová faz crescer|Jeová-faz-crescer|pre
Jeová é o nosso Pai|Jeová-é-o-nosso-Pai|deu
Você é especial para Jeová|Você-é-especial-para-Jeová|deu
Como eu faço para me batizar?|Como-eu-faço-para-me-batizar|bat
Posso ser um publicador não batizado?|Posso-ser-um-publicador-não-batizado|bat
Quem deve ser meu amigo?|Quem-deve-ser-meu-amigo|ami
Por que obedecer a Deus se nem podemos vê-lo?|por-que-obedecer-deus-se-nem-o-vemos|obe
Não desista|nao-desista|psv
Será que Jeová responde nossas orações?|jeova-responde-nossas-oracoes|ora
Jeová nos perdoa|jeova-nos-perdoa|per
Ame o seu próximo|ame-seu-proximo|ger
Faça sacrifícios|fazer-sacrificios|ger
Disciplina é amor|disciplina-amor|obe
Use bem o seu tempo|use-bem-o-seu-tempo|tem
Ajude os outros|ajude-os-outros|ger
Deixe Jeová feliz|deixe-jeova-deus-feliz|deu
Pronto para pregar|pronto-para-pregar|pre
Cuide da casa de Jeová|cuide-da-casa-de-jeova-limpe-salao-reino|ado
Mesmo triste, não desista|mesmo-triste-nao-desista|emo
Seja humilde|seja-humilde|hum
Não desista mesmo quando te tratarem mal|nao-desista-tratarem-mal|psv
Imagine-se no Paraíso|imagine-se-no-paraiso|ale
O resgate|jesus-resgate-sacrificio|jes
Faça novos amigos!|fazer-novos-amigos|ami
Tenha mais paciência!|tenha-paciencia|pac
Fale a verdade|fale-a-verdade|hon
Respeite a casa de Jeová|respeite-casa-de-deus|res
Preste atenção nas reuniões|preste-atencao-nas-reunioes|ado
Prepare seu comentário|prepare-seu-comentario-para-reunioes|ado
Pedro e Sofia visitam Betel|pedro-sofia-visitam-betel|ado
Divida suas coisas com outros|divida-suas-coisas-com-outros|ger
Jeová criou todas as coisas|jeova-criou-todas-as-coisas|cri
Seja limpo e organizado|seja-limpo-e-organizado|sau
Dar de coração traz alegria|dar-de-coracao-traz-alegria|ger
Por favor e obrigado|por-favor-obrigado|res
Vamos pregar|vamos-pregar|pre
É errado roubar|errado-roubar|hon
Obedeça a Jeová|obedeca-jeova|obe
Obedeça seus pais|obedeca-seus-pais|obe`);
mk('k','a',ATV,`Ajude o Pedro a arrumar a bagunça|ajude-pedro-arrumar-bagunca|sau
Que livro o Pedro está lendo?|que-livro-pedro-esta-lendo|bib
O que a gente usa na pregação?|que-gente-usa-na-pregacao|pre
Hora de se arrumar!|hora-de-se-arrumar|ado
Jeová criou os animais|jeova-criou-os-animais|cri
Decore João 3:16|decore-texto-biblico-joao-3-16|jes|João 3:16
O carrinho do Pedro|faca-carrinho-do-pedro|ger
Decore o Salmo 83:18|decore-texto-biblico-salmo-83-18|deu|Salmo 83:18
O que você deve fazer?|perdoar|per
Decore o Salmo 133:1|decore-o-salmo-133-1|ado|Salmo 133:1
Encontre as diferenças: Assistindo ao congresso|encontre-as-diferencas-congresso|ado
Como Jeová pode ajudar você a ter coragem?|seja-corajoso|cor
Compare: a vida hoje e a vida no futuro|compare-vida-hoje-e-no-futuro|ale
Vamos preparar um comentário?|prepare-um-comentario|ado
Lembre-se dos que estão no serviço de tempo integral|lembre-se-dos-que-estao-no-servico-de-tempo-integral|ger
Por que você deve prestar atenção nas reuniões?|preste-atencao-nas-reunioes|ado
O que você vai falar na sua oração?|ore-todos-os-dias|ora
Você respeita a casa de Jeová?|respeita-casa-de-jeova|res
Aprenda os livros da Bíblia (Parte 1)|cartoes-de-memorizacao-livros-da-biblia-parte-1|bib
Aprenda os livros da Bíblia (Parte 2)|cartoes-de-memorizacao-livros-da-biblia-parte-2|bib
Aprenda os livros da Bíblia (Parte 3)|livros-da-biblia-cartoes-de-memorizacao-parte-3|bib
Seja generoso com Jeová|ser-generoso-com-jeova|ger
Falar a verdade é como construir uma ponte|falar-a-verdade|hon
O que você pode fazer para ter mais paciência?|o-que-voce-pode-fazer-para-ter-paciencia|pac
Jeová fez tudo bonito!|jeova-fez-tudo-bonito|cri
Pregue a todo tipo de pessoas|pregue-a-todo-tipo-de-pessoas|pre
Faça bons amigos!|ter-bons-amigos|ami
Dê o seu melhor para ajudar as pessoas!|ajudar-as-pessoas|ger
Viajando nas páginas da Bíblia|viajando-nas-paginas-da-biblia|bib
Os 12 apóstolos|12-apostolos-aprenda-nome|jes|Mateus 10:2-4
Persevere como Noé|persevere-como-noe|psv|Gênesis 6:13-22
Ester foi corajosa|ester-foi-corajosa|cor|Ester 4:13-16
Maria foi humilde e obediente|maria-humilde-obediente|hum|Lucas 1:26-38
Rute foi uma amiga de verdade|rute-foi-amiga-de-verdade|ami|Rute 1:16-18
Davi — Um exemplo para os jovens|davi-um-exemplo-para-jovens|cor|1 Samuel 17:34-37
Quero ser manso como Moisés|Quero-ser-manso-como-Moisés|hum|Números 12:3
Aprenda as qualidades do "fruto do espírito"!|Aprenda-as-qualidades-do-fruto-do-espírito|pac|Gálatas 5:22, 23
As qualidades de Jeová|As-qualidades-de-Jeová|deu`);

// ================= ADOLESCENTES =================
mk('t','m',JP,`Por que eu não tenho amigos?|nao-ter-amigos-sentir-sozinho|ami
Como vencer a timidez?|como-vencer-timidez|cor
Que tal aumentar seu círculo de amigos?|que-tal-aumentar-circulo-amigos|ami
Como conversar melhor com as pessoas?|como-conversar-melhor-com-pessoas|com
O que fazer se meu amigo me deixou chateado?|amigo-deixou-chateado|per
O que fazer se me sinto diferente de todo mundo?|me-sinto-deslocado|apa
Por que eu sempre falo o que não devo?|falar-o-que-nao-deve|com
O que fazer se estão falando mal de mim?|estao-falando-mal-de-mim|emo
O que preciso saber sobre trocar mensagens de texto?|saber-mensagens-de-texto|tec
Como posso me dar bem com meus pais?|se-dar-bem-com-pais|par
Como conversar com meus pais sobre as regras deles?|conversar-pais-regras|com
Não aguento mais tantas regras! O que posso fazer?|casa-regras|obe
O que fazer se eu desobedeci meus pais?|desobedecer-pais|hon
O que eu faço para os meus pais confiarem em mim?|pais-nao-confiam-em-mim|hon
Por que meus pais não querem que eu me divirta?|pais-nao-querem-que-me-divirta|obe
O que fazer se um dos meus pais está doente?|pai-doente|emo
Como se dar bem com seus irmãos?|dar-bem-irmaos|per
Como eu faço para ter mais privacidade?|como-ter-privacidade|res
Estou pronto para sair de casa?|estou-pronto-para-sair-de-casa|mor
O que eu preciso saber sobre jogos eletrônicos?|saber-sobre-jogos-eletronicos|tec
Ser popular nas redes sociais é tão importante assim?|popular-redes-sociais|tec
Será que as redes sociais estão fazendo mal para mim?|redes-socias-me-fazem-mal|tec
Fotos — Por que é bom pensar antes de compartilhar?|fotos-pensar-antes-de-compartilhar|tec
Estou sofrendo cyberbullying. E agora?|sofrendo-cyberbullying|cor
É possível ser "multitarefa"?|multitarefa|tem
Como melhorar minha concentração?|como-melhorar-minha-concentracao|esc
O que fazer se meus pais não me deixam usar redes sociais?|pais-nao-deixam-usar-redes-sociais|obe
Como me dar bem com meu professor?|como-me-dar-bem-professor|res
O que fazer com tanta lição de casa?|dicas-fazer-licao-de-casa|esc
Como se sair bem estudando em casa|estudar-em-casa|esc
O que fazer se eu odeio a escola?|odeio-a-escola|esc
Como eu posso melhorar minhas notas?|melhorar-notas|esc
Será que não é melhor largar a escola?|largar-a-escola|psv
O que fazer se estou sofrendo bullying?|sofrendo-bullying|cor
Vale a pena aprender uma nova língua?|vale-a-pena-aprender-nova-lingua|esc
Criação ou evolução? — Parte 1: Por que acreditar em Deus?|criacao-evolucao-parte-1|fe
Criação ou evolução? — Parte 2: Por que duvidar da evolução?|criacao-evolucao-parte-2|fe
Criação ou evolução? — Parte 3: Por que acreditar na criação?|criacao-evolucao-parte-3|cri
Criação ou evolução? — Parte 4: Como posso explicar que acredito na criação?|criacao-evolucao-parte-4|pre
Como controlar meus sentimentos?|como-controlar-meus-sentimentos|emo
Como evitar ser pessimista?|evitar-ser-pessimista|emo
Como posso controlar a minha raiva?|controlar-minha-raiva|pac
Como controlar a ansiedade?|controlar-a-ansiedade|emo
Como posso resistir às tentações?|como-posso-resistir-tentacoes|mor
Como posso aproveitar melhor meu tempo?|como-posso-aproveitar-melhor-meu-tempo|tem
O que fazer para não ficar esgotado?|nao-ficar-esgotado|tem
Como posso parar de adiar as coisas?|parar-de-adiar-coisas|tem
Como controlar meus gastos?|como-controlar-meus-gastos|din
Como eu posso lidar com os meus erros?|lidar-com-erros|hum
O que fazer quando alguém me critica?|quando-alguem-me-critica|hum
Vale a pena ser honesto?|vale-a-pena-ser-honesto|hon
Será que sou responsável?|sera-que-sou-responsavel|hon
Como eu posso superar as dificuldades?|superar-dificuldades|psv
Faz diferença ter boas maneiras?|faz-diferenca-ter-boas-maneiras|res
Por que eu tenho que pedir desculpas?|por-que-pedir-desculpas|per
Por que devo ajudar os outros?|por-que-ajudar-outros|ger
Por que não ser o que a mídia quer? — Parte 1: Para elas|o-que-a-midia-quer-para-elas|apa
Por que não ser o que a mídia quer? — Parte 2: Para eles|o-que-a-midia-quer-para-eles|apa
Como posso treinar minha consciência?|treinar-consciencia|mor
Será que sempre quero tudo perfeito?|sou-perfeccionista|hum
Como posso parar de levar uma vida dupla?|parar-levar-vida-dupla|hon
Como escolher um bom exemplo?|como-escolher-bom-exemplo|apa
O que o seu guarda-roupa diz sobre você?|o-que-seu-guarda-roupa-diz-sobre-voce|apa
Será que devo fazer uma tatuagem?|devo-fazer-tatuagem|mor
Será que falar palavrões é tão ruim assim?|falar-palavroes-ruim|com
Devo me preocupar com as músicas que escuto?|efeitos-da-musica|mor
Sou exagerado quando o assunto é esporte?|sou-exagerado-esportes|tem
O que eu faço para espantar o tédio?|espantar-o-tedio|tem
Será que o ocultismo é só uma diversão inofensiva?|sera-que-ocultismo-diversao-inofensiva|mor
Será que estou pronto para namorar?|estou-pronto-para-namorar|nam
O que esperar do namoro?|o-que-esperar-do-namoro|nam
Qual o problema de flertar?|qual-problema-de-flertar|nam
É amor ou amizade? — Parte 1: Será que estou me iludindo?|amor-ou-amizade-parte-1|nam
É amor ou amizade? — Parte 2: Será que estou iludindo alguém?|amor-amizade-parte-2|nam
E agora? Devo ou não beber?|bebida-alcoolica|mor
Será que fumar ou usar cigarro eletrônico faz mal?|fumar-cigarro-eletronico-faz-mal|sau
Como posso dormir o suficiente?|dormir-suficiente|sau
Vale a pena orar?|vale-a-pena-orar|ora
Por que é bom ir às reuniões no Salão do Reino?|assistir-as-reunioes-salao|ado
Como a Bíblia pode me ajudar? — Parte 1: Conheça melhor a sua Bíblia|como-biblia-pode-ajudar-parte-1-conheca|bib
Como a Bíblia pode me ajudar? — Parte 2: Deixe a leitura mais interessante|como-biblia-pode-me-ajudar-parte-2-interessante|bib
Como a Bíblia pode me ajudar? — Parte 3: Aproveite ao máximo a leitura|como-biblia-pode-me-ajudar-parte-3-aproveitar|bib
Será que eu deveria me batizar? — O que o batismo significa|o-que-batismo-significa|bat
Será que eu deveria me batizar? — Preparando-se para o batismo|preparando-para-o-batismo|bat
Será que eu deveria me batizar? — O que está me impedindo?|batismo-o-que-esta-me-impedindo|bat
Agora que me batizei — Parte 1: Continue fazendo suas atividades|depois-batismo-continue-suas-atividade|bat
Agora que me batizei — Parte 2: Continue andando em integridade|continue-andando-em-integridade-depois-do-batismo|lea`);
mk('t','a',JT,`Como lidar com a solidão|lidar-com-solidao|emo
Que tal aumentar seu círculo de amigos? (tabela)|que-tal-aumentar-seu-circulo-de-amigos|ami
Amizades: Por que é bom estabelecer limites?|estabelecer-limites|ami
Eu não aguento o meu irmão! O que eu faço?|como-se-dar-bem-com-irmaos|per
E se eu não gosto de uma regra?|pensar-nas-regras-dos-pais|obe
"Por favor, não perturbe!" — Como ter mais privacidade?|ter-mais-privacidade|res
O que fazer se seu pai ou sua mãe está doente?|pais-doentes|par
Como acabar com o cyberbullying|como-acabar-com-cyberbullying|cor
Meus jogos eletrônicos|jogos-eletronicos|tec
O que suas fotos dizem sobre você?|o-que-suas-fotos-dizem-sobre-voce|tec
Dicas para aprender uma nova língua|dicas-aprender-nova-lingua|esc
Como controlar os sentimentos negativos|como-controlar-sentimentos-negativos|emo
Controlando os gastos|controlando-os-gastos|din
Como lidar com os seus erros|lidar-com-erros|hum
Dá para ser honesto em tudo?|honesto-em-tudo|hon
Plano de ação para ajudar os outros|ajudar-os-outros|ger
"Quero tudo perfeito! O que posso fazer?"|quero-tudo-perfeito-que-fazer|hum
Uma olhada no seu guarda-roupa|olhada-no-seu-guarda-roupa|apa
Antes de tatuar, melhor pensar!|tatuagem-pensar-antes-de-fazer|mor
Diversão e responsabilidades: tempo para as duas coisas|equilibrar-responsabilidades-diversao|tem
Vamos falar sobre música?|vamos-falar-sobre-musica|mor
Será que estou flertando?|estou-flertando|nam
Teste: É amor ou amizade?|teste-amor-ou-amizade|nam
Bebida alcoólica: E aí, o que você vai fazer?|bebida-o-que-vai-fazer|mor
Por que eu acredito em Deus?|por-que-acredito-em-deus|fe
Como melhorar suas orações|como-melhorar-suas-oracoes|ora`);
mk('t','v',JQ,`Como enfrentar o bullying sem partir para a briga|enfrente-bullying-sem-briga|pac
O que é um amigo de verdade?|que-e-amigo-de-verdade|ami
Fofoca? Sai dessa!|fofoca-sai-dessa|com
Diga não à pressão dos colegas!|diga-nao-a-pressao-dos-colegas|cor
Conversar com os meus pais? Como?|conversar-com-meus-pais-como|com
Como ganhar mais liberdade?|como-ganhar-mais-liberdade|hon
Celular e você: quem manda em quem?|vicio-aparelhos-eletronicos|tec
Videogames: Como fazer para sempre sair ganhando|videogames|tec
Seja esperto: saiba usar as redes sociais|saiba-usar-redes-sociais|tec
Como se proteger de informações falsas|proteja-de-informacoes-falsas|tec
Vale a pena ser honesto? (vídeo)|vale-pena-ser-honesto|hon
Deixe a tristeza de lado|deixe-a-tristeza-de-lado|emo
Como cuidar do seu dinheiro|como-cuidar-do-seu-dinheiro|din
Não deixe sua vida acabar em cinzas|devo-ou-nao-fumar|sau
Esportes — Com estas dicas a diversão é garantida!|esportes|sau
Será que é amor ou paixão?|amor-de-verdade-ou-paixao|nam
Pare e pense: devo beber?|pare-e-pense-devo-beber|mor
O que é preconceito?|vencer-preconceito|res
A Bíblia pode ajudar você?|biblia-pode-ajudar-voce|bib`);
mk('t','v',VA,`Como conversar com meus pais?|como-conversar-com-meus-pais|com
Como posso lidar com o bullying?|como-posso-lidar-bullying|cor
Como estar convencido?|como-estar-convencido|fe
O que fazer para não cair na pressão de outros?|nao-cair-pressao-outros|cor
Por que estou tão preocupado com a minha aparência?|por-que-preocupado-aparencia|apa
Como falar sobre Deus e a evolução?|falar-sobre-deus-evolucao|pre
Será que a Bíblia pode me ajudar mesmo?|biblia-pode-ajudar-mesmo|bib
Como consertar meus erros?|como-consertar-meus-erros|per`);
mk('t','v',VF,`Por Que Temos Fé — Evolução ou criação|evolucao-ou-criacao|cri
Por Que Temos Fé — O amor vence a injustiça|amor-vence-injustica|ger
Por Que Temos Fé — Escolhendo uma carreira|escolhendo-uma-carreira|mor
Por Que Temos Fé — Como tratar os outros|como-tratar-os-outros|res
Por Que Temos Fé — A verdade sobre a vida e a morte|verdade-sobre-vida-morte|ale
Por Que Temos Fé — Existe apenas uma religião verdadeira?|existe-apenas-uma-religiao-verdadeira|fe
Por Que Temos Fé — Padrões de Deus x meus padrões|padroes-deus-ou-meus|mor`);
mk('t','v',JD,`O que outros jovens dizem sobre celulares|jovens-dizem-sobre-celulares|tec
O que outros jovens dizem sobre procrastinação|outros-jovens-procrastinacao|tem
O que outros jovens dizem sobre dinheiro|video-dinheiro|din
O que outros jovens dizem sobre aparência|aparencia|apa
O que outros jovens dizem sobre hábitos saudáveis|habitos-saudaveis|sau
Jovens explicam por que acreditam que Deus existe|deus-existe-criador|fe
Jovens falam sobre a leitura da Bíblia|ler-biblia|bib
Cameron descobriu a melhor vida de todas|video-melhor-vida-de-todas|bat`);
mk('t','a',JE,`Dê valor às coisas sagradas|jaco-esau-de-valor-coisas-sagradas|ado|Gênesis 25:27-34
Seja humilde quando for corrigido|davi-bate-seba-humilde-quando-corrigido|hum|2 Samuel 12:1-13
Defenda a adoração verdadeira|elias-defenda-a-adoracao-verdadeira|cor|1 Reis 18:21-39
Deus cura Ezequias|deus-cura-ezequias|ora|2 Reis 20:1-11
Resgatados da fornalha ardente|resgatados-da-fornalha-ardente|lea|Daniel 3:13-28
Deus respondeu a oração de Neemias|neemias-deus-respondeu-sua-oracao|ora|Neemias 1:4-11; 2:1-8
Uma lição de misericórdia|bom-samaritano-misericordioso|ger|Lucas 10:29-37`);
mk('t','h',PF,`Abel: mesmo morto, ainda fala|historia-de-abel-na-biblia|fe|Gênesis 4:1-10; Hebreus 11:4
Noé andou com Deus|registro-biblico-de-noe|psv|Gênesis 6:9-22
Abrão, pai de todos os que têm fé|historia-de-abrao-na-biblia|fe|Gênesis 12:1-9
Rute e Noemi: aonde fores, irei|rute-e-noemi|lea|Rute 1:1-18
Rute, uma mulher de bem|rute-e-boaz|hum|Rute 3:1-11
Ana abriu o coração a Deus|oracoes-de-ana|ora|1 Samuel 1:1-20
Samuel continuava a crescer com Jeová|jovem-samuel-no-tabernaculo|obe|1 Samuel 3:1-19
Samuel perseverou apesar de desapontamentos|profeta-samuel-perseverou|psv|1 Samuel 8:1-9; 16:1
Abigail agiu com discrição|historia-de-abigail-na-biblia|pac|1 Samuel 25:14-35
Elias defendeu a adoração pura|profeta-elias-defendeu-a-adoracao-pura|cor|1 Reis 18:21-40
Elias observou e esperou|o-profeta-elias-ora|ora|1 Reis 18:41-46
Elias foi consolado pelo seu Deus|profeta-elias-foi-consolado|emo|1 Reis 19:1-18
Jonas aprendeu de seus erros|erros-do-profeta-jonas|hum|Jonas 1:1-17; 2:1-10
Ester defendeu o povo de Deus|fe-da-rainha-ester|cor|Ester 4:1-17
Ester agiu com sabedoria, coragem e abnegação|rainha-ester-agiu-sabiamente|cor|Ester 7:1-10; 8:3-8
Maria: "Eis a escrava de Jeová!"|anjo-gabriel-visita-maria|hum|Lucas 1:26-38
Maria tirou conclusões no coração|maria-jose-belem-nascimento-de-jesus|fe|Lucas 2:8-19
José foi protetor e perseverou|jose-protegeu-sua-familia|psv|Mateus 1:18-25; 2:13-15
Marta: "Eu acredito"|marta-teve-sua-fe-recompensada|fe|João 11:20-27
Pedro lutou contra o medo e a dúvida|pedro-lutou-contra-medo-e-duvida|cor|Mateus 14:24-33
Pedro foi leal ao enfrentar provações|apostolo-pedro-foi-leal-a-jesus|lea|João 6:60-69
Pedro aprendeu a ser perdoador|pedro-aprendeu-a-perdoar-com-jesus|per|Lucas 22:54-62; João 21:15-17`);
mk('t','h',HM,`Jó: não renunciarei à minha integridade!|historia-de-jo-integridade|lea|Jó 1:8-22; 27:5
Jeová recompensou a integridade de Jó|jo-deus-recompensou-integridade|psv|Jó 42:1-17
Miriã: "Cantem a Jeová!"|miria-profetisa-cantem-a-jeova|ado|Êxodo 15:1, 20, 21
Jonatã: nada pode impedir Jeová|jonata-da-biblia|cor|1 Samuel 14:6-15
Davi e Jonatã: uma grande amizade|davi-jonata-amizade|ami|1 Samuel 18:1-4; 20:41, 42
Elias perseverou até o fim|elias-e-eliseu|psv|2 Reis 2:1-14
Maria Madalena: "Eu vi o Senhor!"|eu-vi-o-senhor|fe|João 20:11-18`);

// ================= CASAIS =================
mk('c','m',PR,`O que posso esperar do casamento? — Parte 1|g201209/o-que-esperar-do-casamento|cas
O que posso esperar do casamento? — Parte 2|g201210/esperar-inesperado-no-casamento|cas
Conselhos que ajudam a ter uma família feliz|despertai-no1-2021-mar-abr/conselhos-para-ter-familia-feliz|cas
Como ser feliz no casamento?|wp20130901/como-ser-feliz-casamento|cas
Família feliz — Trabalho em equipe|despertai-no2-2018-jul-ago/familia-feliz-trabalho-em-equipe|cas
Sobreviver ao primeiro ano de casamento|wp20100801/sobreviver-primeiro-ano-casamento|cas
Como mostrar respeito|despertai-n6-2016-dezembro/como-mostrar-respeito|res
O que aconteceu com o respeito pela família?|despertai-no1-2024/o-que-aconteceu-com-o-respeito-pela-familia|res
Tratar o cônjuge com respeito|wp20110801/Tratar-o-cônjuge-com-respeito|res
Como mostrar que valoriza seu cônjuge|despertai-n1-2017-fevereiro/como-mostrar-que-valoriza-seu-conjuge|cas
Como fortalecer o compromisso|g201506/compromisso-no-casamento|lea
Manter o compromisso com o seu casamento|wp20081101/manter-compromisso-com-seu-casamento|lea
Como fazer seu segundo casamento dar certo|wp20130701/como-fazer-segundo-casamento-dar-certo|cas
Maridos — como tornar seu lar seguro|wp20150101/bom-marido|cas
O caminho para a felicidade — Mostre amor|despertai-n1-2018-mar-abr/caminho-para-felicidade-mostre-amor|ger
O casamento é apenas um compromisso formal?|g201311/papeis-no-casamento|lea
Quando um dos cônjuges tem necessidades especiais|wp20091101/conjuge-necessidades-especiais|lea
Como resolver diferenças no casamento|wp20080201/resolver-diferencas|com
Como resolver problemas em seu casamento|wp20080501/resolver-problemas|com
Como lidar com as diferenças|g201512/diferencas-no-casamento|pac
Como se livrar do ressentimento|g201409/ressentimento-casamento|per
Família feliz — Perdão|despertai-no2-2018-jul-ago/familia-feliz-perdao|per
Mudanças que os filhos trazem ao casamento|wp20110501/Mudanças-que-os-filhos-trazem-ao-casamento|fil
Quando os filhos saem de casa|despertai-n4-agosto-2017/quando-filhos-saem-de-casa|cas
Quando uma amizade se torna íntima demais|g201310/amizade-torna-intima-demais|lea
Quando seu casamento não é o que você esperava|g201403/quando-casamento-nao-e-que-esperava|cas
Recuperar a confiança no casamento|wp20120501/recuperar-confianca-no-casamento|per
Como ter um bom relacionamento com os sogros|g201503/como-ter-bom-relacionamento-com-sogros|par
Como cuidar de um parente com uma doença terminal|wp201707/como-cuidar-de-parente-com-doenca-terminal|par
Os desafios de uma família com enteados|wp20130501/desafios-familia-com-enteados|fil
Os relacionamentos "mais complicados"|g201204/Os-relacionamentos-mais-complicados|par
Lidar com dívidas|wp20121101/lidar-com-dividas|din
Como controlar os gastos|g201406/como-controlar-gastos|din
Administrar o dinheiro|wp20090801/administrar-o-dinheiro|din
Como ser um bom ouvinte|g201312/como-ser-bom-ouvinte|com
Como conversar sobre problemas|despertai-n3-junho-2016/comunicacao-no-casamento-problemas|com
Como chegar a um acordo|g201412/chegar-acordo-casamento|com
Como acabar com a tática do silêncio|g201306/tatica-do-silencio-casamento|com
Como parar de discutir|g201302/parar-de-discutir-com-conjuge|pac
Como evitar ferir com palavras|g201304/evitar-ferir-com-palavras|com
Como pedir desculpas|g201509/como-pedir-desculpas-casamento|per
Aprenda a perdoar (casamento)|g201309/aprenda-a-perdoar|per
Desempenhem bem o papel de pais|g201210/desempenhem-bem-papel-de-pais|fil
Como elogiar os filhos|g201511/elogios-motivam-filhos|fil
Ensine seu filho a ser humilde|despertai-n6-dezembro-2017/ensine-seu-filho-ser-humilde|fil
O que faz alguém ser um bom pai ou uma boa mãe?|wp20150601/o-que-faz-alguem-ser-bom-pai-ou-boa-mae|fil
Família feliz — Exemplo|despertai-no2-2018-jul-ago/familia-feliz-exemplo|fil
Quando seu filho tem uma deficiência|wp20130201/filho-deficiente|fil
É importante dar tarefas aos filhos|despertai-n3-junho-2017/importante-dar-tarefas-aos-filhos|fil
Como criar filhos bondosos num mundo egoísta|g201301/criar-filhos-bondosos|fil
Ensine valores morais a seus filhos|wp20110201/valores-morais-filhos|fil
Criar filhos responsáveis|wp20100501/criar-filhos-responsaveis|fil
Como ensinar seus filhos a amar a Deus?|wp20141201/ensinar-filhos-sobre-deus|fil
Como ensinar seus filhos a ter autocontrole|g201508/ensinar-filhos-autocontrole|fil
Disciplinar os filhos|wp20090201/disciplinar-os-filhos|fil
O que aconteceu com a disciplina?|g201504/disciplinar-filhos|fil
Como ensinar seus filhos a obedecer|g201505/como-ensinar-filhos-obedecer|fil
Como dizer "não"|g201408/como-dizer-nao|fil
Como controlar as birras|g201307/como-controlar-as-birras|fil
O que fazer quando seu filho mente|g201411/por-que-criancas-mentem|fil
Comunicação com adolescentes|wp20080801/comunicacao-com-adolescentes|fil
Preparar os adolescentes para a vida adulta|wp20090501/preparar-adolescentes-vida-adulta|fil
Como se comunicar com seu filho adolescente|g201301/comunicar-com-seu-filho-adolescente|fil
Como conversar com seu filho adolescente sem discutir|wp20131101/conversar-com-adolescente-sem-discutir|fil
Como disciplinar seu filho adolescente|g201305/discipline-filho-adolescente|fil
Como estabelecer regras para adolescentes|g201303/estabeleca-regras-para-adolescentes|fil
Como ensinar seu filho a usar a internet com segurança|g201405/ensinar-seu-filho-usar-internet-com-seguranca|fil
Será que Deus sente a sua dor?|sentinela-no3-2018-set-out/sera-que-deus-sente-a-sua-dor|deu
Você se sente próximo de Deus?|wp20141201/amizade-com-deus|deu
Como o amor de Deus pode fazer a diferença em sua vida?|sentinela-no3-2018-set-out/como-o-amor-de-deus-pode-fazer-a-diferenca-em-sua-vida|deu
Quais são as qualidades de Deus?|sentinela-no1-2019-jan-fev/como-e-deus|deu
O que a Bíblia diz sobre a fé?|despertai-n3-junho-2016/fe-o-que-a-biblia-diz|fe
O que a Bíblia diz sobre oração?|g201409/como-orar|ora
Oração — como pode ajudar você|wp20151001/beneficios-da-oracao|ora
Será que Deus ouve nossas orações?|sentinela-no1-2021-jan-fev/sera-que-deus-ouve-oracoes|ora
Lancem sobre ele toda a sua ansiedade|sentinela-no1-2023/oracao-ajuda-saude-mental|emo
Continue orando para receber as bênçãos de Deus|sentinela-no3-2020-set-out/continue-orando-receber-bencaos-deus|ora
Por que ler a Bíblia?|wp201701/Por-que-ler-a-Bíblia|bib
Permite que Deus fale com você todos os dias?|wp20090801/tabela-leitura-diaria-da-biblia|bib
Por que estudar a Bíblia?|wp20150401/por-que-estudar-a-biblia|bib
Fique satisfeito e seja generoso|despertai-n1-2018-mar-abr/caminho-para-felicidade-satisfeito-e-generoso|din
O que a Bíblia diz sobre gratidão?|despertai-n5-2016-outubro/o-que-a-biblia-diz-sobre-gratidao|ger
Bondade — uma qualidade essencial aos olhos de Deus|wp20120901/mostrar-bondade-essencial|ger
Preconceito — Tente entender as pessoas|despertai-no3-2020-nov-dez/preconceito-tente-entender-pessoas|res
Olhe além das aparências|sentinela-no1-2022-jan-fev/olhe-alem-das-aparencias|res
Brandura — a qualidade dos fortes|a-sentinela-estudo-dezembro-2016/brandura-a-qualidade-dos-fortes|pac
Como ser mais paciente|g201212/ser-mais-paciente|pac
Como você pode fazer as pazes com alguém?|g201203/Como-você-pode-fazer-as-pazes-com-alguém|per
O caminho para a felicidade — Perdoe|despertai-n1-2018-mar-abr/caminho-para-felicidade-perdoe|per
Perdoe generosamente|wp20151001/como-perdoar-generosamente|per
Por que vale a pena ser honesto?|a-sentinela-janeiro-2016/seja-honesto|hon`);
mk('c','m',FA,`Não deixe o ciúme destruir o seu casamento|nao-deixe-ciume-destruir-seu-casamento|cas
Como ter mais paciência?|como-ter-mais-paciencia|pac
Seja amoroso e carinhoso|casamento-mostrar-amor-e-carinho|cas
Como ser mais carinhoso|como-ser-mais-carinhoso-casamento|cas
Como lidar com manias irritantes?|mania-irritante|pac
Como deixar o trabalho "no trabalho"?|como-deixar-trabalho-no-trabalho|tem
Lidar com pontos de vista diferentes|casamento-pontos-de-vista-diferentes|com
Quando o marido e a esposa têm pontos de vista diferentes|pontos-de-vista-diferentes|com
Como evitar o "divórcio grisalho"|evitar-divorcio-grisalho|lea
Passem tempo de qualidade juntos|tempo-de-qualidade-juntos|tem
Como controlar o uso da tecnologia em seu casamento?|uso-da-tecnologia-no-casamento|tec
Como controlar a raiva|como-controlar-a-raiva|pac
Como ser um bom pai|como-ser-um-bom-pai|fil
Devo colocar meu filho numa creche?|colocar-filho-creche|fil
Meu filho deve ter um smartphone?|filho-deve-ter-smartphone|fil
Ensine seu filho a usar um smartphone de maneira responsável|filhos-smartphone-responsavel|fil
Incentivar as crianças a ler — Parte 1: Ler ou assistir vídeos?|por-que-importante-incentivar-criancas-a-ler|fil
Incentivar as crianças a ler — Parte 2: Tela ou papel?|ler-tela-ou-papel|fil
Ajude seus filhos a lidar com notícias ruins|ajude-filhos-lidar-noticias-ruins|fil
Por que é bom fazer atividades criativas?|atividades-criativas|fil
O que fazer se meu filho está entediado?|criancas-entediadas|fil
Ensine seu filho a mostrar gratidão|ensine-gratidao|fil
Como ajudar seus filhos a lidar com frustrações|ajudar-filhos-lidar-com-frustracoes|fil
Como ajudar seu filho a tirar notas melhores|como-ajudar-filho-tirar-notas-melhores|fil
O que eu faço se o meu filho está sofrendo bullying?|meu-filho-esta-sofrendo-bullying|fil
Como falar com seus filhos sobre racismo?|falar-com-filhos-sobre-racismo|fil
Como falar com seu filho sobre bebidas alcoólicas|falar-com-filhos-sobre-bebidas-alcoolicas|fil
O que fazer quando seu filho decepciona você?|filho-decepciona-confianca-pais|fil
O que fazer para os filhos ouvirem seus conselhos?|filhos-ouvirem-conselhos|fil
Devo deixar meu filho usar redes sociais?|devo-deixar-filho-usar-redes-sociais|fil
Ensine seu filho adolescente a usar as redes sociais com segurança|ensine-filho-adolescente-redes-sociais-seguranca|fil`);
mk('c','m',BF,`Deus pode ajudá-lo a ter um casamento feliz|deus-casamento-feliz|cas
Seja leal|seja-leal|lea
Como resolver problemas|como-resolver-problemas|com
Como administrar o dinheiro|como-administrar-dinheiro|din
Como manter a paz com seus parentes|manter-paz-com-parentes|par
Como um bebê muda o casamento|como-um-bebe-muda-casamento|fil
Como educar seus filhos|como-educar-seus-filhos|fil
Adore a Jeová com sua família|aproveite-adoracao-familia|ado`);
mk('c','m',PQ,`O que a Bíblia diz sobre o casamento?|casamento-na-biblia|cas
O que a Bíblia diz sobre cuidar de pais idosos?|ajuda-cuidar-pais-idosos|par
O que significa honrar seu pai e sua mãe?|honrar-seu-pai-e-mae|par
Problemas financeiros e dívidas — a Bíblia pode ajudar?|o-dinheiro-e-a-biblia|din
Como você pode ser amigo de Deus?|voce-pode-ser-amigo-deus|deu
Pelo que posso orar?|pelo-que-posso-orar|ora
Por que orar em nome de Jesus?|orar-em-nome-de-jesus|ora
O que é preciso para entender a Bíblia?|entender-a-biblia|bib`);
mk('c','v','biblioteca/videos/',`Um amor de verdade|amor-de-verdade/video|cas
Por que temos fé na existência de Deus|outros-videos/por-que-temos-fe-existencia-deus|fe`);

}
