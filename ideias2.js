// Ideias a partir da Biblioteca On-line da Torre de Vigia (wol.jw.org, edição em português do Brasil).
// Linha: título | número do documento no wol.jw.org | tema | textos bíblicos (opcional)
{
const mk=mkIdeia;
const CI=[
 ['Cientistas da criação',at('Cientistas da criação',12,'Observem algo parecido em casa, no quintal ou em fotos.',{mat:['Papel','Lápis','Lupa ou câmera, se tiver'],passos:['O que esse ser vivo consegue fazer?','Para que isso serve?','Desenhem como funciona','Conversem: isso surgiu por acaso ou teve um projeto?'],cron:8})],
 ['Desenho técnico',at('Desenho de inventor',12,'Desenhem o que leram como se fosse o projeto de um inventor.',{mat:['Papel','Lápis de cor'],passos:['Desenhem a parte especial bem grande','Escrevam setas explicando','Mostrem o projeto à família'],cron:10})],
 ['Imitar a natureza',at('Que invenção você faria?',12,'Muitas invenções copiam a natureza. Criem uma também.',{mat:['Papel','Objetos para montar'],passos:['Pensem em um problema do dia a dia','Usem a ideia da criação para resolver','Apresentem a invenção'],cron:10})],
 ['Documentário',{t:'teatro',tit:'Documentário da natureza',min:10,texto:'Apresentem o que aprenderam como um documentário de TV.',itens:['Narrador','Cientista','Quem imita o animal ou a planta','Cinegrafista']}]];
const CA=[
 ['Cantar em partes',at('Cantar em partes',8,'Dividam o cântico: cada um canta uma linha e todos cantam o final.',{passos:['Dividam as linhas','Ensaiem devagar','Cantem do começo ao fim']})],
 ['Gestos',at('Cântico com gestos',10,'Criem um gesto para as palavras mais importantes.',{passos:['Escolham cinco palavras da letra','Inventem um gesto para cada uma','Cantem fazendo os gestos'],cron:7})],
 ['Desenhar o cântico',at('Desenhar o cântico',12,'Cada um desenha uma ideia da letra.',{mat:['Papel','Lápis de cor'],passos:['Escolham uma parte cada','Desenhem sem copiar a letra','Coloquem os desenhos na ordem do cântico'],cron:10})],
 ['Decorar uma parte',at('Aprender de cor',10,'Escolham uma parte curta e aprendam juntos.',{passos:['Leiam em voz alta três vezes','Escondam a letra e tentem lembrar','Cantem sem olhar'],cron:7})],
 ['Texto e cântico',at('Encontre a ligação',10,'Leiam o texto bíblico indicado no cântico e procurem a ideia dele na letra.',{passos:['Leiam o texto na Bíblia','Achem a parte da letra que combina','Expliquem com suas palavras']})]];
const TX=[
 ['Decorar o texto',at('Decorar o texto',10,'Escrevam o texto em cartões, uma palavra em cada, embaralhem e remontem.',{mat:['Cartões','Caneta'],passos:['Escrevam as palavras','Embaralhem','Montem na ordem','Digam o texto sem olhar'],cron:6})],
 ['Com minhas palavras',at('Com minhas palavras',8,'Cada um explica o texto como se falasse com uma criança de 5 anos.',{passos:['Leiam o texto duas vezes','Expliquem em uma frase','Escolham a explicação mais clara'],cron:5})],
 ['Ilustrar o texto',at('Ilustrar o texto',12,'Façam um cartão com o texto e um desenho.',{mat:['Papel','Lápis de cor'],passos:['Escrevam a referência bem grande','Desenhem o que o texto lembra','Coloquem na geladeira ou no espelho'],cron:10})],
 ['Antes e depois',at('O contexto do texto',10,'Leiam os versículos antes e depois para entender melhor.',{passos:['Quem está falando?','Com quem?','Sobre o quê?','O que muda no entendimento?']})]];

// ===== CRIANÇAS =====
mk('k','h','',`Deus começa a criar coisas|1101978053|cri|Gênesis 1:1-8
Um lindo jardim|1101978054|cri|Gênesis 1:11-25; 2:8, 9
O primeiro homem e a primeira mulher|1101978055|cri|Gênesis 1:26-31; 2:18-25
Por que perderam seu lar|1101978056|obe|Gênesis 3:1-24
Começa a vida dura|1101978057|obe|Gênesis 3:16-23; 4:1, 2
Um filho bom e outro mau|1101978058|pac|Gênesis 4:2-16
Um homem corajoso|1101978059|cor|Gênesis 5:21-24; Hebreus 11:5
Gigantes na Terra|1101978060|mor|Gênesis 6:1-8
Noé constrói uma arca|1101978061|obe|Gênesis 6:9-22
O grande Dilúvio|1101978062|fe|Gênesis 7:1-24
O primeiro arco-íris|1101978064|ale|Gênesis 8:18-22; 9:8-17
A grande torre dos homens|1101978065|obe|Gênesis 11:1-9
Abraão — amigo de Deus|1101978066|ami|Gênesis 12:1-7; Tiago 2:23
Deus prova a fé de Abraão|1101978067|fe|Gênesis 22:1-18
A esposa de Ló olhou para trás|1101978068|obe|Gênesis 19:15-26
Isaque obtém uma boa esposa|1101978069|ora|Gênesis 24:10-28
Gêmeos que eram diferentes|1101978070|mor|Gênesis 25:21-34
Jacó vai a Harã|1101978071|psv|Gênesis 28:10-22; 29:1-20
A grande família de Jacó|1101978072|par|Gênesis 35:22-26
Diná fica em apuros|1101978073|ami|Gênesis 34:1; Provérbios 13:20
José é odiado pelos irmãos|1101978074|pac|Gênesis 37:1-35
José é lançado na prisão|1101978075|psv|Gênesis 39:1-6, 20-23
Os sonhos de Faraó|1101978076|fe|Gênesis 41:1-40
José testa seus irmãos|1101978077|per|Gênesis 42:1-24; 44:1-17
Mudança para o Egito|1101978078|per|Gênesis 45:1-15; 46:1-7
Jó é fiel a Deus|1101978079|lea|Jó 1:1-22; 42:10-17
Um rei mau reina no Egito|1101978080|cor|Êxodo 1:6-22
Salvo o menino Moisés|1101978081|cor|Êxodo 2:1-10
Por que Moisés fugiu|1101978082|pac|Êxodo 2:11-25
Arbusto ardente|1101978083|deu|Êxodo 3:1-15
Moisés e Arão com Faraó|1101978084|cor|Êxodo 5:1-9; 7:8-13
As 10 pragas|1101978085|deu|Êxodo 8:1-15; 12:29-32
Travessia do mar Vermelho|1101978086|fe|Êxodo 14:10-31
Um novo tipo de comida|1101978088|ger|Êxodo 16:4-15
Jeová dá suas leis|1101978089|obe|Êxodo 20:1-17
O bezerro de ouro|1101978090|lea|Êxodo 32:1-20
Uma tenda de adoração|1101978091|ado|Êxodo 40:17-38
Os 12 espias|1101978092|cor|Números 13:17-33; 14:6-9
O bastão de Arão brota|1101978093|res|Números 17:1-10
Moisés bate num rochedo|1101978094|pac|Números 20:2-12
A serpente de cobre|1101978095|obe|Números 21:4-9
Uma jumenta fala|1101978096|obe|Números 22:21-35
Josué torna-se líder|1101978097|cor|Deuteronômio 34:1-9; Josué 1:9
Raabe esconde os espiões|1101978098|cor|Josué 2:1-21
Travessia do rio Jordão|1101978099|fe|Josué 3:7-17
Os muros de Jericó|1101978100|obe|Josué 6:1-25
Um ladrão em Israel|1101978101|hon|Josué 7:1-26
Os sábios gibeonitas|1101978102|fe|Josué 9:3-27
O sol ficou parado|1101978103|fe|Josué 10:6-14
Duas mulheres valentes|1101978104|cor|Juízes 4:4-22
Rute e Noemi|1101978105|lea|Rute 1:8-18; 4:13-17
Gideão e seus 300 homens|1101978106|cor|Juízes 7:1-22
A promessa de Jefté|1101978107|lea|Juízes 11:30-40
O homem mais forte|1101978108|psv|Juízes 16:4-30
Um menino serve a Deus|1101978109|obe|1 Samuel 1:24-28; 3:1-18
O primeiro rei de Israel|1101978111|hum|1 Samuel 9:1-21; 10:17-24
Deus escolhe Davi|1101978112|apa|1 Samuel 16:1-13
Davi e Golias|1101978113|cor|1 Samuel 17:20-50
Davi teve de fugir|1101978114|res|1 Samuel 18:5-16; 24:1-15
Abigail e Davi|1101978115|pac|1 Samuel 25:2-35
Davi torna-se rei|1101978116|ado|2 Samuel 5:1-10
Apuros na casa de Davi|1101978117|per|2 Samuel 12:1-14
O sábio rei Salomão|1101978118|ora|1 Reis 3:5-28
Salomão constrói o templo|1101978119|ado|1 Reis 6:1-14
A divisão do reino|1101978120|hum|1 Reis 12:1-17
Jezabel — a rainha má|1101978121|mor|1 Reis 21:1-19
Jeosafá confia em Jeová|1101978122|fe|2 Crônicas 20:1-24
Dois meninos revivem|1101978123|ale|1 Reis 17:17-24; 2 Reis 4:32-37
Menina ajuda um poderoso|1101978124|cor|2 Reis 5:1-14
Jonas e o grande peixe|1101978125|obe|Jonas 1:1-17; 3:1-5
Deus promete um paraíso|1101978126|ale|Isaías 11:6-9; 35:5, 6
Deus ajuda a Ezequias|1101978127|ora|2 Reis 19:14-20, 32-36
Último rei bom de Israel|1101978128|bib|2 Crônicas 34:1-3, 14-21
Um homem sem medo|1101978129|cor|Jeremias 1:4-8; 26:12-15
Quatro rapazes em Babilônia|1101978130|obe|Daniel 1:1-21
Destruição de Jerusalém|1101978131|obe|2 Reis 25:1-12
Eles não se curvaram|1101978133|lea|Daniel 3:8-30
A escrita na parede|1101978134|hum|Daniel 5:1-31
Daniel na cova dos leões|1101978135|ora|Daniel 6:1-28
O povo de Deus sai livre|1101978136|fe|Esdras 1:1-11
Confiança na ajuda de Deus|1101978137|ora|Esdras 8:21-23, 31
Mordecai e Ester|1101978138|cor|Ester 2:5-7; 4:13-16
Os muros de Jerusalém|1101978139|psv|Neemias 4:6-18; 6:15
Um anjo visita Maria|1101978141|hum|Lucas 1:26-38
Jesus nasce num estábulo|1101978142|jes|Lucas 2:1-20
Homens guiados por uma estrela|1101978143|jes|Mateus 2:1-15
O menino Jesus no templo|1101978144|ado|Lucas 2:41-52
João batiza Jesus|1101978145|jes|Mateus 3:13-17
Jesus limpa o templo|1101978146|res|João 2:13-22
Com a mulher junto ao poço|1101978147|pre|João 4:5-26
Jesus ensina num monte|1101978148|jes|Mateus 6:25-34
Jesus ressuscita os mortos|1101978149|ale|Lucas 8:40-42, 49-56
Jesus alimenta muita gente|1101978150|ger|Mateus 14:13-21
Ele ama as criancinhas|1101978151|jes|Marcos 10:13-16
Como Jesus ensinava|1101978152|ger|Lucas 10:25-37
Jesus cura doentes|1101978153|jes|Mateus 15:30, 31
Jesus vem como rei|1101978154|jes|Mateus 21:1-11
No monte das Oliveiras|1101978155|ale|Mateus 24:3-14
Numa sala de sobrado|1101978156|jes|Lucas 22:7-20
Jesus no jardim|1101978157|ora|Mateus 26:36-46
Jesus é morto|1101978158|jes|João 19:16-30
Jesus vive|1101978160|ale|Mateus 28:1-10
Num quarto fechado|1101978161|fe|João 20:19-29
Jesus volta para o céu|1101978162|pre|Atos 1:3-11
Espera em Jerusalém|1101978163|pre|Atos 2:1-17
Libertos da prisão|1101978164|cor|Atos 5:17-42
Estêvão é apedrejado|1101978165|cor|Atos 6:8-15; 7:54-60
Na estrada de Damasco|1101978166|per|Atos 9:1-22
Pedro visita Cornélio|1101978167|pre|Atos 10:24-48
Timóteo, ajudante de Paulo|1101978168|ami|Atos 16:1-5; Filipenses 2:19-22
O rapaz que adormeceu|1101978169|ado|Atos 20:7-12
Náufragos numa ilha|1101978170|psv|Atos 27:39-44; 28:1-10
Paulo em Roma|1101978171|pre|Atos 28:16-31
O fim de toda a maldade|1101978173|ale|Salmo 37:10, 11
Um novo paraíso na Terra|1101978174|ale|Isaías 65:21-25
Como podemos viver para sempre|1101978175|ale|João 17:3`,'Meu Livro de Histórias Bíblicas');
mk('k','m','',`A habilidade anticoagulante da rã-de-vidro|502200155|cri
Ecolocalização|502200156|cri
A habilidade de construção do castor|502200151|cri
O sistema circulatório da girafa|502200152|cri
Uso eficiente de água na natureza|502200150|cri
Hormônios que regulam o corpo|502200147|cri
O leite materno|502200146|cri
A capacidade de transformação das células|502200144|cri
O canto dos pássaros|502200145|cri
A estrutura do besouro-diabólico-de-ferro|502200142|cri
O sistema de filtragem da arraia-jamanta|502200140|cri
A produção coordenada de sons da perereca-japonesa|502200135|cri
A técnica de desova do peixe-rei-da-califórnia|502200131|cri
O ninho do faisão-australiano|502200129|cri
A tromba do elefante|502200141|cri
A beleza artística dos animais|502200134|cri
Transporte de oxigênio|502200130|cri
A língua do beija-flor|502200127|cri
O voo da semente do dente-de-leão|502200126|cri
Fotossíntese|502200128|cri
O mergulho da baleia-bicuda-de-cuvier|502200123|cri
Uso de energia na natureza|502200120|cri
Show de luzes da natureza|502200119|cri
A migração da borboleta-monarca|502200116|cri
O cérebro do esquilo-do-ártico|502200113|cri
A ventosa da rêmora|502200108|cri
A habilidade de ecolocalização do morcego|502200107|cri
A língua do gato|502200106|cri
A pele do tubarão|502200111|cri
A gosma pegajosa do peixe-bruxa|502200102|cri
A casca resistente ao impacto do pomelo|502200101|cri
O mergulho do ganso-patola|502200100|cri
O voo da abelha mamangava|502200105|cri
A gosma pegajosa da lesma|502019464|cri
A estrutura dos dentes da lapa|502019457|cri
Pássaros com cores que nunca desbotam|502019458|cri
A incrível pele do pepino-do-mar|502019453|cri
Como as formigas evitam engarrafamentos?|502019461|cri|Provérbios 6:6-8; Salmo 104:24
A cola da craca|502019452|cri
A posição em V da borboleta-da-couve|502019451|cri
A asa da coruja|502019454|cri
O faro do cachorro|502019450|cri
A cauda do cavalo-marinho|502018196|cri
O limpador de antena da formiga|502018193|cri|Provérbios 6:6-8; Salmo 104:24
A pele autolimpante da baleia-piloto|502018192|cri
O incrível braço do polvo|502018191|cri
O sonar do golfinho|502018190|cri
As manobras impressionantes da mosca-das-frutas|502018121|cri`,'Série Teve um Projeto',CI);

// ===== FAMÍLIA TODA =====
mk('f','h','',`Duas mensagens divinas|1102014604|fe|Lucas 1:5-33
Honra a Jesus antes do nascimento|1102014605|hum|Lucas 1:34-56
Nascimento do precursor|1102014606|fe|Lucas 1:57-79
Maria, gravidez fora do casamento|1102014607|fe|Mateus 1:18-25
Local e data do nascimento|1102014608|jes|Lucas 2:1-20
O filho prometido|1102014609|fe|Lucas 2:21-39
Visita de astrólogos|1102014610|jes|Mateus 2:1-12
Fuga de Herodes|1102014611|obe|Mateus 2:13-23
Infância em Nazaré|1102014612|par|Mateus 13:55, 56; Marcos 6:3
Viagem a Jerusalém|1102014613|ado|Lucas 2:40-52
Preparo de João Batista|1102014614|pre|Mateus 3:1-12
Batismo de Jesus|1102014615|bat|Mateus 3:13-17
Tentações e exemplo de Jesus|1102014616|mor|Mateus 4:1-11
Início dos discípulos|1102014617|pre|João 1:29-51
Primeiro milagre|1102014618|jes|João 2:1-12
Zelo pela adoração verdadeira|1102014619|ado|João 2:13-22
Ensino a Nicodemos|1102014620|jes|João 3:1-21
Crescimento de Jesus e declínio de João|1102014621|hum|João 3:22-36
Ensino a uma samaritana|1102014622|pre|João 4:3-42
Segundo milagre em Caná|1102014623|fe|João 4:43-54
Sinagoga em Nazaré|1102014624|cor|Lucas 4:16-30
Pescadores de homens|1102014625|pre|Mateus 4:13-22
Obras em Cafarnaum|1102014626|jes|Marcos 1:21-34
Ministério em outras partes da Galileia|1102014627|pre|Marcos 1:35-39
Cura de um leproso|1102014628|ger|Marcos 1:40-45
Perdão de pecados|1102014629|per|Marcos 2:1-12
Convite a Mateus|1102014630|per|Mateus 9:9-13
Jejum dos discípulos|1102014631|ado|Mateus 9:14-17
Boas obras no sábado|1102014632|ger|João 5:1-16
Filho de Deus: a relação com o Pai|1102014633|jes|João 5:17-47
Colheita de cereais no sábado|1102014634|jes|Mateus 12:1-8
O que é permitido no sábado|1102014635|ger|Mateus 12:9-14
Cumprimento de profecia de Isaías|1102014636|fe|Mateus 12:15-21
Escolha dos doze apóstolos|1102014637|ora|Lucas 6:12-16
Sermão do Monte|1102014638|jes|Mateus 5:1-16; 7:24-27
Fé de um centurião|1102014639|fe|Lucas 7:1-10
Ressurreição do filho de uma viúva|1102014640|ale|Lucas 7:11-17
João pergunta sobre o Messias|1102014641|fe|Mateus 11:2-15
Geração indiferente|1102014642|jes|Mateus 11:16-30
Lição sobre perdão|1102014643|per|Lucas 7:36-50
Fonte do poder dos milagres|1102014644|jes|Mateus 12:22-32
Condenação dos fariseus|1102014645|com|Mateus 12:33-50
Ilustrações sobre o Reino|1102014646|jes|Mateus 13:1-33
Acalmando a tempestade|1102014647|fe|Marcos 4:35-41
Poder sobre demônios|1102014648|jes|Marcos 5:1-20
Cura ao tocar a roupa de Jesus|1102014649|fe|Marcos 5:21-34
Menina volta a viver|1102014650|ale|Marcos 5:35-43
Rejeição em Nazaré|1102014651|psv|Marcos 6:1-6
Pregação e treinamento|1102014652|pre|Mateus 9:35-38; 10:1-15
Preparo diante de perseguição|1102014653|cor|Mateus 10:16-33
Alimentação com pães e peixes|1102014655|ger|Mateus 14:13-21
Controle sobre a natureza|1102014656|fe|Mateus 14:22-36
Pão da vida|1102014657|jes|João 6:25-48
Palavras que chocam|1102014658|lea|João 6:48-71
O que torna impuro|1102014659|mor|Marcos 7:1-23
Cura de menina e de um surdo|1102014660|ger|Marcos 7:24-37
Multiplicação de pães e fermento|1102014661|ger|Marcos 8:1-21
Quem é o Filho do Homem|1102014662|jes|Mateus 16:13-27
Transfiguração|1102014663|fe|Mateus 17:1-13
Expulsão de demônio de menino|1102014664|fe|Marcos 9:14-29
Lição de humildade|1102014665|hum|Marcos 9:30-37
Conselhos sobre tropeços|1102014666|per|Mateus 18:6-20
Importância de perdoar|1102014667|per|Mateus 18:21-35
Ensino na viagem a Jerusalém|1102014668|lea|Lucas 9:51-62
Festividade das Tendas|1102014669|cor|João 7:11-32
Ensino em Jerusalém|1102014670|jes|João 7:37-52
Luz do mundo|1102014671|jes|João 8:12-36
Pai: Abraão ou Diabo|1102014799|mor|João 8:37-59
Cura de cego de nascença|1102014790|jes|João 9:1-18
Fariseus e o homem cego|1102014791|cor|João 9:19-41
70 discípulos enviados|1102014672|pre|Lucas 10:1-24
Bom samaritano|1102014673|ger|Lucas 10:25-37
Hospitalidade e oração|1102014674|ora|Lucas 10:38-42; 11:1-13
Fonte da felicidade|1102014675|obe|Lucas 11:14-36
Refeição com fariseu|1102014676|hon|Lucas 11:37-54
Conselhos sobre riquezas|1102014677|din|Lucas 12:13-34
Administrador fiel|1102014678|lea|Lucas 12:35-48
Destruição anunciada|1102014679|obe|Lucas 13:1-21
Bom Pastor|1102014680|jes|João 10:1-21
Jesus e o Pai são um|1102014681|jes|João 10:22-42
Ministério na Pereia|1102014682|pre|Lucas 13:22-35
Convite para refeição|1102014683|hum|Lucas 14:1-24
Ser discípulo|1102014684|bat|Lucas 14:25-35
Alegria pelo pecador arrependido|1102014685|per|Lucas 15:1-10
Filho perdido retorna|1102014686|per|Lucas 15:11-32
Sabedoria prática|1102014687|din|Lucas 16:1-13
Homem rico e Lázaro|1102014688|hum|Lucas 16:14-31
Ensino a caminho da Judeia|1102014689|fe|Lucas 17:1-10
Ressurreição e vida|1102014690|ale|João 11:17-37
Lázaro ressuscitado|1102014691|ale|João 11:38-54
Dez leprosos|1102014692|ger|Lucas 17:11-19
Revelação do Filho do Homem|1102014693|tem|Lucas 17:20-37
Oração e humildade|1102014694|ora|Lucas 18:1-14
Divórcio e crianças|1102014695|par|Mateus 19:1-15
Jovem governante rico|1102014696|din|Marcos 10:17-31
Trabalhadores do vinhedo|1102014697|ger|Mateus 20:1-16
Disputa por destaque|1102014698|hum|Marcos 10:32-45
Cegos e Zaqueu|1102014699|per|Lucas 18:35-43; 19:1-10
Dez minas|1102014700|psv|Lucas 19:11-28
Refeição em Betânia|1102014701|ger|João 12:1-11
Entrada em Jerusalém|1102014702|jes|Lucas 19:29-44
Purificação do templo|1102014703|ado|Marcos 11:12-18
Fé ao ouvir a voz de Deus|1102014704|fe|João 12:28-50
Figueira e fé|1102014705|ora|Marcos 11:20-33
Ilustrações sobre vinhedos|1102014706|obe|Mateus 21:28-46
Festa de casamento do rei|1102014707|obe|Mateus 22:1-14
Tentativas de enlaçá-lo|1102014708|com|Mateus 22:15-40
Condenação de opositores religiosos|1102014709|hon|Mateus 23:1-24
Última ida ao templo|1102014710|ger|Marcos 12:41-44
Pedido de sinal|1102014711|ale|Mateus 24:3-22
Virgens: vigilância|1102014712|psv|Mateus 25:1-13
Talentos: diligência|1102014713|psv|Mateus 25:14-30
Julgamento das ovelhas e cabritos|1102014714|ger|Mateus 25:31-46
Aproxima-se a Páscoa|1102014715|lea|Mateus 26:1-19
Humildade na Páscoa|1102014716|hum|João 13:1-17
Ceia do Senhor|1102014717|jes|Lucas 22:19-23
Quem é o maior|1102014718|hum|Lucas 22:24-38
Caminho, verdade e vida|1102014719|jes|João 14:1-31
Dar fruto e ser amigo|1102014720|ami|João 15:1-17
Coragem: vencedor do mundo|1102014721|cor|João 16:16-33
Oração na sala de cima|1102014722|ora|João 17:1-26
Tristeza e oração|1102014723|ora|Mateus 26:36-46
Traição e prisão|1102014724|lea|João 18:2-12
Levado a Anás e Caifás|1102014725|cor|Mateus 26:57-68
Pedro nega|1102014726|cor|Lucas 22:54-62
Sinédrio e Pilatos|1102014727|cor|João 18:28-38
Inocentado por Pilatos e Herodes|1102014728|cor|Lucas 23:4-16
Eis o homem|1102014729|psv|João 19:1-5
Entregue para morrer|1102014730|psv|João 19:6-16
Sofrimento na estaca|1102014731|per|Lucas 23:32-43
Filho de Deus: a morte de Jesus|1102014732|jes|Marcos 15:33-41
Sepultamento|1102014733|cor|Mateus 27:57-66
Túmulo vazio|1102014734|ale|Mateus 28:1-15
Aparições após a ressurreição|1102014735|fe|Lucas 24:13-49
Margem do mar da Galileia|1102014736|per|João 21:1-19
Centenas veem Jesus antes de Pentecostes|1102014737|pre|Mateus 28:16-20; Atos 1:3-11
Cristo à direita de Deus|1102014738|jes|Atos 2:32-36; Hebreus 10:12, 13
Paraíso e designação|1102014739|ale|1 Coríntios 15:24-28; Apocalipse 21:1-5`,'Livro Jesus — o Caminho');
// textos bíblicos explicados: a própria referência é a leitura
mk('f','m','',`Jeremias 11:11|502300161|obe
Provérbios 17:17|502300162|ami
Gálatas 6:9|502300158|psv
Jeremias 33:3|502300157|ora
Hebreus 4:12|502300156|bib
Lucas 1:37|502300155|fe
Apocalipse 21:4|502300154|ale
Atos 1:8|502300153|pre
Isaías 26:3|502300152|emo
2 Coríntios 12:9|502300151|psv
Provérbios 22:6|502300149|fil
1 Coríntios 10:13|502300148|mor
Números 6:24-26|502300146|deu
Salmo 37:4|502300147|deu
Lucas 2:14|502300139|jes
Efésios 3:20|502300138|ora
Romanos 6:23|502300144|jes
Eclesiastes 3:11|502300143|cri
Provérbios 16:3|502300142|mor
Marcos 11:24|502300137|ora
Colossenses 3:23|502300136|psv
1 Pedro 5:6, 7|502300141|emo
Apocalipse 21:1|502300135|ale
João 15:13|502300134|ger
Filipenses 4:8|502300133|mor
Romanos 12:12|502300132|psv
João 14:27|502300131|emo
Mateus 11:28-30|502300130|jes
Gênesis 1:26|502300129|cri
Salmo 46:10|502300128|deu
Miqueias 6:8|502300127|hum
2 Timóteo 1:7|502300126|cor
Romanos 15:13|502300125|ale
João 16:33|502300124|cor
Isaías 40:31|502300123|psv
Filipenses 4:13|502300122|psv
Hebreus 11:1|502300121|fe
Romanos 5:8|502300120|jes
João 14:6|502300119|jes
Romanos 12:2|502300118|mor
Mateus 6:33|502300117|din
Provérbios 3:5, 6|502300115|fe
Filipenses 4:6, 7|502300114|ora
João 1:1|502300113|jes
Salmo 23:4|502300112|cor
Josué 1:9|502300111|cor
João 3:16|502300109|jes
Isaías 42:8|502300110|deu
Êxodo 20:12|502300107|par
Jeremias 29:11|502300106|ale
Isaías 41:10|502300105|cor
Mateus 6:34|502300104|emo
Romanos 10:13|502300102|deu
Marcos 1:15|502300100|pre
Gênesis 1:1|502300101|cri`.split('\n').map(l=>{const p=l.split('|');return `O que significa ${p[0]}?|${p[1]}|${p[2]}|${p[0]}`}).join('\n'),'Série Textos Bíblicos Explicados',TX);
// cânticos: número|título|tema
mk('f','c','',`1|As qualidades de Jeová|deu
2|Teu nome é Jeová|deu
3|Jeová, minha força e esperança|deu
4|"Jeová é o meu Pastor"|deu
5|As obras maravilhosas de Deus|cri
6|Os céus declaram a glória de Deus|cri
7|Jeová, nossa força e poder|deu
8|Jeová é um refúgio|deu
9|Jeová é nosso Rei!|deu
10|A Jeová vou agradecer!|ger
11|A criação dá glória a Jeová|cri
12|Nosso grandioso Deus, Jeová|deu
13|Cristo, o nosso exemplo|jes
14|O novo Rei da Terra|jes
15|Louve o Filho de Jeová!|jes
16|Jeová escolheu nosso Rei|jes
17|"Eu quero!"|jes
18|Obrigado pelo resgate!|jes
19|A Ceia do Senhor|jes
20|Jeová nos deu o seu melhor|jes
21|Vou buscar primeiro o Reino|din
22|Que venha o Reino de Deus!|ale
23|Jeová começou a reinar!|ale
24|Venham para o monte de Jeová!|ado
25|Os filhos ungidos de Jeová|ado
26|"Se fez por meus irmãos, você fez por mim"|ger
27|A vitória dos filhos de Deus|ale
28|Quem pode ser amigo de Jeová?|ami
29|Que nossa vida dê honra ao teu nome!|deu
30|Meu Deus, meu Amigo e Pai|ami
31|Ande com Deus|hum
32|Escolha o lado de Jeová!|lea
33|Deixe Jeová levar seus fardos|emo
34|Andarei em integridade|lea
35|O que é mais importante|tem
36|Proteja o coração|mor
37|Amo a Jeová de todo o coração|deu
38|Jeová vai te dar força|psv
39|Um bom nome|hon
40|Você já decidiu?|mor
41|Escuta minha oração|ora
42|Minha oração a Jeová|ora
43|Uma oração de agradecimento|ora
44|Oração de um servo aflito|ora
45|Os pensamentos do meu coração|mor
46|Obrigado, Jeová!|ger
47|Sempre a Deus vou orar|ora
48|Caminhamos sempre com Jeová|deu
49|Como alegrar a Jeová|obe
50|Minha oração de dedicação|bat
51|Dedicamos nossa vida a Jeová|bat
52|Nossa dedicação|bat
53|Pronto para pregar|pre
54|"Este é o caminho"|obe
55|Nada temam, meus amados!|cor
56|Faça da verdade a sua vida|bib
57|Pregue a todo tipo de pessoas|pre
58|Procuramos os amigos da paz|pre
59|Vamos louvar a Jeová!|ado
60|A mensagem de vida|pre
61|Avancem, Testemunhas!|pre
62|O novo cântico|ado
63|Somos Testemunhas de Jeová!|pre
64|Participamos com alegria na colheita|pre
65|Confiantes, nós vamos continuar!|psv
66|Vamos declarar as boas novas|pre
67|"Pregue a palavra"|pre
68|Plantando a semente do Reino|pre
69|Continue pregando!|pre
70|Procurem os merecedores|pre
71|Marchamos com Jeová|cor
72|Pregar as verdades do Reino|pre
73|Dá-nos coragem|cor
74|A canção do Reino|ale
75|'Estou aqui!'|pre
76|Um sentimento especial|pre
77|Luz num mundo sombrio|pre
78|Ensine a verdade com amor|pre
79|Ensine-os a se manter firmes|psv
80|"Provem e vejam que Jeová é bom"|deu
81|A vida de um pioneiro|pre
82|'Deixe a luz brilhar'|pre
83|"De casa em casa"|pre
84|Vamos fazer nosso melhor|pre
85|Sejam bem-vindos!|ado
86|As reuniões são o nosso lugar|ado
87|As reuniões nos encorajam|ado
88|Os teus caminhos quero entender|bib
89|Escute, obedeça e seja abençoado|obe
90|"Encorajando uns aos outros"|ado
91|Construímos com amor|ado
92|Um lugar que leva teu nome|ado
93|Abençoa nossas reuniões|ado
94|Muito obrigado pela Bíblia|bib
95|A luz clareia mais e mais|bib
96|O livro de Deus é um tesouro|bib
97|A Palavra de Deus nos ajuda a viver|bib
98|A Bíblia, um presente de Deus|bib
99|Muitos irmãos ao meu lado|ado
100|Vamos ser hospitaleiros!|ger
101|Servimos a Jeová em união|ado
102|Ajude os que estão fracos|ger
103|Os anciãos são um presente de Jeová|res
104|Espírito santo — um presente de Deus|deu
105|"Deus é amor"|deu
106|Amor — a qualidade que é sem igual|ger
107|Jeová — o exemplo perfeito de amor|deu
108|O amor leal de Jeová|lea
109|Mostre amor de coração|ger
110|"A alegria que vem de Jeová"|ale
111|Nossos motivos de alegria|ale
112|Jeová, Deus de paz|pac
113|A paz que vem de Deus|emo
114|Seja paciente|pac
115|A paciência de Deus é salvação|pac
116|A força da bondade|ger
117|A qualidade da bondade|ger
118|Jeová, a ti pedimos mais fé|fe
119|Temos que ter fé|fe
120|Seja humilde como Jesus|hum
121|Precisamos ter autodomínio|pac
122|Vamos continuar firmes!|psv
123|Obedecemos a Jeová e à sua organização|obe
124|Sempre leais|lea
125|"Felizes os misericordiosos"|per
126|Sempre fortes, firmes e despertos|psv
127|Que tipo de pessoa eu devo ser|apa
128|Persevere até o fim|psv
129|Eu vou perseverar|psv
130|Vamos perdoar uns aos outros|per
131|O que Jeová uniu|cas
132|Nós somos um|cas
133|Quero ser um jovem leal|lea
134|Os filhos são uma herança de Deus|fil
135|"Seja sábio, meu filho"|obe
136|Jeová o recompensará|psv
137|Mulheres fiéis|fe
138|A beleza dos cabelos brancos|res
139|Imagine a si mesmo no Paraíso|ale
140|Vida eterna, enfim!|ale
141|O milagre da vida|cri
142|A esperança que nos dá coragem|ale
143|Continue ativo e desperto!|psv
144|Olhe para as bênçãos!|ale
145|Deus prometeu um paraíso|ale
146|"Estou fazendo novas todas as coisas"|ale
147|A vida eterna — que bela promessa!|ale
148|Jeová é nosso Salvador|deu
149|Um cântico de vitória|cor
150|Busquem a Deus para obter livramento|deu
151|Ele chamará|ale
152|Um lugar para teu louvor|ado
153|Jeová, me dá coragem|cor
154|Eterno amor|deu
155|Nossa alegria eterna|ale
156|Olhar com fé|fe
157|Paz, enfim!|ale
158|'Não vai se atrasar!'|psv
159|Toda a glória vou te dar|deu
160|As boas novas sobre Jesus|jes
161|Fazer tua vontade é o meu prazer|bat
162|Preciso de ti|ora
163|Felizes são esses olhos|fe
164|Confio em Ti|fe`.split('\n').map(l=>{const [n,t,x]=l.split('|');return `Cântico ${n}: ${t}|${(+n<152?1102016800:1102022800)+ +n}|${x}`}).join('\n'),'Cante de Coração',CA);

// ===== ADOLESCENTES =====
mk('t','m','',`Onde posso encontrar os melhores conselhos?|1102008154|bib
Estou preparado para namorar?|1102008091|nam
Qual o problema de namorar escondido?|1102008092|hon
Será que essa é a pessoa certa para mim?|1102008093|nam
Exemplo a seguir — A sulamita|1102008580|lea
Exemplo a seguir — José|1102008581|mor|Gênesis 39:7-12
O que fazer se eu detesto minha aparência?|1102008099|apa
Por que tenho essa doença?|1102008100|emo
Como posso lidar com a solidão?|1102008103|emo
Por que meu amigo me decepcionou?|1102008104|per
Exemplo a seguir — Lídia|1102008582|ger|Atos 16:14, 15
É errado ter amigos pela internet?|1102008105|tec
Qual o problema de fofocar?|1102008106|com
Como posso melhorar minhas notas?|1102008109|esc
Como posso me proteger na escola?|1102008110|cor
Como posso resistir à pressão dos colegas?|1102008111|cor
Exemplo a seguir — Os três hebreus|1102008583|cor|Daniel 3:16-28
Alguém precisa saber que levo vida dupla?|1102008112|hon
O que preciso saber sobre amizades na escola?|1102008113|ami
Como posso ganhar dinheiro?|1102008116|din
Como posso administrar meu dinheiro?|1102008117|din
Que fazer se minha família é pobre?|1102008118|din
Exemplo a seguir — A viúva pobre|1102008584|ger|Marcos 12:41-44
Como posso lidar com as críticas?|1102008121|hum
Por que tantas regras?|1102008122|obe
Exemplo a seguir — Ezequias|1102008585|psv|2 Reis 18:1-7
O que devo fazer se meus pais brigam?|1102008124|par
Posso ser feliz vivendo apenas com um dos meus pais?|1102008125|par
Como posso controlar minhas emoções?|1102008128|emo
Por que acho que tenho de ser perfeito?|1102008129|hum
Exemplo a seguir — Paulo|1102008586|psv|Romanos 7:21-25
Jogos eletrônicos — devo jogá-los?|1102008134|tec
Como posso manter a música no seu devido lugar?|1102008135|mor
Exemplo a seguir — Davi|1102008587|ado|1 Samuel 16:16-23
Como posso me divertir?|1102008136|tem
Por que seguir as regras da Bíblia?|1102008140|obe
Exemplo a seguir — Asafe|1102008588|fe|Salmo 73:2, 3, 16, 17
Como posso me tornar amigo de Deus?|1102008141|deu
Como posso defender minha crença em Deus?|1102008142|fe
Devo me batizar?|1102008143|bat
O que fazer da minha vida?|1102008144|mor`,'Livro Os Jovens Perguntam, Volume 2');
mk('t','m','',`Como posso conversar com meus pais?|1102011121|com
Por que estamos sempre discutindo?|1102011122|pac
Como posso conseguir mais liberdade?|1102011123|hon
Por que meus pais se separaram?|1102011124|par
Como conviver com o novo casamento de um dos meus pais?|1102011125|par
Como me dar bem com meus irmãos?|1102011126|per
Exemplo a seguir — Jacó|1102011154|per|Gênesis 33:1-11
Estou pronto para sair de casa?|1102011127|mor
Como fazer bons amigos?|1102011130|ami
Como posso resistir à tentação?|1102011131|mor
Por que devo me preocupar com a saúde?|1102011132|sau
O que posso vestir?|1102011133|apa
Como aumentar minha autoestima?|1102011134|apa
O que posso fazer para não ficar tão triste?|1102011135|emo
Exemplo a seguir — Jó|1102011155|psv|Jó 1:20-22
É errado querer um pouco de privacidade?|1102011137|res
Como superar a morte de um dos meus pais?|1102011138|emo
Por que tenho medo de falar sobre minha religião na escola?|1102011141|cor
Como posso lidar com o estresse na escola?|1102011142|esc
Devo largar a escola?|1102011143|esc
Como posso me dar bem com meu professor?|1102011144|res
Exemplo a seguir — Moisés|1102011156|esc|Atos 7:22; Hebreus 11:24-26
Como usar melhor o tempo?|1102011145|tem
Dividido entre duas culturas — o que posso fazer?|1102011146|apa
Por que eles não gostam de mim?|1102011153|apa
Por que elas não gostam de mim?|1102011164|apa
Como vou saber se é mesmo amor?|1102011166|nam
Exemplo a seguir — Rute|1102011157|lea|Rute 1:16, 17; 3:10, 11
Como posso superar o fim do namoro?|1102011165|emo
Será que fumar é tão perigoso assim?|1102011171|sau
É errado participar de bebedeiras?|1102011172|mor
Sou viciado em aparelhos eletrônicos?|1102011176|tec
Por que meus pais não querem que eu me divirta?|1102011177|obe
Como posso sentir prazer em adorar a Deus?|1102011190|ado
Como alcançar meus alvos?|1102011191|bat
Exemplo a seguir — Timóteo|1102011158|bat|Filipenses 2:19-22`,'Livro Os Jovens Perguntam, Volume 1');
mk('t','h','',`Enoque: ele andou com Deus|1102025901|cor|Gênesis 5:21-24; Judas 1:14, 15
Noé: sua fé condenou o mundo|1102025902|fe|Gênesis 6:9-22; Hebreus 11:7
Sara: ela se recusou a olhar para trás|1102025903|fe|Gênesis 12:1-9; Hebreus 11:11
Abraão: o primeiro homem a lutar numa guerra justa|1102025904|cor|Gênesis 14:8-24
Abraão: ele enfrentou seu maior desafio|1102025905|fe|Gênesis 22:1-18
Rebeca: ela aceitou ir para uma terra distante|1102025906|cor|Gênesis 24:50-61
Jacó: ele protegeu sua família com coragem|1102025907|cor|Gênesis 32:6-12; 33:1-11
José: ele resistiu à tentação|1102025908|mor|Gênesis 39:7-12
Sifrá, Puá, Anrão, Joquebede e Miriã: "Pela fé Moisés foi escondido"|1102025909|cor|Êxodo 1:15-21; 2:1-10
Moisés: ele tomou a decisão certa|1102025910|mor|Hebreus 11:24-27
Moisés: "Apresente-se a Faraó"|1102025911|cor|Êxodo 7:1-13
Calebe: ele continuou leal ao seu Deus|1102025912|lea|Números 14:6-9, 24; Josué 14:6-14
Josué: ele obedeceu mesmo sem entender|1102025913|obe|Josué 6:1-20
Raabe: ela escolheu o lado de Jeová|1102025914|lea|Josué 2:1-21
Noemi e Rute: elas enfrentaram juntas as dificuldades|1102025915|lea|Rute 1:6-22
Baraque e Débora: "Certamente irei com você"|1102025916|cor|Juízes 4:4-16
Jael: "A mais abençoada das mulheres"|1102025917|cor|Juízes 4:17-22; 5:24
Gideão: ele foi corajoso e cuidadoso|1102025918|cor|Juízes 6:25-32; 7:15-22
Jefté e sua filha: um voto que exigiu grande sacrifício|1102025919|lea|Juízes 11:30-40
Sansão: corajoso mesmo quando estava fraco|1102025920|psv|Juízes 16:21-30
Samuel: a coragem de falar em nome de Jeová|1102025921|cor|1 Samuel 3:10-18`,'Livro Seja Corajoso');
mk('t','h','',`"Vão e façam discípulos"|1102009041|pre|Mateus 28:16-20
"Serão minhas testemunhas"|1102009043|pre|Atos 1:6-14
"Cheios de espírito santo"|1102009044|pre|Atos 2:1-21
"Homens comuns e sem instrução"|1102009045|cor|Atos 4:1-20
"Temos de obedecer a Deus como governante"|1102009046|obe|Atos 5:17-42
Estêvão — "cheio de favor divino e de poder"|1102009048|cor|Atos 6:8-15; 7:54-60
Filipe declara "as boas novas a respeito de Jesus"|1102009049|pre|Atos 8:26-40
A congregação "entrou num período de paz"|1102009050|per|Atos 9:1-31
"Deus não é parcial"|1102009052|res|Atos 10:24-48
"A palavra de Jeová crescia"|1102009053|ora|Atos 12:5-17, 24
"Cheios de alegria e de espírito santo"|1102009055|pre|Atos 13:44-52
"Falando corajosamente com a autoridade de Jeová"|1102009056|cor|Atos 14:1-22
"Depois de muita discórdia"|1102009069|com|Atos 15:1-12
"Decidimos, de comum acordo"|1102009057|com|Atos 15:13-31
"Fortalecendo as congregações"|1102009059|ado|Atos 15:36-41; 16:1-5
"Venha para a Macedônia"|1102009060|pre|Atos 16:6-15, 25-34
Paulo "raciocinou com eles usando as Escrituras"|1102009061|bib|Atos 17:1-12
Incentivo para 'buscar a Deus e realmente o achar'|1102009062|pre|Atos 17:16-34
"Persista em falar e não fique calado"|1102009063|psv|Atos 18:1-11
"A palavra crescia e prevalecia" apesar de oposição|1102009066|psv|Atos 19:8-20
"Estou limpo do sangue de todos os homens"|1102009067|pre|Atos 20:17-38
"Seja feita a vontade de Jeová"|1102009068|lea|Atos 21:8-14
'Ouçam minha defesa'|1102009071|cor|Atos 22:1-21
"Tenha coragem!"|1102009072|cor|Atos 23:11-24
"Apelo para César!"|1102009073|cor|Atos 25:6-12
"Nenhum de vocês morrerá"|1102009074|fe|Atos 27:18-44
'Dando testemunho cabal'|1102009075|pre|Atos 28:16-31
"Até a parte mais distante da terra"|1102009076|pre|Atos 1:8; Colossenses 1:23`,'Livro Testemunho Cabal');
mk('t','m','',`Como as Testemunhas de Jeová encaram a educação?|501400108|esc
Como as Testemunhas de Jeová são treinadas para pregar?|501400106|pre
Por que se recusam respeitosamente a participar em cerimônias nacionalistas?|501400105|mor
Como é o curso da Bíblia oferecido pelas Testemunhas de Jeová?|502012131|bib
As Testemunhas de Jeová obrigam os filhos a seguir a religião delas?|502019301|mor
Por que as Testemunhas de Jeová não comemoram certos feriados?|502019300|mor
Como as Testemunhas de Jeová encaram a ciência?|502017122|cri
Por que falam com pessoas que não mostraram interesse?|502016230|pre
O que eu tenho que fazer para me tornar Testemunha de Jeová?|502016154|bat
Quantas Testemunhas de Jeová existem em todo o mundo?|502016131|pre
A Ceia do Senhor — por que celebram de modo diferente?|502015257|jes
Quais são as crenças principais das Testemunhas de Jeová?|502015242|fe
As Testemunhas de Jeová têm regras sobre o namoro?|502015211|nam
Por que as Testemunhas de Jeová não comemoram aniversários?|502015120|mor
Por que as Testemunhas de Jeová são neutras em assuntos políticos?|502014218|mor
A Tradução do Novo Mundo é exata?|502014189|bib
As Testemunhas de Jeová usam uma Bíblia diferente?|502014131|bib
As Testemunhas de Jeová acreditam no Velho Testamento?|502013368|bib
Por que as Testemunhas de Jeová não usam a cruz na adoração?|502013309|ado
As Testemunhas de Jeová fazem serviço missionário?|502013361|pre
As Testemunhas de Jeová proíbem certos filmes, músicas ou livros?|502013282|mor
Por que não chamam seu local de reuniões de igreja?|502013283|ado
Por que as Testemunhas de Jeová não participam em guerras?|502013257|mor
As Testemunhas de Jeová prestam ajuda humanitária?|502013256|ger
Por que as Testemunhas de Jeová não comemoram a Páscoa?|502013150|mor
Por que as Testemunhas de Jeová não comemoram o Natal?|502013149|mor
As Testemunhas de Jeová pregam de casa em casa para ganhar a salvação?|502012529|pre
Como as congregações das Testemunhas de Jeová estão organizadas?|502012477|ado
Como a obra das Testemunhas de Jeová é financiada?|502012475|ger
As Testemunhas de Jeová são cristãs?|502012470|jes
As Testemunhas de Jeová acreditam em Jesus?|502012469|jes
De onde as Testemunhas de Jeová tiraram o seu nome?|502012468|deu|Isaías 43:10-12
Por que visitam pessoas que já têm uma religião?|502012465|pre
Por que as Testemunhas de Jeová pregam de casa em casa?|502012464|pre`,'Perguntas Frequentes');
mk('t','m','',`O que é o batismo?|502016177|bat
Quais são as origens do Halloween?|502013285|mor
O que a Bíblia diz sobre Daniel?|500100125|cor
Como posso tomar boas decisões?|500100119|mor
Quem foi João Batista?|500100110|pre
O que a Bíblia diz sobre amizades?|500100116|ami
O que significa a expressão "bom samaritano"?|500100122|ger|Lucas 10:29-37
O que é a Bíblia?|500100114|bib
Será que a Bíblia já falava como as pessoas iriam pensar e agir hoje?|500100118|bib|2 Timóteo 3:1-5
O que é a Regra de Ouro?|500100108|res|Mateus 7:12
Quando Deus começou a criar o Universo?|500100105|cri|Gênesis 1:1
Quem foi Maria Madalena?|500100104|jes|João 20:11-18
Qual é a aparência do Diabo?|500100103|mor
Será que Deus usou a evolução para criar os diferentes tipos de seres vivos?|502019185|cri
Quem foram os "três reis magos"? Foi Deus quem enviou a "estrela" de Belém?|502019183|jes|Mateus 2:1-12
O que podemos aprender com as mulheres mencionadas na Bíblia?|502019181|fe
Por que Jesus é chamado de Filho de Deus?|502019180|jes
Será que os animais vão para o céu?|502019179|ale
A história de Noé e do grande Dilúvio — Fato ou mito?|502019176|fe|Gênesis 7:17-24
Será que a Bíblia ensina que a Terra é plana?|502018142|cri|Isaías 40:22; Jó 26:7
O que são os Dez Mandamentos?|502018139|obe|Êxodo 20:1-17
O que quer dizer "olho por olho"?|502018137|per|Mateus 5:38, 39
Será que as profecias da Bíblia provam que Jesus era o Messias?|502018132|jes
É pecado fumar?|502018127|sau
Quem ou o que é "o Alfa e o Ômega"?|502018123|deu|Apocalipse 1:8
A Terra vai ser destruída?|502018126|ale|Eclesiastes 1:4
O que a Bíblia diz sobre os dinossauros?|502018115|cri
O que significa ser santo?|502018109|ado
O que a Bíblia diz sobre amar a si mesmo?|502018103|apa|Mateus 22:39
Quem eram os nefilins?|502017210|bib|Gênesis 6:1-4
O que é a Páscoa judaica?|502017200|bib|Êxodo 12:21-28
O que a Bíblia diz sobre usar maquiagem e joias?|502017183|apa
A Bíblia foi alterada?|502017143|bib|Isaías 40:8
Com quem Caim se casou?|502017129|bib|Gênesis 5:4
Como era a aparência de Jesus?|502017123|jes
Deus tem quantos nomes?|502017121|deu
O que é a Torá?|502016248|bib
Quem é o arcanjo Miguel?|502016229|jes
O que era a arca do pacto?|502016227|bib|Êxodo 25:10-22
Quem ou o que são os anjos?|502016247|fe
O que é profecia?|502016160|bib|2 Pedro 1:20, 21
Jogar é pecado?|502016127|din
O que é pecado?|502015233|mor
Jesus era casado? Jesus tinha irmãos?|502014285|jes
Será que alguém já viu a Deus?|502014268|deu|João 1:18
Será que a Bíblia está de acordo com a ciência?|502014236|cri
Deus existe?|502014187|fe|Hebreus 3:4
O que significa o número 666?|502014147|bib|Apocalipse 13:16-18
Existem contradições na Bíblia?|502014102|bib
O que os números significam na Bíblia?|502013367|bib
Jesus morreu numa cruz?|502013284|jes
Deus criou o Diabo?|502012506|mor
O Diabo existe?|502013255|mor
Qual é o sentido da vida?|502013275|deu|Eclesiastes 12:13
O que a Bíblia diz sobre tatuagens?|502013252|mor
O que a Bíblia diz sobre livre-arbítrio?|502013208|mor|Deuteronômio 30:19, 20
Quando Jesus nasceu?|502013124|jes|Lucas 2:8-11
O que a Bíblia diz sobre o Natal?|502013126|mor
Os eruditos acreditam que Jesus existiu?|502012491|jes
Quando foram escritos os relatos sobre Jesus?|502012493|bib
É possível saber quem realmente escreveu a Bíblia?|502012485|bib
Foi Moisés quem escreveu a Bíblia?|502012484|bib
A Bíblia é um livro do homem branco?|502012483|res
A Bíblia é produto da sabedoria humana?|502012481|bib`,'Perguntas Bíblicas Respondidas');
mk('t','m','',`Vale a pena escrever cartas|500200123|pre
Estudos bíblicos por orelhão|500200125|pre
Ela ficou impressionada com os resultados|500200124|pre
Orações feitas de uma árvore|500200122|ora
"Eu estava esperando a sua ligação"|500200119|pre
A saúde não a impede de mostrar amor por outros|500200118|ger
Eles continuaram pregando durante a pandemia|500200115|psv
Eles se Ofereceram — na Albânia e em Kosovo|500200113|bat
Eles se Ofereceram — na Bulgária|500200109|bat
Eles se Ofereceram — na Guiana|502019284|bat
Uma enchente que trouxe boas notícias|500200108|ger
As orações de uma mulher cega são respondidas|500200104|ora
Um estudo bíblico se tornou muitos|500200102|pre
Eles usavam triângulos roxos|500200101|cor
"Um pequeno gesto de honestidade"|500200100|hon
Uma viagem pelo rio Maroni|502019287|pre
Confundido com um pastor|502019286|pre
Ele aprendeu com os prisioneiros|502019283|pre
Uma reação calma diante de padres furiosos|502019282|pac
Bilhetes e um lápis embaixo da máquina de lavar|502019280|cor
Uma escolta para Joseph|502019279|cor
Eles pararam para ajudar|502019278|ger`,'Experiências de Testemunhas de Jeová');
mk('t','m','',`Moses Maphoto: Encontrei a verdadeira felicidade|501000018|deu
Katri Haarla: Eu encontrei o que estava procurando|501000012|fe
Andrey Nesmachniy: O futebol era tudo para mim|501000016|tem
Jason Worilds: Quando serve a Jeová, você sempre ganha|501000011|din
"As artes marciais eram a minha vida"|501000005|mor
"Eu tinha mais perguntas do que respostas"|502019153|bib
Agora eu vejo as pessoas com outros olhos|502018518|res
Ganhei o melhor prêmio da minha vida|502018261|tem
Eu queria um mundo sem injustiça|502018114|ale
"Eu tinha pavio curto"|502018104|pac
A verdadeira força vem de servir a Jeová|502016517|cor
Como se proteger de informações falsas|501100022|tec
Será que a verdade ainda é importante?|501100065|hon
Como a Palavra de Deus foi escrita|501100111|bib
Descoberta arqueológica indica que o rei Davi realmente existiu|502019226|bib
Será que João Batista existiu mesmo?|502019232|bib
O que eram os selos antigos?|502019230|bib
Registros antigos confirmam a localização de uma tribo de Israel|502019231|bib
Antigo relevo egípcio comprova o relato bíblico|502019227|bib
A forma como a Bíblia descreve o exílio dos judeus em Babilônia é exata?|502019229|bib
As leis de Deus sobre higiene estavam à frente do seu tempo|502019228|sau
Um manuscrito antigo e o nome de Deus|502018464|deu
Como a vida começou?|502018462|cri
Como encontrar os textos na sua Bíblia?|502018461|bib
Eles amavam a Bíblia|502017151|bib
Eles amavam a Bíblia — William Tyndale|502017150|bib
Benjamin Boothroyd: um homem simples que se tornou tradutor da Bíblia|501100115|bib
Uma tradução perdida da Bíblia é reencontrada|501100093|bib`,'Séries de artigos');

// ===== CASAIS =====
mk('c','m','',`Adoração|1102021712|ado
Alegria|1102021670|ale
Amizades|1102021614|ami
Amor|1102021672|cas
Ansiedade|1102021613|emo
Arrependimento|1102021699|per
Atitudes erradas|1102021713|mor
Autodomínio|1102021701|pac
Avós|1102021651|par
Bebidas alcoólicas|1102021637|sau
Benignidade|1102021649|ger
Bondade|1102021671|ger
Brandura|1102021679|pac
Brigas; discussões|1102021696|pac
Casamento|1102021675|cas
Ciúme; inveja|1102021667|cas
Compaixão|1102021621|ger
Conduta cristã|1102021622|mor
Confiança em Jeová|1102021624|fe
Consciência|1102021625|mor
Conselhos|1102021627|hum
Consolo|1102021620|emo
Contentamento|1102021626|din
Coração|1102021654|mor
Coragem|1102021628|cor
Crianças e jovens|1102021618|fil
Decepção; desapontamento|1102021631|emo
Decisões|1102021629|mor
Dedicação|1102021630|bat
Desânimo|1102021633|emo
Dinheiro|1102021681|din
Disciplina|1102021632|fil
Dúvidas; sentimentos negativos|1102021636|emo
Encorajamento|1102021638|com
Entretenimento; lazer|1102021698|tem
Esposas|1102021710|cas
Estudar|1102021707|bib
Família|1102021641|par
Fé|1102021640|fe
Filhos|1102021730|fil
Fruto do espírito de Deus|1102021647|pac|Gálatas 5:22, 23
Gabar-se|1102021615|hum
Ganância|1102021652|din
Generosidade|1102021648|ger
Honestidade|1102021655|hon
Hospitalidade|1102021657|ger
Humildade|1102021658|hum
Idade avançada; idosos|1102021685|par
Imparcialidade|1102021663|res
Integridade|1102021665|lea
Jeová|1102021668|deu
Jesus Cristo|1102021669|jes
Justiça|1102021700|mor
Lealdade|1102021673|lea
Liberdade|1102021645|mor
Madureza espiritual|1102021677|bat
Mães|1102021682|fil
Maridos|1102021659|cas
Materialismo|1102021676|din
Medo|1102021643|cor
Mentir|1102021674|hon
Misericórdia|1102021678|per
Obediência|1102021684|obe
Obras de caridade|1102021617|ger
Oração|1102021692|ora
Orgulho|1102021695|hum
Paciência|1102021688|pac
Pais (homens)|1102021642|fil
Pais (pai e mãe)|1102021687|fil
Paz|1102021689|pac
Perdão|1102021644|per
Perseverança|1102021639|psv
Preconceito; posição social|1102021705|res
Pregar as boas novas|1102021693|pre
Presunção|1102021694|hum
Razoabilidade|1102021697|com
Resolver problemas com outros|1102021702|com
Sabedoria|1102021709|bib
Sogros|1102021664|par
Trabalho|1102021711|tem`.split('\n').map(l=>'Textos sobre: '+l.replace(/^[^|]+/,t=>t.toLowerCase().replace(/deus|jeová|jesus cristo/g,x=>x.replace(/(^|\s)\S/g,c=>c.toUpperCase())))).join('\n'),'Textos Bíblicos para a Vida Cristã');
mk('c','m','',`Deus pode nos amar para sempre|1102017560|deu
Como ter uma consciência limpa?|1102017561|mor
Seus amigos são amigos de Deus?|1102017562|ami
Por que respeitar pessoas que têm autoridade?|1102017563|res
Não faça parte do mundo|1102017564|mor
Como escolher bem nossa diversão?|1102017565|tem
Você dá valor à vida?|1102017566|sau
Jeová quer um povo limpo|1102017567|sau
O casamento é um presente de Deus|1102017569|cas
Depois do dia do casamento|1102017570|cas
Use as palavras para o bem|1102017571|com
Todas as comemorações agradam a Deus?|1102017572|mor
Seja honesto em todas as coisas|1102017573|hon
Você pode gostar do seu trabalho|1102017574|tem
Você pode vencer o Diabo|1102017575|cor
Continue a amar a Deus|1102017576|deu`,'Livro Continue a Amar a Deus');
mk('c','m','',`Como a Bíblia pode ajudar você?|1102021201|bib
A Bíblia nos dá esperança|1102021202|ale
Será que você pode acreditar na Bíblia?|1102021203|bib
Quem é Deus?|1102021204|deu
A Bíblia é a mensagem de Deus para nós|1102021205|bib
Como a vida começou?|1102021206|cri
Conheça mais a Jeová|1102021207|deu
Você pode ser amigo de Jeová|1102021208|ami
A oração fortalece sua amizade com Deus|1102021209|ora
Como as reuniões das Testemunhas de Jeová podem ajudar você?|1102021210|ado
Como você pode aproveitar ao máximo a leitura da Bíblia?|1102021211|bib
O que vai ajudar você a continuar estudando a Bíblia?|1102021212|psv`,'Livro Seja Feliz para Sempre!');
mk('c','m','',`Como ser feliz no casamento? — Leia a Palavra de Deus|500300132|cas
Como ser feliz no casamento? — Trabalhe em equipe|500300130|cas
Como ser feliz no casamento? — Peça desculpas|500300131|per
Como ser feliz no casamento? — Mostre respeito|500300128|res
O álcool é um problema no seu casamento?|500300127|sau
Ensine seu filho a não desistir|500300126|fil`,'Ajuda para a Família');
mk('c','m','',`Günter Reschke: Jeová me deu coragem!|502400129|cor
Thomas Lougheed: Jeová sempre me ajudou na hora certa|502400128|fe
Josette Garcia: Pregando por quase 50 anos em um dos países mais quentes do mundo|502400127|pre
Oscar Cisano: Eu tenho 'contemplado a bondade de Jeová'|502400126|deu
Karl Rietz: Eu percebi que a mão de Jeová nunca é curta|502400125|fe
Peter Hamadej: Jeová nos ajudou a tomar boas decisões|502400124|mor
Carol Appleby: Jeová me ajudou a criar meus cinco filhos|502400123|fil
Virgilijus Pudžiuvys: Jeová sempre nos dá a saída|502400122|fe
Oleh Radzyminskyi: A prisão não me separou de Jeová|502400121|lea
Warren Reynolds: Feliz por ter escolhido a carreira certa|502400120|mor
Kamal Virdee: "Eu sempre tive um forte senso de justiça"|502400119|ale
Ibolya Bartha: Eu ganhei meu marido "sem palavras"|502400118|cas|1 Pedro 3:1, 2
Håkan Davidsson: Ajudando as boas novas a ficar disponíveis em vários idiomas|502400117|pre
Miles Northover: Jeová abençoou o trabalho das minhas mãos|502400116|ger
Irma Bentivogli: Servindo o Dador de "toda boa dádiva"|502400115|ger|Tiago 1:17
Terry Reynolds: Jeová me ajudou a dar o meu melhor|502400114|psv
Aster Parker: Eu queria uma vida totalmente dedicada a Jeová|502400113|bat
Jay Campbell: Do chão para os braços de Jeová|502400112|deu
Tapani Viitala: Eu realizei o meu desejo de ajudar os surdos|502400111|ger
Phyllis Liang: Jeová abençoou minha atitude disposta|502400110|psv
Elfriede Urban: Uma vida cheia de alegrias no serviço missionário|502400109|pre
Camilla Rosam: Obedecer a Jeová sempre foi minha prioridade|502400108|obe
David Maza: Abalados por uma tragédia, mas recuperamos nossa alegria|502400107|emo
Jesús Martín: "Jeová me salvou no momento mais difícil da minha vida"|502400106|psv
Dorina Caparelli: Apesar da minha timidez, eu faria tudo de novo!|502400105|cor
Miltiadis Stavrou: "Nós vimos o cuidado e a orientação de Jeová em nossa vida"|502400104|deu
Dayrell Sharp: Com a força de Deus, não retrocedemos|502400103|psv
Georgiy Porchulyan: "Meu amor por Jeová me sustentou"|502400100|lea
Arthur e Zanna Capers: Jeová nos ajudou a salvar nosso casamento|501000010|cas
Finalmente fiz as pazes com meu pai|502018260|per
Agora eu sei o que é ser rico de verdade|501000003|din
"Parecia que minha vida era perfeita"|502018116|din
Eles encontraram a "pérola de grande valor"|501000009|din|Mateus 13:45, 46
Nós decidimos simplificar a vida|500200103|din
Ela consolou outros apesar dos problemas de saúde|500200116|emo
Ela continua positiva apesar de uma tragédia pessoal|500200110|psv
Diga que você os ama|502019276|com
"Faço o que posso"|502019275|psv`,'Histórias de vida');
mk('c','m','',`O que significa "amar os seus inimigos"?|500100127|per|Mateus 5:43-48
Como orar — O Pai-Nosso é a única oração que Deus aceita?|500100123|ora
Posso encontrar palavras de consolo na Bíblia?|500100121|emo
O que é o sinal dos "últimos dias"?|502016185|ale|Mateus 24:3-14
Quem eram o rico e Lázaro?|500100120|bib|Lucas 16:19-31
O que é espiritualidade?|500100115|deu
Onde podemos encontrar esperança?|500100112|ale
O que a Bíblia diz sobre vingança?|500100111|per|Romanos 12:17-21
Eu me sinto culpado — Será que a Bíblia pode me ajudar?|500100107|emo
O que a Bíblia diz sobre o dízimo?|500100102|ger|2 Coríntios 9:7
Será que o dinheiro é a raiz de todo o mal?|502019187|din|1 Timóteo 6:9, 10
O que a Bíblia diz sobre ser generoso?|502019175|ger
O que a Bíblia diz sobre a raiva?|502018140|pac
O que você precisa fazer para viver para sempre?|502018133|ale
O que quer dizer "Jesus salva"?|502018118|jes
O que a Bíblia diz sobre jejuar?|502018122|ado
Por que Jesus morreu?|502017152|jes
Será que Deus vai me perdoar?|502015256|per
O que significa perdoar?|502015232|per
É pecado tomar bebidas alcoólicas?|502015240|sau
O que é a salvação?|502016130|jes
Quem é Jeová e por que seu nome é importante?|502016128|deu
Como o sacrifício de Jesus serve como "resgate por muitos"?|502016129|jes
Como posso encontrar a religião verdadeira?|502015177|ado
Deus muda de ideia?|502014343|deu
O que é o espírito santo?|502014219|deu
O que é a ressurreição?|502014163|ale|João 5:28, 29
O que é a alma?|502014103|ale
Qual é o significado do livro de Apocalipse?|502014129|bib
Devemos adorar imagens?|502013270|ado
O que acontece quando morremos?|502013274|ale|Eclesiastes 9:5
A Bíblia pode me ajudar a ter uma família feliz?|502013273|cas
Qual é a vontade de Deus para a minha vida?|502013145|deu
A Bíblia pode ajudar você a conviver com uma doença crônica?|502013105|emo
Não estou satisfeito com minha vida — a Bíblia pode ajudar?|502013206|emo
Por que orar? Será que Deus vai me responder?|502013103|ora
Por que Deus não responde a algumas orações?|502012528|ora
Será que Deus vai me ajudar se eu orar?|502012524|ora
Como haverá paz na Terra?|502012123|ale
O que o Reino de Deus realizará?|502012121|ale
O que é o Reino de Deus?|502012120|ale|Daniel 2:44
Deus é o culpado pelo nosso sofrimento?|502012504|deu|Tiago 1:13
Deus tem um nome?|502012489|deu
A Bíblia é um registro dos pensamentos de Deus?|502012482|bib`,'Perguntas Bíblicas Respondidas');
mk('c','m','',`Por que ser bondoso? O que a Bíblia diz sobre o valor da bondade?|501100132|ger
Crimes cibernéticos — Qual é a solução?|501100133|tec
Aprenda com Jesus: Tire tempo para Deus|501100130|tem
Aprenda com Jesus: O mundo inteiro vai ter paz|501100129|ale
Aprenda com Jesus: Violência não é a resposta|501100128|pac
Como ser feliz em um mundo imprevisível|501100121|ale
Em quem você pode confiar?|501100114|fe
O que aconteceu com a decência?|501100106|mor
Vença a solidão ajudando outros|501100103|ger
Supere a solidão com amizades|501100098|ami
Solidão: um problema cada vez maior|501100095|ami
Jesus vai acabar com o crime|501100102|ale
Jesus vai acabar com a pobreza|501100101|ale
Jesus vai acabar com as guerras|501100100|ale
Problemas econômicos — O que o Reino de Deus vai fazer|501100086|ale
Problemas ambientais — O que o Reino de Deus vai fazer|501100084|ale
Saúde — O que o Reino de Deus vai fazer|501100083|ale
Guerras — O que o Reino de Deus vai fazer|501100081|ale
Tolerância — O que a Bíblia diz?|501100056|res
Inteligência artificial: solução ou ameaça?|501100073|tec
Você vai se beneficiar do sacrifício de Jesus?|501100050|jes
Consolo para quem perdeu alguém na morte|501100047|emo
Aumento dos preços — O que a Bíblia diz?|501100046|din
Você perdeu o emprego? — Princípios da Bíblia que podem ajudar|501100039|din
O que a Bíblia diz sobre o que é certo e errado ainda vale?|501100021|mor
Como controlar as preocupações|501100018|emo
Você pode acreditar num futuro melhor|501100017|ale
Sete dicas para uma alimentação segura e saudável|501100003|sau
Quem vai salvar a Terra?|501100014|cri
Homens com ansiedade — Será que a Bíblia pode ajudar?|501100012|emo
Será que um dia teremos justiça no mundo?|501100010|ale
O que fazer se você descobriu que está com um problema de saúde?|501100009|emo
Como lidar com o isolamento social|501100004|emo
Projeto de leitura da Bíblia|502018463|bib`,'Séries de artigos');

// intercala os públicos para a lista geral ficar variada
const g=['Crianças','Casais','Adolescentes','Todos'].map(f=>MAIS.filter(p=>p.faixa===f)), mx=Math.max(...g.map(x=>x.length));
for(let i=0;i<mx;i++)for(const x of g)if(x[i])PRONTAS.push(x[i]);
}
