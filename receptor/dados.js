const J = "https://www.jw.org/pt/", PV = "biblioteca/videos/torne-se-amigo-de-jeova/", PA = "ensinos-biblicos/criancas/projetos-adoracao-familia/", PF = "biblioteca/livros/verdadeira-fe/", PR = "biblioteca/revistas/", PQ = "ensinos-biblicos/perguntas/";
const COR = { ceu: "#8fd6f0", sol: "#ffd23f", coral: "#ff9b84", verde: "#9ddfae", lilas: "#c9b6f5", rosa: "#ffb3cf" };
const CORES = Object.values(COR);
const PERG = ["perg", "lines", "Perguntas para todos responderem", "Uma pergunta por linha"];
const T = {
  cantico: { n: "Cântico", d: "Cantar juntos", c: COR.rosa, i: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z", f: [["texto", "area", "Instrução"], ["url", "url", "Link da música"]] },
  oracao: { n: "Oração", d: "Início ou encerramento", c: COR.lilas, i: "M12 21c-5-3-8-6.500-8-10.500A4.500 4.500 0 0 1 12 8a4.500 4.500 0 0 1 8 2.500C20 14.500 17 18 12 21z", f: [["texto", "area", "Lembretes para a oração"]] },
  leitura: { n: "Leitura da Bíblia", d: "Textos com link e perguntas", c: COR.ceu, i: "M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14", f: [["ref", "text", "Textos bíblicos", "Ex.: Rute 1:16, 17; Provérbios 17:17"], ["texto", "area", "Orientação para a leitura"], PERG] },
  video: { n: "Vídeo", d: "Do jw.org ou seu arquivo", c: COR.coral, i: "M3 5h18v14H3zM10 9l5 3-5 3z", f: [["url", "url", "Link do vídeo"], ["midia", "video", "Ou envie um arquivo de vídeo (até 32 MB)"], ["texto", "area", "Para observar enquanto assiste"], PERG] },
  materia: { n: "Matéria", d: "Artigo, texto ou pesquisa", c: COR.verde, i: "M5 3h10l4 4v14H5zM9 11h6M9 15h6", f: [["texto", "area", "Texto ou resumo com suas palavras"], ["url", "url", "Link da matéria"], ["midia", "imagem", "Imagens"], PERG] },
  imagem: { n: "Imagem", d: "Observar e comentar", c: COR.sol, i: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M16 9h.01", f: [["midia", "imagem", "Imagens"], ["texto", "area", "Legenda"], PERG] },
  conversa: { n: "Conversa", d: "Perguntas com respostas de todos", c: COR.ceu, i: "M4 4h16v12H9l-5 4z", f: [["texto", "area", "Introdução"], PERG] },
  quiz: { n: "Quiz", d: "Múltipla escolha", c: COR.sol, i: "M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 18h.01M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", f: [["itens", "quiz", "Perguntas"]] },
  quem: { n: "Quem sou eu?", d: "Dicas uma por uma", c: COR.lilas, i: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6", f: [["dicas", "lines", "Dicas, da mais difícil à mais fácil", "Uma dica por linha"], ["resp", "text", "Resposta"], ["ref", "text", "Onde está na Bíblia"]] },
  pares: { n: "Ligue os pares", d: "Combinar duas colunas", c: COR.verde, i: "M4 7h4M4 17h4M16 7h4M16 17h4M8 7l8 10M8 17l8-10", f: [["texto", "area", "Instrução"], ["itens", "pares", "Pares"]] },
  ordem: { n: "Coloque em ordem", d: "Montar a sequência da história", c: COR.rosa, i: "M10 6h10M10 12h10M10 18h10M4 5l1-1v4M4 11h2l-2 3h2M4 17h2v3H4", f: [["texto", "area", "Instrução"], ["itens", "lines", "Acontecimentos na ordem certa", "Um por linha; a página embaralha ao exibir"]] },
  teatro: { n: "Encenação", d: "Papéis para cada pessoa", c: COR.coral, i: "M4 4h16v8a8 8 0 0 1-16 0zM9 9h.01M15 9h.01M9 14c2 2 4 2 6 0", f: [["texto", "area", "A cena"], ["ref", "text", "Textos bíblicos"], ["itens", "lines", "Papéis", "Um por linha"]] },
  atividade: { n: "Atividade manual", d: "Desenho, maquete, experiência", c: COR.verde, i: "M4 20l4-1L20 7l-3-3L5 16zM14 7l3 3", f: [["texto", "area", "O que vamos fazer"], ["mat", "lines", "Materiais", "Um por linha"], ["passos", "lines", "Passos", "Um por linha"], ["cron", "number", "Cronômetro (minutos, 0 para não usar)"], ["url", "url", "Link da atividade"], ["midia", "imagem", "Imagens de exemplo"]] },
  meta: { n: "Meta da semana", d: "O que vamos colocar em prática", c: COR.sol, i: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 12h.01", f: [["texto", "area", "Convite"], ["itens", "lines", "Sugestões de metas", "Uma por linha"]] }
};
const cant = { t: "cantico", tit: "Vamos cantar", min: 4, texto: "Deixem as crianças escolher a música de hoje.", url: J + "biblioteca/videos/torne-se-amigo-jeova-cante-com-a-gente/" };
const orar = { t: "oracao", tit: "Oração inicial", min: 2, texto: "Combinem quem vai fazer a oração." };
const fim = { t: "oracao", tit: "Oração final", min: 2, texto: "Lembrem de algo que aprenderam hoje." };
const q = (p, a, b, c) => ({ p, a, b, c }), par = (a, b) => ({ a, b });
const vid = (tit, u, texto, perg) => ({ t: "video", tit, min: 8, url: J + u, texto, perg });
const mat = (tit, u, texto, perg) => ({ t: "materia", tit, min: 10, url: J + u, texto, perg });
const ler = (ref, texto, perg, tit = "Leitura da Bíblia") => ({ t: "leitura", tit, min: 10, ref, texto, perg });
const meta = (...itens) => ({ t: "meta", tit: "Nossa meta da semana", min: 5, texto: "Cada um escolhe algo para praticar até o próximo estudo.", itens });
const PRONTAS = [
  { k: "rute", tit: "Rute e Noemi: amizade leal", tema: "Lealdade", faixa: "Todos", cor: COR.coral, desc: "Uma história sobre ficar ao lado de quem precisa, com encenação e jogo de sequência.", s: [
    orar,
    cant,
    ler("Rute 1:1-18", "Dividam a leitura: narrador, Noemi, Rute e Orpa.", ["Por que Noemi queria que as noras voltassem para casa?", "O que Rute deixou para trás ao seguir com Noemi?", "O que a decisão de Rute mostra sobre a fé dela?"]),
    { t: "teatro", tit: "Na estrada para Belém", min: 12, texto: "Encenem a despedida: Noemi insiste, Orpa volta e Rute decide ficar.", ref: "Rute 1:8-18", itens: ["Noemi", "Rute", "Orpa", "Narrador"] },
    { t: "ordem", tit: "O que aconteceu primeiro?", min: 6, texto: "Toquem nos acontecimentos na ordem certa.", itens: ["A família de Elimeleque se muda para Moabe", "Noemi perde o marido e os dois filhos", "Rute decide ir com Noemi para Belém", "Rute recolhe espigas no campo de Boaz", "Rute se casa com Boaz", "Nasce Obede, avô de Davi"] },
    mat("Projeto: o que é um amigo leal", PA + "amigo-leal-rute-noemi/", "Abram o projeto no jw.org e escolham uma das atividades.", ["Como podemos ser leais quando um amigo está triste?"]),
    meta("Ajudar alguém idoso", "Ligar para um amigo que está desanimado", "Cumprir algo que prometi"),
    fim
  ] },
  { k: "davi", tit: "Davi e Golias: coragem de verdade", tema: "Coragem", faixa: "Crianças", cor: COR.sol, desc: "De onde veio a coragem de Davi? Vídeo, quiz e uma medida gigante na parede.", s: [
    orar,
    cant,
    ler("1 Samuel 17:32-50", "Prestem atenção no que Davi diz sobre Jeová antes da luta.", ["Do que Davi se lembrou para ter coragem?", "Em quem Davi confiou: na funda ou em Jeová?"]),
    vid("Jeová ajudará você a ter coragem", PV + "jeova-ajudara-voce-a-ter-coragem/", "Reparem no que dá medo e no que ajuda a vencer o medo.", ["Quando você precisou de coragem?"]),
    { t: "quiz", tit: "Quiz do vale de Elá", min: 6, itens: [q("Quantas pedras Davi pegou no riacho?", "Cinco", "Três", "Sete"), q("Que animais Davi já tinha enfrentado?", "Um leão e um urso", "Um lobo e uma cobra", "Um leopardo e um lobo"), q("Por que Davi não usou a armadura de Saul?", "Não estava acostumado com ela", "Ela estava quebrada", "Saul não deixou"), q("Por quantos dias Golias desafiou Israel?", "40", "7", "12")] },
    { t: "atividade", tit: "O tamanho de Golias", min: 12, texto: "Golias tinha quase 3 metros de altura. Vamos ver o que isso significa!", mat: ["Fita métrica", "Barbante ou papel", "Fita adesiva"], passos: ["Meçam quase 3 metros de barbante", "Estiquem no chão ou na parede", "Marquem a altura de cada pessoa da família ao lado", "Conversem: o que parece um gigante para nós hoje?"], cron: 10 },
    mat("Projeto: como ser mais corajoso", PA + "ser-corajoso/", "Mais atividades sobre coragem no jw.org.", []),
    meta("Falar de Jeová para um colega", "Orar quando sentir medo", "Defender o que é certo"),
    fim
  ] },
  { k: "jonas", tit: "Jonas: fugir ou obedecer?", tema: "Misericórdia", faixa: "Crianças", cor: COR.ceu, desc: "Uma viagem por mar até Nínive, com jogo de dicas e conversa sobre segundas chances.", s: [
    orar,
    cant,
    { t: "quem", tit: "De quem estamos falando?", min: 4, dicas: ["Eu era profeta e recebi uma missão difícil", "Peguei um navio para o lado contrário", "Uma tempestade começou por minha causa", "Passei três dias dentro de um grande peixe"], resp: "Jonas", ref: "Jonas 1:1-3, 17" },
    ler("Jonas 1:1-17; 3:1-10", "Façam os sons da história: vento, ondas, multidão.", ["Por que Jonas fugiu?", "O que os moradores de Nínive fizeram ao ouvir o aviso?", "Como Jeová reagiu?"]),
    { t: "ordem", tit: "A viagem de Jonas", min: 5, texto: "Toquem na ordem certa.", itens: ["Jeová manda Jonas a Nínive", "Jonas embarca para Társis", "Uma tempestade atinge o navio", "Um grande peixe engole Jonas", "Jonas prega em Nínive", "O povo se arrepende"] },
    mat("Jonas aprendeu uma lição de misericórdia", PF + "jonas-aprendeu-uma-licao-de-misericordia/", "Leiam juntos um trecho da matéria.", ["O que Jonas precisava aprender sobre as pessoas de Nínive?"]),
    { t: "atividade", tit: "Teatro dentro do peixe", min: 12, texto: "Montem o peixe com um lençol e cadeiras e contem a história lá dentro.", mat: ["Lençol", "Cadeiras", "Lanterna"], passos: ["Montem a cabana", "Entrem com a lanterna", "Cada um conta uma parte da história", "Leiam Jonas 2:1, 2"], cron: 10 },
    meta("Obedecer na primeira vez", "Dar uma segunda chance a alguém"),
    fim
  ] },
  { k: "nome", tit: "O nome de Deus é Jeová", tema: "Conhecer a Deus", faixa: "Crianças", cor: COR.lilas, desc: "Para os pequenos conhecerem Jeová pelo nome e pelas qualidades.", s: [
    orar,
    cant,
    vid("O nome de Jeová", PV + "nome-de-jeova/", "Contem quantas vezes ouvem o nome de Deus.", ["O que você aprendeu sobre o nome de Deus?"]),
    ler("Salmo 83:18; Êxodo 3:13-15; Mateus 6:9", "Cada pessoa lê um texto.", ["Por que é importante chamar um amigo pelo nome?", "O que Jesus ensinou sobre o nome de Deus?"]),
    { t: "pares", tit: "Nomes que falam de Deus", min: 6, texto: "Vários nomes da Bíblia falam de Deus. Liguem cada nome ao significado.", itens: [par("Jesus", "Jeová é salvação"), par("Elias", "Meu Deus é Jeová"), par("Jonatã", "Jeová deu"), par("Natanael", "Deus deu")] },
    { t: "atividade", tit: "Cartaz das qualidades", min: 12, texto: "Escrevam o nome de Deus no centro e, em volta, desenhem coisas que mostram como ele é.", mat: ["Cartolina", "Lápis de cor", "Tesoura e cola"], passos: ["Escrevam JEOVÁ no meio", "Cada um escolhe uma qualidade: amor, poder, justiça ou sabedoria", "Desenhem um exemplo da criação", "Pendurem em casa"], cron: 12 },
    meta("Usar o nome de Jeová nas orações", "Contar a alguém qual é o nome de Deus"),
    fim
  ] },
  { k: "criacao", tit: "A criação mostra quem é Jeová", tema: "Fé", faixa: "Todos", cor: COR.verde, desc: "Investigar a natureza como cientistas e descobrir o que ela revela sobre o Criador.", s: [
    orar,
    ler("Romanos 1:20; Salmo 139:14; Apocalipse 4:11", "", ["O que podemos aprender sobre Deus olhando a criação?", "Qual parte da criação mais impressiona você?"]),
    vid("O corpo humano revela o amor de Jeová", "biblioteca/videos/outros-videos/criacao-revela-amor-jeova-corpo-humano/", "Anotem um detalhe que vocês não sabiam.", ["Que detalhe mais surpreendeu você?"]),
    { t: "pares", tit: "Os dias da criação", min: 7, texto: "Liguem cada dia ao que foi feito nele, segundo Gênesis capítulo 1.", itens: [par("Dia 1", "Luz"), par("Dia 2", "Expansão entre as águas"), par("Dia 3", "Terra seca e plantas"), par("Dia 4", "Sol, lua e estrelas visíveis"), par("Dia 5", "Peixes e aves"), par("Dia 6", "Animais terrestres e o homem")] },
    { t: "atividade", tit: "Caça aos detalhes", min: 15, texto: "Cada um encontra algo da natureza e vira especialista por um minuto.", mat: ["Folhas, flores, pedras ou frutas", "Lupa ou câmera do celular"], passos: ["Escolham um item cada", "Observem de perto por 2 minutos", "Apresentem: o que é bonito, o que é útil, o que mostra sabedoria"], cron: 10 },
    vid("Para os menores: Jeová fez tudo bonito!", PV + "deus-fez-tudo-bonito/", "", ["O que Jeová fez que deixa você feliz?"]),
    meta("Agradecer por algo da criação todos os dias", "Fazer um passeio na natureza em família"),
    fim
  ] },
  { k: "perdao", tit: "Perdoar como Jeová perdoa", tema: "Perdão", faixa: "Todos", cor: COR.rosa, desc: "A ilustração do escravo que não perdoou e situações reais de dentro de casa.", s: [
    orar,
    cant,
    ler("Mateus 18:21-35", "Pensem em qual personagem vocês seriam.", ["O que o rei fez pelo escravo que devia muito?", "O que esse escravo fez logo depois?", "O que Jesus queria ensinar a Pedro?"]),
    vid("Aprenda a perdoar", PV + "aprenda-a-perdoar/", "", ["O que ajudou a perdoar no vídeo?"]),
    { t: "conversa", tit: "E se fosse aqui em casa?", min: 10, texto: "Pensem juntos em cada situação. Colossenses 3:13 pode ajudar.", perg: ["Seu irmão quebrou algo seu sem querer e não contou. O que você faria?", "Alguém pediu desculpas, mas você ainda está chateado. E agora?", "Quando é melhor simplesmente deixar passar?"] },
    { t: "atividade", tit: "A mochila da mágoa", min: 8, texto: "Uma forma de sentir como a mágoa pesa.", mat: ["Mochila", "Livros ou garrafas de água"], passos: ["Coloquem um peso na mochila para cada mágoa imaginária", "Cada um dá uma volta pela sala", "Tirem os pesos um a um dizendo: eu perdoo", "Conversem sobre a diferença"], cron: 0 },
    mat("Pedro aprendeu a perdoar", PF + "pedro-aprendeu-a-perdoar-com-jesus/", "Para aprofundar com os maiores.", ["O que Jesus fez por Pedro depois que ele errou?"]),
    meta("Pedir desculpas primeiro", "Perdoar algo que ainda me incomoda"),
    fim
  ] },
  { k: "oracao", tit: "Falar com Jeová", tema: "Oração", faixa: "Todos", cor: COR.lilas, desc: "Como orar, pelo que orar e exemplos de pessoas que Jeová ouviu.", s: [
    orar,
    ler("Mateus 6:9-13; Filipenses 4:6, 7; 1 João 5:14", "", ["O que vem primeiro na oração que Jesus ensinou?", "Que resultado a oração traz, segundo Filipenses?"]),
    vid("Sempre fale com Jeová", PV + "sempre-fale-com-jeova/", "", ["Em que momentos podemos falar com Jeová?"]),
    { t: "pares", tit: "Quem orou?", min: 6, texto: "Liguem a pessoa à situação.", itens: [par("Ana", "Pediu um filho"), par("Daniel", "Orava três vezes ao dia"), par("Jonas", "Orou dentro do peixe"), par("Neemias", "Orou antes de responder ao rei"), par("Elias", "Orou no monte Carmelo")] },
    mat("Pelo que posso orar?", PQ + "pelo-que-posso-orar/", "", ["Que assunto você quase nunca menciona nas orações?"]),
    { t: "atividade", tit: "Pote de gratidão e pedidos", min: 10, texto: "Criem um pote para ajudar nas orações da semana.", mat: ["Pote", "Papéis coloridos", "Caneta"], passos: ["Cada um escreve três motivos de gratidão", "Cada um escreve um pedido por outra pessoa", "Tirem um papel por dia para lembrar na oração"], cron: 8 },
    meta("Orar por uma pessoa diferente a cada dia", "Fazer uma oração só de agradecimento"),
    fim
  ] },
  { k: "ouvir", tit: "Ouvir e conversar melhor", tema: "Comunicação", faixa: "Adolescentes", cor: COR.ceu, desc: "Exercícios de escuta para pais e filhos, com textos de Provérbios e Tiago.", s: [
    orar,
    ler("Tiago 1:19; Provérbios 15:1; 18:13; 25:11", "Cada um explica um texto com um exemplo de hoje.", ["Qual desses conselhos é mais difícil para você?", "O que acontece quando respondemos antes de ouvir?"]),
    mat("Como ser um bom ouvinte", PR + "g201312/como-ser-bom-ouvinte/", "Leiam e marquem uma sugestão útil para a nossa casa.", ["Que sugestão combina com a nossa família?"]),
    { t: "atividade", tit: "Um minuto sem interromper", min: 12, texto: "Em duplas: um fala por um minuto, o outro só ouve e depois conta o que entendeu.", mat: [], passos: ["Formem duplas, de preferência pai ou mãe com filho", "Primeiro fala: algo bom da minha semana", "Segundo fala: algo que me preocupa", "Quem ouviu resume com as próprias palavras", "Troquem os papéis"], cron: 1 },
    { t: "conversa", tit: "Conversa aberta", min: 12, texto: "Sem crítica: só ouvir e agradecer pela resposta.", perg: ["Em que momento do dia você mais gosta de conversar?", "O que faz você se sentir ouvido?", "O que podemos mudar no uso do celular em casa?"] },
    mat("Passem tempo de qualidade juntos", "ensinos-biblicos/familia/tempo-de-qualidade-juntos/", "Matéria voltada ao casal; os pais podem ler antes.", []),
    meta("Uma refeição por dia sem celular", "Perguntar como foi o dia e ouvir até o fim"),
    fim
  ] },
  { k: "exodo", tit: "Moisés e a saída do Egito", tema: "Confiança em Jeová", faixa: "Crianças", cor: COR.coral, desc: "Das pragas ao Mar Vermelho, com sequência, quiz e travessia na sala.", s: [
    orar,
    cant,
    ler("Êxodo 14:10-31", "Leiam com emoção: o povo está entre o mar e o exército!", ["Como o povo se sentiu ao ver os egípcios?", "O que Moisés disse para acalmar o povo?", "Como Jeová os salvou?"]),
    { t: "ordem", tit: "As cinco primeiras pragas", min: 6, texto: "Vocês se lembram da ordem?", itens: ["Água vira sangue", "Rãs", "Mosquitos", "Moscões", "Doença nos rebanhos"] },
    { t: "quiz", tit: "Quiz do Êxodo", min: 6, itens: [q("Quantas pragas atingiram o Egito?", "Dez", "Sete", "Doze"), q("O que guiava o povo de dia?", "Uma coluna de nuvem", "Uma estrela", "Um anjo com trombeta"), q("Quem falava ao Faraó junto com Moisés?", "Arão", "Josué", "Calebe"), q("O que Miriã usou para acompanhar o canto?", "Um pandeiro", "Uma harpa", "Uma flauta")] },
    { t: "atividade", tit: "Travessia na sala", min: 12, texto: "Abram o mar com dois lençóis azuis.", mat: ["Dois lençóis ou toalhas azuis", "Mochilas"], passos: ["Dois seguram os lençóis no chão", "Os outros arrumam as mochilas", "Abram o mar e atravessem", "Do outro lado, cada um agradece por algo"], cron: 0 },
    mat("Projeto: Jeová salva os israelitas", PA + "jeova-salva-israelitas/", "Escolham uma atividade do projeto.", []),
    meta("Confiar em Jeová em uma dificuldade", "Aprender um cântico de cor"),
    fim
  ] },
  { k: "jose", tit: "José: fiel longe de casa", tema: "Integridade", faixa: "Adolescentes", cor: COR.verde, desc: "Pressão, injustiça e perdão na vida de um jovem. Bom para conversar com adolescentes.", s: [
    orar,
    ler("Gênesis 39:1-12, 19-23", "", ["Que motivo José deu para dizer não?", "O que ele fez quando a pressão aumentou?", "Ele foi recompensado na hora? O que isso ensina?"]),
    mat("José: como poderia eu cometer esta grande maldade?", PR + "wp20141101/jose-biblia/", "Escolham dois parágrafos para comentar.", ["O que ajudou José a se manter fiel sem a família por perto?"]),
    { t: "conversa", tit: "Situações de hoje", min: 12, texto: "Pensem em como responder antes que aconteça.", perg: ["Um colega manda um vídeo impróprio no grupo. O que você faz?", "Todos vão colar na prova. E você?", "Que frase curta ajuda a dizer não com respeito?"] },
    { t: "ordem", tit: "A vida de José", min: 6, texto: "Toquem na ordem certa.", itens: ["José conta seus sonhos aos irmãos", "É vendido por 20 moedas de prata", "Trabalha na casa de Potifar", "É preso injustamente", "Interpreta os sonhos de Faraó", "Perdoa os irmãos"] },
    { t: "teatro", tit: "Eu sou José, irmão de vocês", min: 12, texto: "Encenem o reencontro. Qual foi a expressão dos irmãos?", ref: "Gênesis 45:1-15", itens: ["José", "Judá", "Benjamim", "Rubem", "Narrador"] },
    mat("Projeto: José salva muitas vidas", PA + "jose-salva-muitas-vidas/", "Atividades do jw.org sobre a história.", []),
    meta("Decidir antes o que responder à pressão", "Fazer o certo mesmo sem ninguém ver"),
    fim
  ] },
  { k: "dinheiro", tit: "Dinheiro e contentamento", tema: "Vida prática", faixa: "Adolescentes", cor: COR.sol, desc: "Princípios bíblicos e um orçamento de mentira para aprender a escolher.", s: [
    orar,
    ler("Lucas 14:28; Hebreus 13:5; 1 Timóteo 6:8; Provérbios 21:5", "", ["O que significa calcular o custo?", "Qual é a diferença entre precisar e querer?"]),
    mat("Como administrar o dinheiro", "biblioteca/brochuras/familia-feliz/como-administrar-dinheiro/", "Leiam juntos e escolham uma sugestão.", ["Que sugestão podemos começar neste mês?"]),
    { t: "atividade", tit: "Orçamento de 100 fichas", min: 15, texto: "Dividam 100 fichas entre os gastos de uma casa. No meio do jogo surge um imprevisto!", mat: ["100 feijões ou botões", "Papéis com nomes dos gastos"], passos: ["Escrevam: moradia, comida, transporte, saúde, lazer, ajudar outros, reserva", "Decidam juntos onde vai cada ficha", "Imprevisto: a geladeira quebrou, tirem 15 fichas", "Conversem sobre o que foi mais difícil"], cron: 12 },
    { t: "conversa", tit: "Preciso ou quero?", min: 8, texto: "", perg: ["O que você comprou e depois quase não usou?", "O que o dinheiro não compra e a nossa família tem?"] },
    mat("Fique satisfeito e seja generoso", PR + "despertai-n1-2018-mar-abr/caminho-para-felicidade-satisfeito-e-generoso/", "", ["Por que ser generoso nos deixa mais felizes?"]),
    meta("Esperar um dia antes de comprar algo", "Separar algo para ajudar outros"),
    fim
  ] },
  { k: "gratidao", tit: "Gratidão e generosidade", tema: "Qualidades cristãs", faixa: "Todos", cor: COR.rosa, desc: "Dez leprosos, duas moedinhas e uma família que aprende a dizer obrigado.", s: [
    orar,
    cant,
    ler("Lucas 17:11-19; Lucas 21:1-4; Atos 20:35", "", ["Por que só um voltou para agradecer?", "Por que Jesus deu tanto valor às moedinhas da viúva?"]),
    { t: "quem", tit: "Quem sou eu?", min: 4, dicas: ["Jesus me observou no templo", "Eu era pobre", "Dei tudo o que tinha para viver", "Coloquei duas moedinhas na caixa do tesouro"], resp: "A viúva pobre", ref: "Lucas 21:1-4" },
    vid("Seja generoso", PV + "seja-generoso/", "", ["O que podemos dar além de coisas?"]),
    { t: "atividade", tit: "Cartões de obrigado", min: 12, texto: "Façam cartões para pessoas que ajudaram a família.", mat: ["Papel colorido", "Canetas", "Adesivos"], passos: ["Cada um escolhe uma pessoa", "Escrevam um motivo específico", "Combinem quando entregar"], cron: 10 },
    mat("O que a Bíblia diz sobre gratidão?", PR + "despertai-n5-2016-outubro/o-que-a-biblia-diz-sobre-gratidao/", "", []),
    meta("Entregar o cartão de obrigado", "Dividir algo de que gosto muito"),
    fim
  ] },
  { k: "ester", tit: "Ester: coragem na hora certa", tema: "Coragem e sabedoria", faixa: "Todos", cor: COR.lilas, desc: "Uma rainha, um plano cruel e uma decisão difícil, com encenação no palácio.", s: [
    orar,
    cant,
    ler("Ester 4:10-17; 5:1-8", "", ["Que risco Ester corria?", "O que ela pediu antes de falar com o rei?", "Como ela mostrou sabedoria, além de coragem?"]),
    { t: "pares", tit: "Quem é quem no palácio", min: 5, texto: "Liguem cada nome ao papel na história.", itens: [par("Ester", "Rainha judia"), par("Mordecai", "Primo que a criou"), par("Assuero", "Rei da Pérsia"), par("Hamã", "Inimigo dos judeus"), par("Vasti", "Rainha anterior")] },
    { t: "teatro", tit: "Diante do rei", min: 12, texto: "Encenem a entrada de Ester no pátio do rei e o convite para o banquete.", ref: "Ester 5:1-8", itens: ["Ester", "Assuero", "Hamã", "Mordecai", "Narrador"] },
    mat("Ester defendeu o povo de Deus", PF + "fe-da-rainha-ester/", "", ["O que Ester nos ensina sobre falar na hora certa?"]),
    meta("Orar antes de uma conversa difícil", "Defender alguém que está sendo tratado mal"),
    fim
  ] }
];
const V = (t, tit, min, o = {}) => ({ t, tit, min, ...o });
const ROTEIROS = [
  { tit: "Projeto em branco", d: "Nenhuma etapa. Você escolhe tudo.", t: "materia", s: [] },
  { tit: "Personagem da Bíblia", d: "Dicas, leitura, encenação, quiz e lição.", t: "quem", s: [V("oracao", "Oração inicial", 2), V("quem", "Quem sou eu?", 5), V("leitura", "A história na Bíblia", 10, { perg: ["Que qualidade essa pessoa mostrou?", "Que erro ou dificuldade ela enfrentou?"] }), V("teatro", "Vamos encenar", 12), V("quiz", "Quiz", 6), V("conversa", "O que aprendemos", 10, { perg: ["Como podemos imitar essa pessoa?"] }), V("meta", "Meta da semana", 5), fim] },
  { tit: "Noite de vídeo", d: "Assistir, pausar e conversar.", t: "video", s: [V("oracao", "Oração inicial", 2), V("conversa", "Antes de assistir", 5, { perg: ["O que você já sabe sobre este assunto?"] }), V("video", "Vídeo", 15, { perg: ["Qual cena mais chamou sua atenção?", "Que texto bíblico combina com o vídeo?"] }), V("atividade", "Desenhe sua cena favorita", 12, { cron: 10 }), V("meta", "Meta da semana", 5), fim] },
  { tit: "Noite de jogos bíblicos", d: "Quiz, pares, sequência e mímica.", t: "quiz", s: [V("oracao", "Oração inicial", 2), V("quem", "Quem sou eu?", 5), V("quiz", "Quiz", 10), V("pares", "Ligue os pares", 6), V("ordem", "Coloque em ordem", 6), V("atividade", "Mímica de personagens", 12, { texto: "Um faz a mímica, os outros adivinham.", cron: 2 }), V("conversa", "O que aprendemos", 6, { perg: ["Que informação nova você aprendeu hoje?"] }), fim] },
  { tit: "Preparar a reunião", d: "Matéria da semana e comentários de cada um.", t: "materia", s: [V("oracao", "Oração inicial", 2), V("materia", "Matéria da semana", 25, { perg: ["Qual é o ponto principal?", "Que parágrafo você quer comentar?"] }), V("leitura", "Textos principais", 10), V("conversa", "Meu comentário com minhas palavras", 12, { perg: ["Escreva seu comentário em uma ou duas frases"] }), V("cantico", "Treinar os cânticos", 8), fim] },
  { tit: "Pesquisa em família", d: "Cada um pesquisa uma parte e apresenta.", t: "conversa", s: [V("oracao", "Oração inicial", 2), V("conversa", "O que queremos descobrir", 5, { perg: ["Que pergunta cada um vai pesquisar?"] }), V("materia", "Fontes da pesquisa", 20), V("imagem", "Mapas e imagens", 8), V("conversa", "Apresentações", 12, { perg: ["O que você descobriu?"] }), V("meta", "Como usar o que aprendemos", 5), fim] },
  { tit: "Treinar a pregação", d: "Apresentações, objeções e revisão.", t: "teatro", s: [V("oracao", "Oração inicial", 2), V("video", "Vídeo para mostrar às pessoas", 6), V("teatro", "Treino na porta", 15, { texto: "Um é o morador, outro é o publicador. Depois troquem.", itens: ["Publicador", "Morador ocupado", "Morador curioso"] }), V("conversa", "O que ajustar", 8, { perg: ["O que ficou bom?", "O que podemos dizer se a pessoa estiver ocupada?"] }), V("meta", "Meta no ministério", 5), fim] },
  { tit: "Passeio com estudo", d: "Ao ar livre, observando a criação.", t: "atividade", s: [V("oracao", "Oração inicial", 2), V("leitura", "Texto do passeio", 5, { ref: "Salmo 104:24" }), V("atividade", "Lista de observação", 30, { passos: ["Algo pequeno e bem projetado", "Um som bonito", "Algo que alimenta outros seres vivos", "Uma cor que nunca reparamos"] }), V("imagem", "Fotos que tiramos", 8, { perg: ["O que esta foto mostra sobre o Criador?"] }), fim] }
];
const BANCO = [
  V("conversa", "O melhor da minha semana", 5, { perg: ["O que alegrou você nesta semana?", "Em que momento você sentiu a ajuda de Jeová?"] }),
  V("conversa", "Entrevista em família", 10, { perg: ["Como você aprendeu a verdade ou começou a gostar da Bíblia?", "Que texto bíblico já ajudou você? Por quê?"] }),
  V("conversa", "O que você faria?", 8, { texto: "Leiam a situação e respondam antes de ver o que a Bíblia diz.", perg: ["Você achou uma carteira com dinheiro. O que faz?"] }),
  V("conversa", "Se eu estivesse lá", 6, { texto: "Imaginem que vocês estão dentro da história.", perg: ["O que você veria, ouviria e sentiria?", "O que você perguntaria ao personagem?"] }),
  V("atividade", "Mímica bíblica", 10, { texto: "Sorteiem um personagem e representem sem falar.", passos: ["Noé", "Sansão", "Zaqueu", "Miriã", "Gideão", "Pedro andando sobre a água"], cron: 1 }),
  V("atividade", "Desenho sem ver", 8, { texto: "Uma pessoa descreve uma cena da Bíblia; os outros desenham sem fazer perguntas.", mat: ["Papel", "Lápis"], cron: 5 }),
  V("atividade", "História em quadrinhos", 20, { texto: "Transformem a história de hoje em seis quadrinhos.", mat: ["Papel", "Lápis de cor", "Régua"], passos: ["Dividam a folha em seis", "Cada um desenha uma parte", "Montem e leiam juntos"], cron: 15 }),
  V("atividade", "Maquete da história", 25, { texto: "Construam o cenário com o que tiver em casa.", mat: ["Massinha ou blocos", "Caixa de papelão", "Papel colorido"], passos: ["Releiam a descrição na Bíblia", "Dividam as partes", "Montem e tirem uma foto"], cron: 20 }),
  V("atividade", "Telefone da Bíblia", 8, { texto: "Um texto curto passa de ouvido em ouvido. Chegou igual?", passos: ["Escolham um texto curto", "Sussurrem de um para o outro", "O último fala em voz alta", "Confiram na Bíblia"] }),
  V("atividade", "Decorar um texto", 8, { texto: "Escrevam o texto em cartões, uma palavra em cada, embaralhem e remontem.", mat: ["Cartões", "Caneta"], cron: 5 }),
  V("atividade", "Receita da época", 30, { texto: "Façam um pão sem fermento e conversem sobre a saída do Egito.", mat: ["Farinha", "Água", "Azeite"], passos: ["Misturem até desgrudar das mãos", "Abram bem fino", "Assem na frigideira com um adulto", "Leiam Êxodo 12:39 enquanto comem"] }),
  V("atividade", "Atividades para imprimir do jw.org", 15, { texto: "Escolham uma folha de atividade para colorir ou completar.", url: J + "biblioteca/series/torne-se-amigo-jeova-atividades-criancas/" }),
  V("quem", "Quem sou eu? Zaqueu", 4, { dicas: ["Eu era rico, mas não era querido", "Trabalhava cobrando impostos em Jericó", "Eu era baixinho", "Subi numa árvore para ver Jesus"], resp: "Zaqueu", ref: "Lucas 19:1-10" }),
  V("quem", "Quem sou eu? Raabe", 4, { dicas: ["Morava numa casa junto à muralha", "Escondi dois homens no telhado", "Coloquei um cordão vermelho na janela", "Eu e minha família sobrevivemos em Jericó"], resp: "Raabe", ref: "Josué 2:1-21" }),
  V("quem", "Quem sou eu? Gideão", 4, { dicas: ["Eu me achava o menor da minha família", "Debulhava trigo escondido", "Pedi um sinal com lã de ovelha", "Venci com só 300 homens"], resp: "Gideão", ref: "Juízes 6:11-16; 7:7" }),
  V("quiz", "Quiz: a família na Bíblia", 6, { itens: [q("Quem era a mãe de Samuel?", "Ana", "Rute", "Débora"), q("Quantos filhos homens Jacó teve?", "Doze", "Dez", "Sete"), q("Quem eram os irmãos de Miriã?", "Moisés e Arão", "Caim e Abel", "Esaú e Jacó"), q("Quem ensinou Timóteo desde pequeno?", "Sua mãe e sua avó", "Seu tio", "O apóstolo Pedro")] }),
  V("quiz", "Quiz: a vida de Jesus", 6, { itens: [q("Em que cidade Jesus nasceu?", "Belém", "Nazaré", "Jericó"), q("Quem batizou Jesus?", "João Batista", "Pedro", "André"), q("Com quantos pães Jesus alimentou cinco mil homens?", "Cinco", "Sete", "Doze"), q("Quem Jesus ressuscitou em Betânia?", "Lázaro", "Jairo", "Estêvão")] }),
  V("pares", "Pais e filhos", 5, { texto: "Quem é filho de quem?", itens: [par("Isaque", "Jacó"), par("Davi", "Salomão"), par("Saul", "Jonatã"), par("Zacarias", "João Batista"), par("Boaz", "Obede")] }),
  V("pares", "Fruto do espírito em ação", 6, { texto: "Liguem a qualidade ao exemplo. Vejam Gálatas 5:22, 23.", itens: [par("Paciência", "Esperar minha vez"), par("Bondade", "Ajudar sem ninguém pedir"), par("Paz", "Encerrar uma briga"), par("Autodomínio", "Parar o jogo na hora combinada")] }),
  V("ordem", "Livros do começo da Bíblia", 4, { texto: "Coloquem os primeiros livros em ordem.", itens: ["Gênesis", "Êxodo", "Levítico", "Números", "Deuteronômio", "Josué"] }),
  V("teatro", "Jornal da Bíblia", 12, { texto: "Apresentem a história de hoje como uma reportagem ao vivo.", itens: ["Apresentador", "Repórter no local", "Testemunha", "Personagem principal"] }),
  V("imagem", "O que está faltando?", 6, { texto: "Observem por 30 segundos e depois respondam sem olhar.", perg: ["Que detalhes você lembra?", "Que parte da história esta imagem mostra?"] }),
  V("meta", "Corrente de bondade", 5, { texto: "Cada gesto de bondade vira um elo de papel na corrente da família.", itens: ["Ajudar em uma tarefa que não é minha", "Elogiar alguém da família", "Escrever um bilhete carinhoso"] })
];
const L = [];
const add = (cat, t, base, txt) => txt.trim().split("\n").forEach((l) => {
  const [a, b] = l.split("|");
  L.push({ cat, t, tit: a.trim(), url: J + base + b.trim() });
});
add("Vídeos para crianças", "video", PV, `Obedeça seus pais|obedeca-seus-pais/
Obedeça a Jeová|obedeca-jeova/
Sempre fale com Jeová|sempre-fale-com-jeova/
É errado roubar|errado-roubar/
Vamos pregar|vamos-pregar/
Por favor e obrigado|por-favor-obrigado/
Dar de coração traz alegria|dar-de-coracao-traz-alegria/
Seja limpo e organizado|seja-limpo-e-organizado/
Jeová criou todas as coisas|jeova-criou-todas-as-coisas/
Divida suas coisas com outros|divida-suas-coisas-com-outros/
Aprenda a perdoar|aprenda-a-perdoar/
Jeová ajudará você a ter coragem|jeova-ajudara-voce-a-ter-coragem/
Prepare seu comentário|prepare-seu-comentario-para-reunioes/
Preste atenção nas reuniões|preste-atencao-nas-reunioes/
Respeite a casa de Jeová|respeite-casa-de-deus/
Seja generoso|seja-generoso/
Fale a verdade|fale-a-verdade/
Tenha mais paciência!|tenha-paciencia/
O nome de Jeová|nome-de-jeova/
Jeová fez tudo bonito!|deus-fez-tudo-bonito/
Faça novos amigos!|fazer-novos-amigos/
O resgate|jesus-resgate-sacrificio/
Imagine-se no Paraíso|imagine-se-no-paraiso/
Não desista mesmo quando te tratarem mal|nao-desista-tratarem-mal/
Seja humilde|seja-humilde/
Mesmo triste, não desista|mesmo-triste-nao-desista/
Pronto para pregar|pronto-para-pregar/
Deixe Jeová feliz|deixe-jeova-deus-feliz/
Ajude os outros|ajude-os-outros/
Use bem o seu tempo|use-bem-o-seu-tempo/
Disciplina é amor|disciplina-amor/
Faça sacrifícios|fazer-sacrificios/
Ame o seu próximo|ame-seu-proximo/
Jeová nos perdoa|jeova-nos-perdoa/
Será que Jeová responde nossas orações?|jeova-responde-nossas-oracoes/
Não desista|nao-desista/
Por que obedecer a Deus se nem podemos vê-lo?|por-que-obedecer-deus-se-nem-o-vemos/
Quem deve ser meu amigo?|Quem-deve-ser-meu-amigo/`);
add("Projetos para adoração em família", "materia", PA, `Como ser mais corajoso|ser-corajoso/
A escolha que você tem que fazer|escolher-servir-a-jeova-deus/
O espírito santo nos dá força|espirito-santo-nos-da-forca/
Como Jeová nos fortalece|jeova-fortalece-voce-e-gideao/
O que é um amigo leal|amigo-leal-rute-noemi/
Raabe obedece às instruções|raabe-obedece-as-instrucoes/
A rebelião de Corá|a-rebeliao-de-cora/
Os israelitas fazem um bezerro de ouro|israelitas-fazem-bezerro-de-ouro/
Jeová salva os israelitas|jeova-salva-israelitas/
Deus envia Moisés ao Egito|deus-moises-egito-10-pragas/
Moisés cresce no Egito|moises-cresce-no-egito/
Aprenda com os outros|aprenda-com-os-outros/
Eles escutaram e obedeceram|eles-escutaram-obedeceram/
Deus quer nos ajudar|deus-quer-nos-ajudar/
José salva muitas vidas|jose-salva-muitas-vidas/
José na terra do Egito|jose-no-egito/
Os filhos de Jacó|filhos-de-jaco/
Ló e sua família|lo-e-familia/
Jacó e Esaú|jaco-esau/`);
add("Atividades e livros para crianças", "materia", "", `Atividades Torne-se Amigo de Jeová|biblioteca/series/torne-se-amigo-jeova-atividades-criancas/
Atividades Vamos Aprender com os Amigos de Jeová|biblioteca/series/atividades-vamos-aprender-amigos-jeova/
Atividades de estudo|ensinos-biblicos/criancas/atividades-de-estudo/
Atividades com figuras|ensinos-biblicos/criancas/atividades-com-figuras/
Cartões bíblicos|ensinos-biblicos/criancas/cartoes-biblicos/
Pôsteres|biblioteca/series/torne-se-amigo-de-jeova-posteres/
Histórias bíblicas ilustradas|ensinos-biblicos/criancas/historias-biblicas-ilustradas/
Aprenda com as Histórias da Bíblia (livro)|biblioteca/livros/aprenda-historias-biblia/
Aprenda do Grande Instrutor (livro)|biblioteca/livros/aprenda-do-grande-instrutor-jesus/
Meu Livro de Histórias Bíblicas|biblioteca/livros/historias-biblicas/
Minhas Primeiras Lições da Bíblia|ensinos-biblicos/criancas/primeiras-licoes-da-biblia/
Ensine Seus Filhos|ensinos-biblicos/criancas/ensine-seus-filhos/`);
add("Personagens da Bíblia", "materia", "", `Abel|${PF}historia-de-abel-na-biblia/
Enoque|${PR}wp201701/enoque-andou-com-deus/
Noé|${PF}registro-biblico-de-noe/
Abraão|${PF}historia-de-abrao-na-biblia/
Sara|${PR}wp201705/sara-biblia/
Rebeca|${PR}sentinela-n3-maio-2016/rebeca-na-biblia/
José e a tentação|${PR}wp20141101/jose-biblia/
Jó|ensinos-biblicos/fe-em-deus/homens-mulheres-biblia/historia-de-jo-integridade/
Miriã|ensinos-biblicos/fe-em-deus/homens-mulheres-biblia/miria-profetisa-cantem-a-jeova/
Raabe|${PR}wp20131101/raabe-na-biblia/
Débora|${PR}wp20150801/debora-mae-em-israel/
Rute e Noemi|${PF}rute-e-noemi/
Rute e Boaz|${PF}rute-e-boaz/
Ana|${PF}oracoes-de-ana/
Samuel|${PF}jovem-samuel-no-tabernaculo/
Jonatã|ensinos-biblicos/fe-em-deus/homens-mulheres-biblia/jonata-da-biblia/
Davi e Golias|${PR}a-sentinela-n5-setembro-2016/davi-golias-batalha/
Davi e Jonatã|ensinos-biblicos/fe-em-deus/homens-mulheres-biblia/davi-jonata-amizade/
Abigail|${PF}historia-de-abigail-na-biblia/
Elias|${PF}profeta-elias-defendeu-a-adoracao-pura/
Jonas|${PF}erros-do-profeta-jonas/
Ester|${PF}fe-da-rainha-ester/
Maria, mãe de Jesus|${PF}anjo-gabriel-visita-maria/
Marta|${PF}marta-teve-sua-fe-recompensada/
Maria Madalena|ensinos-biblicos/fe-em-deus/homens-mulheres-biblia/eu-vi-o-senhor/
Pedro|${PF}pedro-lutou-contra-medo-e-duvida/
Timóteo|${PR}wp20151101/timoteo-exemplo-biblico/`);
add("Fé em Deus e oração", "materia", "", `Deus existe?|${PQ}deus-existe/
Qual é o nome de Deus?|${PR}sentinela-no1-2019-jan-fev/qual-e-nome-deus/
Como você pode ser amigo de Deus?|${PQ}voce-pode-ser-amigo-deus/
Quais são as qualidades de Deus?|${PR}sentinela-no1-2019-jan-fev/como-e-deus/
Por que orar?|${PQ}por-que-orar/
Pelo que posso orar?|${PQ}pelo-que-posso-orar/
Por que orar em nome de Jesus?|${PQ}orar-em-nome-de-jesus/
O que é preciso para entender a Bíblia?|${PQ}entender-a-biblia/
Projeto de leitura da Bíblia|biblioteca/series/outros-assuntos/projeto-leitura-biblia/
Certo e errado: a Bíblia é um guia confiável|${PR}sentinela-no1-2024/certo-errado-biblia-guia-confiavel/`);
add("Fé em Deus e oração", "video", "biblioteca/videos/", `Vídeo: Será que Deus existe?|ensinos-biblicos-importantes-videos/sera-deus-existe/
Vídeo: Será que você pode ser amigo de Deus?|ensinos-biblicos-importantes-videos/voce-amigo-de-deus/
Vídeo: Por que temos fé na existência de Deus|outros-videos/por-que-temos-fe-existencia-deus/
Vídeo: O corpo humano|outros-videos/criacao-revela-amor-jeova-corpo-humano/`);
add("Qualidades e vida em família", "materia", "", `Como ser um bom ouvinte|${PR}g201312/como-ser-bom-ouvinte/
Como controlar a raiva|ensinos-biblicos/familia/como-controlar-a-raiva/
Como ser mais paciente|${PR}g201212/ser-mais-paciente/
O que é um amigo de verdade?|${PR}g201406/o-que-e-amigo-de-verdade/
Perdoe generosamente|${PR}wp20151001/como-perdoar-generosamente/
Por que vale a pena ser honesto?|${PR}a-sentinela-janeiro-2016/seja-honesto/
Ser generoso faz bem!|${PR}wp201703/Ser-generoso-faz-bem/
O que a Bíblia diz sobre gratidão?|${PR}despertai-n5-2016-outubro/o-que-a-biblia-diz-sobre-gratidao/
Ensine seu filho a ser humilde|${PR}despertai-n6-dezembro-2017/ensine-seu-filho-ser-humilde/
Como elogiar os filhos|${PR}g201511/elogios-motivam-filhos/
Conselhos para ter uma família feliz|${PR}despertai-no1-2021-mar-abr/conselhos-para-ter-familia-feliz/
Como administrar o dinheiro|biblioteca/brochuras/familia-feliz/como-administrar-dinheiro/
Como controlar os gastos|${PR}g201406/como-controlar-gastos/`);
add("Músicas", "cantico", "biblioteca/", `Cante com a Gente|videos/torne-se-amigo-jeova-cante-com-a-gente/
Músicas para crianças|musicas-canticos/torne-se-amigo-jeova-musicas-criancas/
Jeová é real|musicas-canticos/torne-se-amigo-jeova-musicas-criancas/jeova-e-real/`);
const LIVROS = "genesis,exodo,levitico,numeros,deuteronomio,josue,juizes,rute,1 samuel,2 samuel,1 reis,2 reis,1 cronicas,2 cronicas,esdras,neemias,ester,jo,salmos,proverbios,eclesiastes,cantico de salomao,isaias,jeremias,lamentacoes,ezequiel,daniel,oseias,joel,amos,obadias,jonas,miqueias,naum,habacuque,sofonias,ageu,zacarias,malaquias,mateus,marcos,lucas,joao,atos,romanos,1 corintios,2 corintios,galatas,efesios,filipenses,colossenses,1 tessalonicenses,2 tessalonicenses,1 timoteo,2 timoteo,tito,filemon,hebreus,tiago,1 pedro,2 pedro,1 joao,2 joao,3 joao,judas,apocalipse".split(",");
