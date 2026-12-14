/* ==========================================================================
   Teoria da História II — Marx e a história
   script.js (arquivo único; montado a partir dos blocos 1 a 5)
   BLOCO 1 — Utilitários, armazenamento e conceitos
   ========================================================================== */
(function () {
'use strict';

/* ---------- utilitários ---------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nn = n => String(n).padStart(2, '0');
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const sample = (a, n) => shuffle(a).slice(0, n);
const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* armazenamento indisponível */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignora */ } }
};
const KEYS = { theme: 'th2_theme', font: 'th2_font', done: 'th2_games_completed', points: 'th2_points', streak: 'th2_streak', best: 'th2_best_streak' };

/* ---------- estado persistido ---------- */
const state = {
  points: parseInt(LS.get(KEYS.points, '0'), 10) || 0,
  streak: parseInt(LS.get(KEYS.streak, '0'), 10) || 0,
  best: parseInt(LS.get(KEYS.best, '0'), 10) || 0,
  done: (() => { try { const o = JSON.parse(LS.get(KEYS.done, '{}')); return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {}; } catch (e) { return {}; } })()
};
function saveState() {
  LS.set(KEYS.points, String(state.points));
  LS.set(KEYS.streak, String(state.streak));
  LS.set(KEYS.best, String(state.best));
  LS.set(KEYS.done, JSON.stringify(state.done));
}

/* ---------- CONCEITOS (16 fichas) ----------
   Cada ficha: argumento no texto, exemplo, erro comum, questão de pesquisa,
   vizinhos, fontes, leituras e jogos. Citações literais só onde o texto da
   disciplina as traz; o restante é explicação didática. */
function K(id, filter, tag, title, mem, short, def, arg, ex, err, q, nb, src, rd, gm) {
  return { id, filter, tag, title, mem, short, def, arg, ex, err, q, nb, src, rd, gm };
}
const CONCEPTS = [
  K('materialismo', 'metodo', 'MÉTODO · FUNDAMENTO', 'Materialismo histórico', 'Explica a história pela produção da vida',
    'Explicar a história a partir de como as pessoas produzem a vida, e não de um espírito ou de ideias autônomas.',
    'Perspectiva que procura compreender processos históricos a partir das condições materiais de vida — trabalho, meios de subsistência, propriedade, cooperação e conflito —, entendendo que as formas de pensar e de organizar a política se ligam a essas condições sem serem seu simples reflexo.',
    'No texto da disciplina, Marx e Engels afirmam que as premissas de sua concepção “não são arbitrárias nem dogmas; são premissas reais”: indivíduos vivos, sua atuação e as condições materiais que encontram ao nascer e que produzem com a própria atividade. A primeira premissa de toda a história é a existência desses indivíduos, e eles começam a se distinguir dos outros animais quando produzem seus meios de subsistência. Parte-se daí, e não de uma essência humana abstrata.',
    'Ao estudar a industrialização inglesa, não basta listar invenções. O historiador pergunta quem era proprietário das máquinas, quem vendia sua capacidade de trabalho, como o mercado se organizava, de onde vinham os trabalhadores e que leis regulavam a jornada. A máquina a vapor só explica algo quando situada nessas relações.',
    'Reduzir o materialismo a “tudo é economia” ou à negação das ideias. Hobsbawm trata essa leitura simplificada como traço do marxismo vulgar.',
    'Que condições de produção e de vida tornam inteligível o fenômeno que estudo, e por quais mediações elas o alcançam?',
    ['historicidade', 'trabalho', 'basesuper'], ['ideologia', 'prefacio'], ['ideologia', 'hobsbawm'], ['lab', 'erros']),

  K('historicidade', 'metodo', 'MÉTODO · TEMPO', 'Historicidade', 'Relações sociais nascem e mudam no tempo',
    'Tratar relações e categorias sociais como produzidas no tempo, e não como naturais ou eternas.',
    'Princípio segundo o qual as formas de organização social, as instituições e as próprias categorias de análise têm origem, desenvolvimento e transformação em contextos determinados.',
    'Hobsbawm afirma que a imensa força de Marx sempre residiu na insistência simultânea na existência da estrutura social e em sua historicidade, isto é, em sua dinâmica interna de mudança. É isso que distingue o marxismo de modelos estruturais que explicam como uma sociedade se mantém, mas não por que ela se transforma. Marx herda de Hegel a ideia de história como movimento, mas recusa o espírito abstrato como motor.',
    'O trabalho assalariado não existiu sempre nem da mesma forma. Estudar a fábrica do século XIX exige perguntar como camponeses e artesãos foram levados ao assalariamento e que normas passaram a regular o tempo de trabalho — em vez de supor que “empregado e patrão” sejam figuras de qualquer época.',
    'Anacronismo: chamar de “proletários” os camponeses medievais, ou supor que uma relação atual seja natural e universal.',
    'Quando e por quais processos essa relação surgiu, e o que mudou nela ao longo do período que estudo?',
    ['materialismo', 'dialetica', 'modo'], ['ideologia', 'prefacio'], ['hobsbawm', 'capital'], ['erros', 'processo']),

  K('dialetica', 'metodo', 'MÉTODO · MOVIMENTO', 'Dialética', 'Relações em movimento, com tensões internas',
    'Observar relações em movimento, com tensões internas e possibilidades de transformação.',
    'Modo de analisar processos como relações em movimento, atravessadas por tensões que não se resolvem por simples soma de fatores, mas por transformações que alteram os próprios termos da relação.',
    'De Hegel, Marx retém a noção de história como movimento dinâmico, com “leis” dialéticas e o aparecimento “necessário” de diferentes estádios. Rompe, porém, com o espírito abstrato: o movimento é o das relações reais entre as pessoas. Na leitura de Hobsbawm, a dialética aparece no modo como o marxismo insiste nas tensões internas de toda sociedade, que contrabalançam a tendência do sistema a se manter.',
    'A produção industrial pode crescer enquanto as condições de vida e de trabalho de parte da população pioram. A dialética pede que não se trate isso como contradição de enunciados, mas como relação a ser investigada: quem se apropria do crescimento, quem arca com seus custos e como isso gera conflito.',
    'Usar “dialética” como palavra de efeito para qualquer oposição, sem identificar a relação concreta que se move.',
    'Quais tensões internas da relação que estudo a fazem mudar, e que forças a mantêm?',
    ['contradicao', 'totalidade', 'historicidade'], ['ideologia'], ['hobsbawm', 'ideologia'], ['processo', 'quiz']),

  K('totalidade', 'metodo', 'MÉTODO · CONEXÕES', 'Totalidade', 'Objeto explicado por suas conexões necessárias',
    'Relacionar o objeto às conexões sociais necessárias para explicá-lo, sem pretender estudar tudo.',
    'Exigência de situar o objeto de estudo no conjunto de relações que o tornam inteligível, selecionando as conexões pertinentes ao problema.',
    'Ao exigir que os eventos sejam compreendidos em função do processo em que se inserem, a herança hegeliana de Marx afasta a história feita de fatos soltos. Hobsbawm, por sua vez, critica a história acadêmica oitocentista por tratar como “história no singular” a esfera político-militar e deixar os demais temas em “histórias” separadas por adjetivos.',
    'Uma greve têxtil pode envolver salário, jornada, sindicato, legislação, política local e condições de moradia. Totalidade não é listar tudo: é identificar quais dessas conexões são necessárias para explicar por que a greve ocorreu daquela forma.',
    'Confundir totalidade com enciclopedismo (“é preciso estudar tudo”) ou com síntese forçada que apaga as diferenças.',
    'Quais relações são indispensáveis para explicar este objeto — e quais apenas o cercam?',
    ['mediacao', 'dialetica', 'materialismo'], ['prefacio'], ['hobsbawm', 'capital'], ['lab', 'processo']),

  K('mediacao', 'metodo', 'MÉTODO · CAMINHOS', 'Mediação', 'Caminhos concretos entre o geral e o particular',
    'Reconstruir os caminhos concretos que ligam um processo amplo a uma situação particular.',
    'Categoria que impede a passagem direta de uma causa geral a um efeito particular: entre ambos existem instituições, grupos, práticas, tradições e conflitos que precisam ser reconstruídos.',
    'O alerta de Hobsbawm contra o marxismo vulgar — que lê base e superestrutura como dominância simples — é, em essência, um alerta contra a ausência de mediações. A relação entre níveis da sociedade é de interação, e o modo dessa interação é questão de pesquisa, não de dedução.',
    'Em O 18 de Brumário, a relação entre a situação material dos camponeses parcelários e seu apoio a Luís Bonaparte não é direta: passa por condições de isolamento, pela memória da tradição napoleônica e pela busca de quem os represente politicamente. Essas ligações são as mediações.',
    'Ausência de mediação: afirmar que “a crise explica” um voto, uma lei ou um movimento sem mostrar como a crise chegou até ali.',
    'Que instituições, grupos e tradições fazem a ponte entre o processo amplo e este caso?',
    ['totalidade', 'basesuper', 'ideologia'], ['brumario'], ['brumario', 'hobsbawm'], ['processo', 'erros']),

  K('praxis', 'metodo', 'MÉTODO · AÇÃO', 'Práxis', 'Reflexão crítica e ação transformadora',
    'Entender a relação entre reflexão crítica e ação humana capaz de transformar condições sociais.',
    'Unidade entre conhecimento e atividade prática: as pessoas conhecem o mundo agindo sobre ele e o transformam agindo com base no que conhecem.',
    'A moral que Marx retira do conceito de história não é, como em Hegel, a de aceitar o que necessariamente é, mas a de aceitar o que necessariamente será — e, sobretudo, a de agir sobre o processo. A história não é espetáculo a contemplar: os seres humanos a fazem em condições que encontram.',
    'Quando trabalhadores investigam suas condições, organizam reivindicações e agem coletivamente, conhecimento e ação se realimentam. Marx chegou a redigir, em 1880, um questionário de inquérito operário, indício dessa ligação entre pesquisa social e intervenção.',
    'Entender práxis como “prática sem teoria” ou como militância que dispensa pesquisa.',
    'Como o conhecimento produzido por esses agentes alterou suas ações — e como a ação alterou o que sabiam?',
    ['trabalho', 'luta', 'ideologia'], ['ideologia'], ['ideologia', 'gramsci'], ['quiz', 'flash']),

  K('ideologia', 'politica', 'POLÍTICA E IDEOLOGIA', 'Ideologia', 'Ideias produzidas em condições sociais',
    'Formas de consciência produzidas em condições sociais determinadas, que precisam ser situadas.',
    'Conjunto de representações, ideias e sistemas de pensamento cuja produção e circulação se ligam a condições sociais e a interesses que é preciso reconstruir.',
    'Para Marx e Engels, a produção das ideias está, a princípio, ligada à atividade e ao intercâmbio materiais dos homens. Moral, religião e metafísica perdem a independência aparente: não têm história nem evolução próprias além das que os homens lhes imprimem ao desenvolver sua produção material. Daí a fórmula do texto: a vida determina a consciência, e não o inverso. De Feuerbach vem a tese de que muitas ideologias se explicam pelas condições materiais em que os homens vivem.',
    'A ideia de que o contrato de trabalho é um acordo entre partes livres e iguais tem origem e função social específicas: o historiador pergunta em que condições ela se tornou plausível e que relações ela torna menos visíveis, sem supor que quem a defendia mentisse.',
    'Tratar ideologia como mentira deliberada, ou concluir que ideias não importam. Situá-las não é descartá-las.',
    'Que condições sociais tornam essa ideia pensável e persuasiva para esses grupos, e a quem ela serve?',
    ['basesuper', 'mediacao', 'estado'], ['ideologia'], ['ideologia', 'gramsci'], ['erros', 'leitura']),

  K('relacoes', 'producao', 'PRODUÇÃO E CLASSES', 'Relações sociais de produção', 'Vínculos entre pessoas na produção',
    'Os vínculos entre as pessoas na produção: propriedade, controle do trabalho e apropriação do que se produz.',
    'Conjunto de relações em que as pessoas entram para produzir: quem possui os meios de produção, quem trabalha, sob que regras, e quem se apropria do resultado.',
    'Ao produzirem seus meios de subsistência, os homens produzem indiretamente sua vida material, e a forma como o fazem depende do que já encontram. Aquilo que os indivíduos são coincide com sua produção — com o que produzem e com a maneira como produzem. A forma da produção é, assim, uma forma de atividade social, não mera técnica.',
    'O camponês dependente diante do senhor, o artesão diante do mestre da corporação e o assalariado diante do dono da fábrica produzem em relações distintas, mesmo que usem ferramentas parecidas. A comparação mostra que a técnica sozinha não define o tipo de sociedade.',
    'Confundir relações de produção com relações pessoais ou com “o clima do ambiente de trabalho”.',
    'Quem controla o processo de trabalho e quem se apropria do que é produzido, neste caso?',
    ['forcas', 'modo', 'classe'], ['ideologia', 'prefacio'], ['capital', 'situacao'], ['lab', 'flash']),

  K('forcas', 'producao', 'PRODUÇÃO E CLASSES', 'Forças produtivas', 'Meios, técnicas e organização do trabalho',
    'Instrumentos, técnicas, conhecimentos, organização do trabalho e os próprios trabalhadores.',
    'Conjunto dos meios com que uma sociedade produz: ferramentas, máquinas, saberes, formas de cooperação e a capacidade de trabalho das pessoas.',
    'A chave da evolução histórica, no texto de apresentação de Marx, está na maneira como os homens produzem e usam instrumentos para criar seus meios de subsistência. Mas as forças produtivas não atuam sozinhas: só ganham significado histórico em determinadas relações sociais.',
    'A mecanização têxtil ampliou a capacidade de produzir tecidos. Se esse ganho resultou em fábricas com jornadas longas ou em outra organização do trabalho depende de propriedade, concorrência, legislação e resistência dos trabalhadores.',
    'Determinismo tecnológico: supor que a técnica por si só determina a forma da sociedade.',
    'Que recursos técnicos e de organização estavam disponíveis, e em que relações sociais foram usados?',
    ['relacoes', 'modo', 'trabalho'], ['prefacio'], ['prefacio', 'capital'], ['erros', 'memoria']),

  K('modo', 'producao', 'PRODUÇÃO E CLASSES', 'Modo de produção', 'Forças produtivas + relações de produção',
    'A combinação historicamente específica de forças produtivas e relações sociais de produção.',
    'Categoria que designa a articulação, em dado período, entre os meios de produzir e as relações sociais em que se produz, com suas formas características de organização do trabalho e de apropriação do excedente.',
    'O Prefácio de 1859 é a passagem em que Marx sintetiza sua concepção e enumera épocas de organização econômica. Hobsbawm observa, contudo, que o modelo específico de desenvolvimento histórico de Marx continuou controvertido, inclusive entre marxistas, e que é correto submetê-lo aos critérios usuais de verificação histórica.',
    'Comparar uma sociedade escravista, uma economia senhorial e uma economia de fábrica mostra diferenças na forma de organizar o trabalho e de se apropriar do resultado — o que a categoria permite descrever sem supor uma sequência obrigatória entre elas.',
    'Usar o conceito como molde de etapas a que toda sociedade deveria se ajustar, o que Hobsbawm associa ao esquematismo do marxismo vulgar.',
    'Esta sociedade combina forças produtivas e relações de produção de que modo, e o que isso explica?',
    ['forcas', 'relacoes', 'historicidade'], ['prefacio'], ['prefacio', 'capital'], ['quiz', 'memoria']),

  K('classe', 'producao', 'PRODUÇÃO E CLASSES', 'Classe social', 'Posição nas relações de produção',
    'Grupo social definido por sua posição nas relações de produção, constituído e transformado historicamente.',
    'Categoria que agrupa pessoas segundo seu lugar na organização social da produção: relação com os meios de produção, com o trabalho alheio e com a apropriação do excedente.',
    'Para Saint-Simon, retido por Marx, as relações econômicas e os conflitos de classe importam como determinantes de mudança histórica. Hobsbawm adverte que o “interesse de classe” foi muitas vezes tratado de modo esquemático por historiadores que não liam muito além da primeira página do Manifesto.',
    'Operários têxteis e industriais ocupam posições distintas na produção; já os camponeses parcelários de O 18 de Brumário vivem em situação semelhante mas dispersa, o que dificulta sua organização como grupo político. A classe, nesse caso, precisa ser analisada, não pressuposta.',
    'Reduzir classe a faixa de renda ou a rótulo fixo, aplicando-o sem examinar como o grupo se formou.',
    'Que posição esse grupo ocupa na produção, e como ela aparece (ou não) em sua ação coletiva?',
    ['luta', 'relacoes', 'estado'], ['brumario', 'ideologia'], ['thompson', 'brumario'], ['processo', 'erros']),

  K('luta', 'producao', 'PRODUÇÃO E CLASSES', 'Luta de classes', 'Conflito social historicamente situado',
    'Conflito entre grupos sociais por posições, recursos e poder, que varia conforme o contexto histórico.',
    'Forma de investigar como interesses sociais divergentes, ligados às posições na produção, se expressam em disputas concretas e podem alterar a ordem social.',
    'Hobsbawm lista, entre os elementos do marxismo vulgar, a redução do interesse e da luta de classes a poucas fórmulas retiradas da primeira página do Manifesto. O que propõe é tratar o conflito como questão a investigar em cada conjuntura: quem se opõe, em torno de quê, com quais aliados e por quais mediações.',
    'Movimentos por redução da jornada mostram como trabalhadores organizados pressionaram legislação e patrões. Mas a luta não se resume ao confronto de dois blocos: em O 18 de Brumário, frações da burguesia, camponeses e outros grupos se movem de formas distintas.',
    'Entender toda a história como choque simples de dois blocos homogêneos, ou procurar luta de classes em qualquer conflito, sem examiná-lo.',
    'Que grupos efetivamente se confrontam neste caso, e como cada um se constitui e se alia?',
    ['classe', 'contradicao', 'estado'], ['brumario', 'ideologia'], ['brumario', 'thompson'], ['processo', 'lab']),

  K('estado', 'politica', 'POLÍTICA E IDEOLOGIA', 'Estado e política', 'Instituições ligadas a interesses sociais',
    'Instituições políticas analisadas em relação aos interesses sociais e às formas de organização da produção.',
    'Conjunto de instituições e práticas políticas que organizam o poder numa sociedade e que o materialismo histórico analisa em ligação com conflitos e interesses sociais, sem deduzi-las diretamente da economia.',
    'De Saint-Simon, Marx retém a atenção às relações econômicas e aos conflitos de classe; mas Hobsbawm insiste que a relação entre os níveis sociais não é dominância simples. O Estado, portanto, não se explica por um único interesse, mas pela interação entre instituições, grupos e tradições em cada conjuntura.',
    'Leis fabris que regulamentam a jornada resultam de pressões de trabalhadores, de parte do empresariado, de debates parlamentares e de reformadores. Ler essas leis como simples ato dos patrões ou como puro humanitarismo apaga os conflitos que as produziram.',
    'Economicismo: supor que cada decisão política é reflexo direto e imediato de um interesse econômico.',
    'Que interesses, conflitos e tradições conformaram a decisão política que estudo?',
    ['classe', 'ideologia', 'mediacao'], ['brumario'], ['brumario', 'gramsci'], ['processo', 'erros']),

  K('basesuper', 'politica', 'POLÍTICA E IDEOLOGIA', 'Base e superestrutura', 'Níveis da sociedade em interação',
    'Modelo de uma sociedade composta de níveis em interação, e não de dominância simples de um sobre outro.',
    'Modelo que distingue níveis ou esferas da vida social — organização da produção, instituições, formas de consciência — e pede que se investigue como interagem.',
    'Hobsbawm afirma que o grande impacto das ideias específicas de Marx foi o do modelo “base e superestrutura”, e que ele foi bem recebido até por não marxistas. Observa também que a hierarquia dos níveis e o modo de sua interação em Marx não precisam ser aceitos para que o modelo geral seja válido, e que a leitura como dominância e dependência simples é marca do marxismo vulgar, apesar das advertências de Marx e Engels.',
    'Ao estudar uma religião popular, o historiador materialista não a trata como espelho da economia. Pergunta como as condições de vida dos fiéis, as instituições religiosas e o poder político interagiram para dar a essa religião sua forma.',
    'Ler o modelo como relação de causa e efeito mecânica entre “economia” e “cultura”.',
    'Como as esferas que identifiquei interagem neste caso, e qual delas pesa mais em cada momento?',
    ['materialismo', 'ideologia', 'mediacao'], ['prefacio'], ['hobsbawm', 'prefacio'], ['quiz', 'erros']),

  K('contradicao', 'metodo', 'MÉTODO · TENSÃO', 'Contradição', 'Tensões internas que contrabalançam a estabilidade',
    'Tensões internas a toda sociedade que contrabalançam a tendência do sistema a se manter.',
    'Relação de tensão interna a uma estrutura social, que impede sua reprodução simples e abre possibilidade de mudança.',
    'Segundo Hobsbawm, o marxismo difere de outras teorias estruturais-funcionalistas por insistir em dois pontos: a hierarquia dos fenômenos sociais e a existência, no interior de toda sociedade, de tensões internas que contrabalançam a tendência do sistema a se manter. Essas peculiaridades permitem explicar por que e como as sociedades mudam.',
    'Uma economia que produz mais bens sem melhorar, no mesmo ritmo, a vida de quem os produz gera tensões que alimentam conflitos. A contradição é ponto de partida para investigar essas tensões, e não resposta pronta.',
    'Chamar de contradição qualquer diferença ou desacordo, sem demonstrar a tensão interna da relação.',
    'Que tensão interna a essa relação a impede de simplesmente se repetir?',
    ['dialetica', 'luta', 'historicidade'], ['prefacio'], ['hobsbawm'], ['quiz', 'processo']),

  K('trabalho', 'producao', 'PRODUÇÃO E CLASSES', 'Trabalho e produção da vida', 'Produção dos meios de subsistência',
    'A atividade pela qual as pessoas produzem seus meios de vida e, com isso, a própria vida social.',
    'Atividade humana de produção dos meios de subsistência, que não é só reprodução física, mas modo determinado de exprimir a vida e de se relacionar.',
    'No texto da disciplina, os homens podem ser distinguidos dos outros animais pela consciência, pela religião ou pelo que se queira; mas começam propriamente a se distinguir deles quando passam a produzir seus meios de subsistência. Essa produção não é só reprodução física: é certa forma de atividade, certo modo de vida.',
    'Analisar uma oficina artesanal e uma fábrica pela ótica do trabalho exige observar ritmo, divisão de tarefas, quem decide o que se produz, como se aprende o ofício e como se vive fora do trabalho.',
    'Tratar “trabalho” apenas como esforço individual ou como sinônimo de emprego.',
    'Como esse grupo organizava a produção de seus meios de vida e o que essa organização significava em sua vida?',
    ['materialismo', 'relacoes', 'forcas'], ['ideologia'], ['ideologia', 'capital'], ['flash', 'memoria'])
];
const CONCEPT_BY_ID = Object.fromEntries(CONCEPTS.map(c => [c.id, c]));

/* ==========================================================================
   BLOCO 2 — Fontes, leituras, linha do tempo e autores
   ========================================================================== */
const WIKI = f => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f).replace(/%2F/g, '/') + '?width=640';

/* ---------- FONTES (6) ----------
   Citações literais apenas quando presentes no texto da disciplina.
   Nas demais, "parafrase" traz resumo didático, sinalizado como tal. */
const SOURCES = [
  {
    id: 'ideologia', short: 'A ideologia alemã', year: '1845–46',
    title: 'A ideologia alemã', meta: ['MARX E ENGELS', 'ESCRITA EM 1845–46', 'TEXTO TEÓRICO E POLÊMICO'],
    context: 'Escrita por Marx e Engels no período em que ambos colaboravam, depois do encontro de 1844. Faz parte do conjunto de obras que, no texto de apresentação, aparecem como exposições de aspectos da concepção materialista da história. O texto polemiza com a filosofia alemã pós-hegeliana, que explicava a história por ideias e consciência.',
    quote: { text: 'Não é a consciência que determina a vida, mas a vida que determina a consciência.', ref: 'MARX E ENGELS, A ideologia alemã. Trecho reproduzido no texto da disciplina; conferir tradução e página na edição adotada.' },
    quote2: { text: 'Podemos distinguir os homens dos outros animais pela consciência, pela religião, ou pelo que quisermos. A verdade é que eles começam propriamente a distinguir-se dos outros animais logo que começam a produzir os seus meios de subsistência.', ref: 'Idem. Trecho reproduzido no texto da disciplina.' },
    parafrase: '',
    image: { src: 'https://boitempoeditorial.fbitsstatic.net/img/p/a-ideologia-alema-152406/338057-1.jpg?h=420&v=202605121247&w=290', fallbacks: ['https://martinsfontespaulista.vteximg.com.br/arquivos/ids/1291475-800-800/112203_ampliada.jpg?v=637355728592430000'], alt: 'Capa da edição brasileira de A ideologia alemã, publicada pela Boitempo', label: 'Capa de A ideologia alemã, edição Boitempo', caption: 'Capa da edição brasileira de A ideologia alemã (Boitempo).', credit: 'Imagem da página oficial da editora Boitempo.' },
    layers: {
      texto: ['Quais são as “premissas reais” de que o texto parte?', 'Que diferença o texto estabelece entre os humanos e os outros animais?', 'Como a relação entre vida e consciência é formulada?'],
      contexto: 'Polêmica com o idealismo alemão; colaboração de Marx e Engels; ruptura com a explicação da história pelo espírito.',
      problema: ['O texto nega a importância das ideias ou as situa socialmente?', 'Que cuidados exige a leitura da fórmula “a vida determina a consciência” sem cair no economicismo?', 'O que a tradução adotada altera na formulação?']
    },
    concepts: ['materialismo', 'ideologia', 'historicidade', 'trabalho'], readings: ['ideologia'], games: ['leitura', 'erros']
  },
  {
    id: 'manifesto', short: 'Manifesto do Partido Comunista', year: '1848',
    title: 'Manifesto do Partido Comunista', meta: ['MARX E ENGELS', '1848', 'PROGRAMA POLÍTICO E TEXTO DE INTERVENÇÃO'],
    context: 'Texto de intervenção política, escrito em linguagem direta, para um público amplo de militantes. Pelo texto da disciplina, é uma das obras em que se encontram aspectos da concepção de história de Marx. Hobsbawm observa que muitos historiadores identificados com o marxismo vulgar não liam muito além de sua primeira página.',
    quote: null,
    parafrase: 'Síntese didática (não é citação): o texto apresenta a história das sociedades como atravessada por conflitos entre grupos sociais, e o faz em registro de manifesto. Por ser texto de intervenção, não deve ser lido como exposição completa e sistemática do método.',
    image: null,
    layers: {
      texto: ['Como o texto apresenta o conflito entre grupos sociais?', 'Que tipo de público ele pressupõe?', 'Quais afirmações são descrição e quais são chamado à ação?'],
      contexto: 'Obra de intervenção política em 1848; gênero do manifesto; público de militantes e trabalhadores.',
      problema: ['O que se perde quando um manifesto é lido como tratado de método?', 'Que relação há entre a primeira página e o restante do texto?', 'Como Hobsbawm descreve o uso esquemático da obra?']
    },
    concepts: ['luta', 'classe', 'estado', 'ideologia'], readings: ['manifesto'], games: ['erros', 'leitura']
  },
  {
    id: 'brumario', short: 'O 18 de Brumário', year: '1852',
    title: 'O 18 de Brumário de Luís Bonaparte', meta: ['MARX', '1852', 'ANÁLISE DE CONJUNTURA POLÍTICA'],
    context: 'Análise do golpe de Luís Bonaparte, de dezembro de 1851, na França da Segunda República. É uma obra de história política escrita a quente, em que Marx examina como grupos sociais, partidos, tradições e instituições se combinaram. Serve, nesta disciplina, para observar o método em ação, e por isso é usada no jogo “Investigação de um processo histórico”.',
    quote: null,
    parafrase: 'Síntese didática (não é citação): o texto mostra que a política de uma conjuntura não se explica por um único fator, nem por vontade de um indivíduo, nem por dedução direta a partir da economia. Reconstrói mediações entre grupos sociais, partidos, memórias e instituições.',
    image: { src: 'https://boitempoeditorial.fbitsstatic.net/img/p/o-18-de-brumario-de-luis-bonaparte-152733/338384-1.jpg?h=420&v=202611101028&w=290', fallbacks: ['https://martinsfontespaulista.vteximg.com.br/arquivos/ids/1491768-292-292/651942.jpg?v=637939309993770000'], alt: 'Capa da edição brasileira de O 18 de Brumário de Luís Bonaparte, publicada pela Boitempo', label: 'Capa de O 18 de Brumário de Luís Bonaparte, edição Boitempo', caption: 'Capa da edição brasileira de O 18 de Brumário de Luís Bonaparte (Boitempo).', credit: 'Imagem da página oficial da editora Boitempo.' },
    layers: {
      texto: ['Que grupos sociais o texto distingue?', 'Como descreve a relação entre esses grupos e a política institucional?', 'Que papel têm a tradição e a memória na explicação?'],
      contexto: 'França após 1848; Segunda República; golpe de dezembro de 1851; escrita imediatamente depois dos eventos.',
      problema: ['Como evitar ler a obra como prova de que a política é “reflexo” da economia?', 'O que significa tratar tradições como mediação?', 'Que limites tem uma análise escrita no calor dos acontecimentos?']
    },
    concepts: ['mediacao', 'classe', 'luta', 'estado'], readings: ['brumario'], games: ['processo', 'lab']
  },
  {
    id: 'prefacio', short: 'Prefácio de 1859', year: '1859',
    title: 'Prefácio a Um contributo para a crítica de economia política', meta: ['MARX', '1859', 'EXPOSIÇÃO SINTÉTICA DE MÉTODO'],
    context: 'Texto curto em que Marx resume a concepção materialista da história. Por sua concisão, é muito citado, e por isso mesmo muito simplificado. Aparece, no texto da disciplina, entre as obras em que se encontram aspectos da concepção de história de Marx. A leitura de Hobsbawm sobre o modelo base/superestrutura ajuda a ler o Prefácio sem fazê-lo dizer que a economia determina mecanicamente o resto.',
    quote: null,
    parafrase: 'Síntese didática (não é citação): o texto apresenta relações de produção, forças produtivas e formas jurídicas, políticas e de consciência como níveis de uma estrutura social em transformação. Conferir a formulação exata na edição adotada.',
    image: null,
    layers: {
      texto: ['Que “níveis” da sociedade o Prefácio distingue?', 'Como descreve a mudança social?', 'Que termos exigem consulta à tradução adotada?'],
      contexto: 'Marx em fase de crítica da economia política; texto-síntese de um projeto maior.',
      problema: ['A fórmula-síntese autoriza o economicismo?', 'Hobsbawm considera necessário aceitar a hierarquia dos níveis tal como Marx a formula?', 'O que o Prefácio deixa de dizer?']
    },
    concepts: ['basesuper', 'modo', 'forcas', 'relacoes'], readings: ['prefacio', 'hobsbawm'], games: ['quiz', 'leitura']
  },
  {
    id: 'capital', short: 'O capital (jornada de trabalho)', year: '1867',
    title: 'O capital, Livro I: a jornada de trabalho', meta: ['MARX', '1867', 'CRÍTICA DA ECONOMIA POLÍTICA'],
    context: 'Obra de maior fôlego de Marx. O capítulo sobre a jornada de trabalho utiliza relatórios oficiais de inspeção fabril e debates sobre legislação, para estudar conflito, regulação e organização do tempo de trabalho na Inglaterra. Mostra, em ação, a mistura de análise teórica e uso de fontes empíricas.',
    quote: null,
    parafrase: 'Síntese didática (não é citação): o capítulo trata a duração da jornada como resultado de um conflito entre interesses sociais, mediado pelo Estado e por leis, e não como fato natural ou técnico.',
    image: null,
    layers: {
      texto: ['Que tipos de fonte o capítulo mobiliza?', 'Como a jornada aparece: dado técnico ou resultado de conflito?', 'Que papel têm as leis fabris?'],
      contexto: 'Inglaterra industrial do século XIX; relatórios de inspetores de fábrica; debates sobre regulação.',
      problema: ['Como usar relatórios oficiais sem tomá-los como neutros?', 'Que vozes das fontes faltam?', 'O que a análise deve a dados empíricos?']
    },
    concepts: ['trabalho', 'relacoes', 'luta', 'estado'], readings: ['capital'], games: ['lab', 'processo']
  },
  {
    id: 'situacao', short: 'A situação da classe trabalhadora', year: '1845',
    title: 'A situação da classe trabalhadora na Inglaterra', meta: ['ENGELS', '1845', 'ESTUDO SOCIAL BASEADO EM OBSERVAÇÃO'],
    context: 'Estudo de Friedrich Engels sobre as condições de vida e de trabalho nas cidades industriais inglesas, baseado em observação direta e em documentos. Foi publicado no período em que Engels e Marx começavam sua colaboração. Importa à disciplina como exemplo de investigação ligada às condições materiais e como ponto de contato com a tradição de história social.',
    quote: null,
    parafrase: 'Síntese didática (não é citação): o estudo descreve moradia, trabalho e vida urbana de trabalhadores industriais, ligando as condições de vida às relações de produção.',
    image: null,
    layers: {
      texto: ['Que aspectos da vida operária são descritos?', 'Como o autor relaciona esses aspectos à organização do trabalho?', 'Que fontes ele cita?'],
      contexto: 'Manchester e outras cidades industriais; autor com experiência direta na indústria têxtil; publicação em 1845.',
      problema: ['Como a posição social do autor influencia a observação?', 'Que fontes seriam necessárias para confrontar o relato?', 'Como o texto dialoga com a história social posterior?']
    },
    concepts: ['trabalho', 'classe', 'relacoes', 'praxis'], readings: ['situacao', 'thompson'], games: ['lab', 'flash']
  }
];
const SOURCE_BY_ID = Object.fromEntries(SOURCES.map(s => [s.id, s]));

/* ---------- LEITURAS (9) ---------- */
const READINGS = [
  { id: 'ideologia', year: '1845–46', title: 'A ideologia alemã', author: 'Karl Marx e Friedrich Engels', tag: 'FUNDAMENTO', summary: 'Texto em que se formula a concepção materialista da história: partir de indivíduos reais e de suas condições materiais, e situar socialmente as ideias.', note: 'Nota editorial: leitura de base para as unidades Marx e Método. Conferir a tradução adotada.', concepts: ['materialismo', 'ideologia'], source: 'ideologia', game: 'leitura', cover: { src: 'https://boitempoeditorial.fbitsstatic.net/img/p/a-ideologia-alema-152406/338057-1.jpg?h=420&v=202605121247&w=290', fallbacks: ['https://martinsfontespaulista.vteximg.com.br/arquivos/ids/1291475-800-800/112203_ampliada.jpg?v=637355728592430000'], alt: 'Capa da edição brasileira de A ideologia alemã (Boitempo)', label: 'Capa de A ideologia alemã, edição Boitempo' } },
  { id: 'manifesto', year: '1848', title: 'Manifesto do Partido Comunista', author: 'Karl Marx e Friedrich Engels', tag: 'INTERVENÇÃO', summary: 'Texto político de grande circulação, que apresenta o conflito social como chave de leitura da história.', note: 'Nota editorial: ler como manifesto, e não como tratado de método. Hobsbawm critica o uso esquemático de sua primeira página.', concepts: ['luta', 'classe'], source: 'manifesto', game: 'erros' },
  { id: 'brumario', year: '1852', title: 'O 18 de Brumário de Luís Bonaparte', author: 'Karl Marx', tag: 'ANÁLISE DE CONJUNTURA', summary: 'Estudo do golpe de dezembro de 1851 na França, em que grupos sociais, partidos e tradições são combinados na explicação.', note: 'Nota editorial: bom caso para praticar mediação; base do jogo de investigação de processo.', concepts: ['mediacao', 'estado'], source: 'brumario', game: 'processo', cover: { src: 'https://boitempoeditorial.fbitsstatic.net/img/p/o-18-de-brumario-de-luis-bonaparte-152733/338384-1.jpg?h=420&v=202611101028&w=290', fallbacks: ['https://martinsfontespaulista.vteximg.com.br/arquivos/ids/1491768-292-292/651942.jpg?v=637939309993770000'], alt: 'Capa da edição brasileira de O 18 de Brumário de Luís Bonaparte (Boitempo)', label: 'Capa de O 18 de Brumário de Luís Bonaparte, edição Boitempo' } },
  { id: 'prefacio', year: '1859', title: 'Prefácio a Um contributo para a crítica de economia política', author: 'Karl Marx', tag: 'SÍNTESE DE MÉTODO', summary: 'Resumo célebre da concepção materialista; muito citado e frequentemente simplificado.', note: 'Nota editorial: ler junto com a discussão de Hobsbawm sobre base e superestrutura.', concepts: ['basesuper', 'modo'], source: 'prefacio', game: 'quiz' },
  { id: 'capital', year: '1867', title: 'O capital, Livro I', author: 'Karl Marx', tag: 'CRÍTICA DA ECONOMIA POLÍTICA', summary: 'Análise do capitalismo e de suas relações de produção; o capítulo sobre a jornada de trabalho é ótimo exemplo de uso de fontes.', note: 'Nota editorial: leitura extensa; sugere-se começar pelo capítulo sobre a jornada.', concepts: ['relacoes', 'trabalho'], source: 'capital', game: 'lab' },
  { id: 'situacao', year: '1845', title: 'A situação da classe trabalhadora na Inglaterra', author: 'Friedrich Engels', tag: 'ESTUDO SOCIAL', summary: 'Observação de condições de vida e trabalho nas cidades industriais inglesas.', note: 'Nota editorial: confrontar com relatos de outras origens sociais.', concepts: ['classe', 'trabalho'], source: 'situacao', game: 'lab' },
  { id: 'hobsbawm', year: '1968', title: 'O que os historiadores devem a Karl Marx?', author: 'Eric Hobsbawm', tag: 'TEXTO-BASE DA DISCIPLINA', summary: 'Ensaio apresentado em 1968 e publicado em Sobre história (Companhia das Letras, 1998). Separa o marxismo vulgar do pensamento maduro de Marx e localiza a contribuição na estrutura social e em sua historicidade.', note: 'Nota editorial: texto central da unidade Historiografia. Conferir a edição adotada.', concepts: ['basesuper', 'historicidade', 'contradicao'], source: 'prefacio', game: 'leitura' },
  { id: 'gramsci', year: '1929–35', title: 'Cadernos do cárcere', author: 'Antonio Gramsci', tag: 'DESDOBRAMENTO', summary: 'Reflexões escritas na prisão sobre política, cultura e hegemonia, em diálogo com o marxismo.', note: 'Nota editorial: leitura de desdobramento, não presente no texto-base. Conferir a edição brasileira (Civilização Brasileira).', concepts: ['ideologia', 'estado'], source: 'brumario', game: 'quiz', cover: { src: 'https://images.tcdn.com.br/img/img_prod/1170935/cadernos_do_carcere_vol_01_88041_1_fe53e9129cb5d7182597999d594608a8.jpg', fallbacks: ['https://upload.wikimedia.org/wikipedia/commons/e/e6/Gramsci.png'], alt: 'Capa do volume 1 de Cadernos do cárcere, com retrato de Antonio Gramsci', label: 'Capa de Cadernos do cárcere, volume 1' } },
  { id: 'thompson', year: '1963', title: 'A formação da classe operária inglesa', author: 'E. P. Thompson', tag: 'HISTÓRIA SOCIAL', summary: 'Estudo que trata classe como processo histórico, e não como posição estática; dialoga com o debate sobre historicidade.', note: 'Nota editorial: leitura de desdobramento, para discutir classe e experiência.', concepts: ['classe', 'historicidade'], source: 'situacao', game: 'erros' }
];

/* ---------- LINHA DO TEMPO ---------- */
const TIMELINE_MARX = [
  { y: '1818', t: 'Nascimento em Trier', d: 'Karl Heinrich Marx nasce em Trier, na região renana, filho de um advogado.' },
  { y: '1835–36', t: 'Bona e Berlim', d: 'Ingressa no curso de Direito em Bona e, no ano seguinte, transfere-se para Berlim, onde a filosofia hegeliana exerce profunda influência e o leva a trocar o Direito pela Filosofia.' },
  { y: '1842–43', t: 'Rheinische Zeitung', d: 'Atua como jornalista-editor da Rheinische Zeitung, suprimida pelo governo em 1843.' },
  { y: '1843', t: 'Paris', d: 'Vai para Paris, onde o impacto do pensamento francês e inglês o leva a reexaminar os pressupostos metafísicos da filosofia hegeliana.' },
  { y: '1844', t: 'Encontro com Engels', d: 'Conhece Friedrich Engels; a colaboração continuaria até a morte de Marx.' },
  { y: '1845–46', t: 'A ideologia alemã', d: 'Marx e Engels formulam a concepção materialista da história em polêmica com o idealismo alemão.' },
  { y: '1847', t: 'A pobreza da filosofia', d: 'Publicação da obra, citada no texto da disciplina entre as que apresentam aspectos de sua concepção de história.' },
  { y: '1848', t: 'Manifesto do Partido Comunista', d: 'Texto de intervenção política escrito com Engels e citado no texto da disciplina.' },
  { y: '1852', t: 'O 18 de Brumário', d: 'Análise do golpe de Luís Bonaparte de dezembro de 1851 (dado acrescentado pelo portal; conferir edição).' },
  { y: '1859', t: 'Prefácio de 1859', d: 'Texto-síntese da concepção materialista, no Prefácio a Um contributo para a crítica de economia política.' },
  { y: '1883', t: 'Morte de Marx', d: 'Marx morre em 1883, ao fim de uma colaboração intelectual de quase quatro décadas com Engels.' }
];
const TIMELINE_HOME = [
  { y: '1818', t: 'Nascimento de Marx', d: 'Início da trajetória intelectual estudada na unidade Marx.' },
  { y: '1845–46', t: 'A ideologia alemã', d: 'Formulação da concepção materialista da história em polêmica com o idealismo.' },
  { y: '1848', t: 'Manifesto', d: 'Texto de intervenção política de Marx e Engels.' },
  { y: '1852', t: 'O 18 de Brumário', d: 'Análise de conjuntura política francesa, usada no jogo de investigação de processo.' },
  { y: '1859', t: 'Prefácio de 1859', d: 'Síntese de método, muito citada e frequentemente simplificada.' },
  { y: '1867', t: 'O capital', d: 'Publicação do Livro I; o capítulo sobre a jornada de trabalho é usado como fonte.' },
  { y: '1883', t: 'Morte de Marx', d: 'Marx morre; Engels segue organizando e divulgando a obra.' },
  { y: '1954', t: 'Resumo de Momigliano', d: 'Arnaldo Momigliano resume as mudanças da historiografia em quatro situações principais, citadas por Hobsbawm.' },
  { y: '1968', t: 'Ensaio de Hobsbawm', d: 'Hobsbawm apresenta “O que os historiadores devem a Karl Marx?” em simpósio da UNESCO em Paris, em maio de 1968.' },
  { y: '1998', t: 'Sobre história', d: 'O ensaio é publicado no livro Sobre história, pela Companhia das Letras.' }
];

/* ---------- AUTORES (retratos de domínio público; arquivos a conferir) ---------- */
const AUTHORS = [
  { name: 'G. W. F. Hegel', dates: '1770–1831', note: 'Fonte da noção de história como movimento; Marx rejeita o espírito abstrato como motor.', src: 'https://upload.wikimedia.org/wikipedia/commons/c/cc/Jakob_Schlesinger_-_Hegel_1831.jpg', alt: 'Retrato de Hegel pintado por Jakob Schlesinger, 1831', credit: 'Jakob Schlesinger (1831). Domínio público; Wikimedia Commons.', concept: 'dialetica' },
  { name: 'Ludwig Feuerbach', dates: '1804–1872', note: 'De sua crítica da religião, Marx retém a explicação de ideologias pelas condições materiais.', src: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Feuerbach_Ludwig_retouched.jpg', alt: 'Retrato de Ludwig Feuerbach', credit: 'Retrato retocado a partir de arquivo histórico. Domínio público; Wikimedia Commons.', concept: 'ideologia' },
  { name: 'Karl Marx', dates: '1818–1883', note: 'Autor da concepção materialista da história, em colaboração com Engels.', src: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/Karl_Marx_1875_photographic_portrait_%28cropped%29.png', alt: 'Fotografia de Karl Marx, 1875, por John Jabez Edwin Mayall', credit: 'John Jabez Edwin Mayall (1875). Domínio público; Wikimedia Commons.', concept: 'materialismo' },
  { name: 'Friedrich Engels', dates: '1820–1895', note: 'Colaborador de Marx desde 1844; autor de A situação da classe trabalhadora na Inglaterra.', src: 'https://upload.wikimedia.org/wikipedia/commons/7/75/Friedrich_Engels_portrait.jpg', alt: 'Retrato fotográfico de Friedrich Engels, 1877, por William Hall', credit: 'William Hall (1877). Domínio público; Wikimedia Commons.', concept: 'trabalho' }
];

/* ==========================================================================
   BLOCO 3 — Dados dos jogos
   ========================================================================== */

/* ----- Jogo 1: Laboratório do historiador (dossiê ilustrativo, não documental) ----- */
const LAB = {
  problem: 'Numa cidade têxtil inglesa de meados do século XIX, a jornada de trabalho nas fábricas se estendeu e gerou conflito. Como explicar esse processo?',
  note: 'As evidências abaixo são ilustrativas, criadas para o exercício; não são documentos reais.',
  evidences: [
    { id: 'e1', kind: 'REGISTRO DE CONTRATOS', text: 'Fábrica contrata operários e operárias por salário semanal, com horários fixados pelo proprietário.', r: 'rel', fb: 'Relevante. Mostra a relação de produção central: trabalho assalariado, com controle do tempo pelo proprietário.' },
    { id: 'e2', kind: 'LIVRO-CAIXA', text: 'Os lucros dependem de manter as máquinas funcionando; máquinas paradas representam capital imobilizado.', r: 'rel', fb: 'Relevante. Explica o interesse do proprietário em estender o tempo de funcionamento das máquinas.' },
    { id: 'e3', kind: 'PETIÇÃO COLETIVA', text: 'Operários pedem redução da jornada e relatam cansaço, doenças e acidentes.', r: 'rel', fb: 'Relevante. Dá a perspectiva dos trabalhadores e mostra o conflito em torno da jornada.' },
    { id: 'e4', kind: 'DEBATE PARLAMENTAR', text: 'Deputados discutem lei para limitar a jornada de mulheres e crianças nas fábricas.', r: 'rel', fb: 'Relevante. Mostra o Estado como espaço de disputa em torno da jornada, mediando interesses conflitantes.' },
    { id: 'e5', kind: 'DIÁRIO DE VIAJANTE', text: 'Um visitante estrangeiro atribui a longa jornada à “preguiça natural” dos operários, que exigiria rigor.', r: 'par', fb: 'Parcial. Não explica a causa, mas serve para estudar representações dos trabalhadores e justificativas da época.' },
    { id: 'e6', kind: 'INVENTÁRIO TÉCNICO', text: 'Lista das máquinas da fábrica, com potência e produção diária.', r: 'par', fb: 'Parcial. Descreve forças produtivas, mas sozinho não explica a jornada: faltam as relações em que as máquinas são usadas.' },
    { id: 'e7', kind: 'SERMÃO', text: 'Pároco de outra região, três décadas antes, elogia a simplicidade da vida rural.', r: 'irr', fb: 'Irrelevante para este problema. Outra região, outro tempo, sem relação com a fábrica estudada.' },
    { id: 'e8', kind: 'LISTA DE PREÇOS', text: 'Preços de trigo em outro país, numa década distinta.', r: 'irr', fb: 'Irrelevante. Não se liga à conjuntura nem ao problema da jornada.' }
  ],
  interp: [
    { t: 'A jornada se estendeu pela lógica de lucro numa relação assalariada em que o proprietário controla o tempo e as máquinas; os trabalhadores reagiram coletivamente e o Estado foi pressionado a mediar o conflito.', ok: true },
    { t: 'A jornada foi consequência automática da tecnologia: máquinas a vapor exigem jornadas longas, sem margem para conflito ou intervenção.', ok: false, why: 'Determinismo tecnológico: ignora as relações sociais em que as máquinas foram usadas e o conflito registrado nas petições e debates.' },
    { t: 'A jornada resultou da mentalidade de cada patrão e da moral dos operários; leis e petições seriam secundárias.', ok: false, why: 'Idealismo simplificador: explica por disposições individuais e deixa de lado as condições materiais e os conflitos sociais.' }
  ],
  model: 'Modelo de interpretação: a jornada é um resultado histórico, e não um dado técnico. Resulta da relação assalariada (contratos, controle do tempo), do interesse em manter capital produtivo (livro-caixa), da reação coletiva (petições) e da mediação do Estado (debate legislativo). Cada elemento explica uma parte; juntos, formam uma explicação por mediações.'
};

/* ----- Jogo 2: Investigação de um processo histórico (O 18 de Brumário) ----- */
const PROCESSO = [
  { stage: 'Pergunta', scenario: 'Dezembro de 1851: Luís Bonaparte, presidente da Segunda República francesa, dissolve a Assembleia e assume o poder. Como começar a investigação?', prompt: 'Qual é o ponto de partida mais consistente com o método estudado?', options: ['Reconstruir os grupos sociais, partidos e interesses em jogo na Segunda República.', 'Concentrar-se na personalidade e nas ambições de Bonaparte.', 'Supor que o golpe expressa o espírito nacional francês do período.'], correct: 0, expl: 'O método parte das relações sociais concretas. A personalidade de Bonaparte e o “espírito nacional” são explicações de tipo idealista: tomam uma figura ou uma ideia como motor.' },
  { stage: 'Camponeses', scenario: 'Entre os apoios a Bonaparte aparecem os camponeses parcelários: pequenos proprietários dispersos, com pouca comunicação entre si.', prompt: 'Que explicação liga sua situação material à sua ação política?', options: ['Dispersão e isolamento dificultam a representação própria e levam a buscar quem fale por eles.', 'Os camponeses apoiaram o golpe porque não entenderam a política do período.', 'A economia agrária determina automaticamente a escolha política de seus agentes.'], correct: 0, expl: 'A resposta correta reconstrói uma mediação: a condição material (dispersão) cria dificuldades de organização, que se relacionam com a busca por um representante. As outras duas recusam a mediação: uma por culpar o “entendimento”, a outra por deduzir tudo da economia.' },
  { stage: 'Burguesia', scenario: 'Frações da burguesia e o chamado partido da ordem, que dominavam a Assembleia, acabam aceitando perder poder parlamentar.', prompt: 'Por que isso pode ter ocorrido?', options: ['Preferiram a ordem e a segurança dos negócios a manter um regime parlamentar conflituoso.', 'Foram persuadidas por um discurso brilhante de Bonaparte sobre a nação.', 'Não tinham interesses próprios e agiram apenas por pressão externa.'], correct: 0, expl: 'A explicação vincula política e interesses sociais, sem torná-los idênticos: mostrar por que um regime parlamentar se tornou inconveniente a certos grupos é reconstruir uma relação, e não uma intenção única.' },
  { stage: 'Tradição', scenario: 'A memória da tradição napoleônica circulava amplamente, em especial no campo.', prompt: 'Como tratar o peso dessa tradição na explicação?', options: ['Como mediação: memória que ganha força em certas condições sociais e é mobilizada politicamente.', 'Como detalhe irrelevante, já que só interesses econômicos explicam a política.', 'Como causa única: a tradição basta para explicar o golpe sem outras condições.'], correct: 0, expl: 'As ideias não são irrelevantes (contra o economicismo) nem autônomas (contra o idealismo): são situadas. A tradição opera dentro de condições concretas e por isso é mediação.' },
  { stage: 'Síntese', scenario: 'Reunidos os resultados das etapas anteriores, é preciso formular uma explicação do golpe.', prompt: 'Qual síntese é mais consistente com o conjunto?', options: ['Combinação de interesses de grupos, mediações políticas e memórias, em condições determinadas.', 'Resultado do gênio político de um indivíduo capaz de dobrar as circunstâncias.', 'Efeito mecânico da estrutura econômica, sem espaço para disputas políticas.'], correct: 0, expl: 'A síntese integra o que as etapas mostraram: grupos, mediações e tradições. As alternativas voltam a erros já vistos: personalismo (idealismo) e economicismo.' }
];

/* ----- Jogo 3: Desafio de interpretação (categorias de erro) ----- */
const ERROS_CATS = ['Idealismo simplificador', 'Economicismo', 'Determinismo', 'Anacronismo', 'Ausência de mediação'];
const ERROS = [
  { s: 'A Revolução Francesa aconteceu porque as ideias iluministas convenceram a população.', c: 0, expl: 'Explica um grande processo apenas por ideias, sem as condições sociais em que elas circularam e se tornaram força. É idealismo simplificador.' },
  { s: 'Toda decisão do governo é reflexo direto do interesse econômico imediato dos empresários.', c: 1, expl: 'Reduz a política a efeito imediato da economia. Hobsbawm associa isso à leitura vulgar do modelo base/superestrutura. É economicismo.' },
  { s: 'Como o capitalismo sucede o feudalismo, sua vitória era inevitável em qualquer país, sem alternativas.', c: 2, expl: 'Transforma uma sequência em lei rígida e imposta. Hobsbawm lista isso entre os traços do marxismo vulgar. É determinismo.' },
  { s: 'Os camponeses medievais já eram proletários, pois trabalhavam duro para outros.', c: 3, expl: 'Aplica a um tempo categorias de outro, ignorando que o assalariamento nasceu em condições históricas específicas. É anacronismo.' },
  { s: 'A crise econômica explica diretamente o voto deste bairro, sem precisar investigar sindicatos, igrejas ou partidos.', c: 4, expl: 'Liga causa geral e efeito particular sem reconstruir os caminhos concretos entre eles. É ausência de mediação.' },
  { s: 'A invenção da máquina a vapor determinou por si só a forma da sociedade industrial; as relações sociais foram secundárias.', c: 2, expl: 'Atribui à técnica um efeito automático sobre a sociedade. É determinismo (tecnológico), que ignora as relações de produção.' }
];

/* ----- Jogo 4: Desafio de leitura dos autores ----- */
const LEITURA = [
  { src: 'MARX E ENGELS · A IDEOLOGIA ALEMÃ · texto da disciplina', quote: 'As premissas “não são arbitrárias nem dogmas; são premissas reais, a partir das quais só em imaginação é possível formar abstrações”.', prompt: 'Que leitura é consistente com essa passagem?', options: ['A análise parte de indivíduos reais e de suas condições materiais de vida.', 'A análise deve partir de princípios filosóficos universais e abstratos.', 'A análise não precisa de premissas, bastando observar eventos isolados.'], correct: 0, expl: 'A passagem contrapõe premissas reais a abstrações arbitrárias, o que descarta a partida em princípios universais e também a ideia de observação sem premissas.' },
  { src: 'MARX E ENGELS · A IDEOLOGIA ALEMÃ · texto da disciplina', quote: 'Os homens “começam propriamente a distinguir-se dos outros animais logo que começam a produzir os seus meios de subsistência”.', prompt: 'O que a passagem destaca como critério?', options: ['A produção dos meios de subsistência como atividade que define o modo de vida.', 'A consciência e a religião como marcas exclusivas da humanidade.', 'A natureza biológica como explicação suficiente da vida social.'], correct: 0, expl: 'O texto menciona consciência e religião apenas como critérios possíveis, e adota a produção como critério propriamente distintivo; a biologia é ponto de partida, não explicação suficiente.' },
  { src: 'MARX E ENGELS · A IDEOLOGIA ALEMÃ · texto da disciplina', quote: '“Não é a consciência que determina a vida, mas a vida que determina a consciência.”', prompt: 'Que leitura é mais cuidadosa?', options: ['As formas de consciência devem ser situadas nas condições sociais em que surgem.', 'As ideias são irrelevantes e a economia decide cada ação individual.', 'A consciência pode explicar sozinha as transformações sociais.'], correct: 0, expl: 'A fórmula não declara as ideias irrelevantes: pede que sejam explicadas socialmente. As outras opções recaem em economicismo ou idealismo.' },
  { src: 'TEXTO DE APRESENTAÇÃO DE MARX · sobre Hegel', quote: 'A história da humanidade transforma-se na história do espírito abstrato da humanidade: um espírito da humanidade, portanto, para além do homem real.', prompt: 'O que Marx rejeita nessa concepção?', options: ['A explicação da história por um espírito abstrato, separado dos seres humanos reais.', 'A noção de que a história se move e se transforma.', 'A ideia de que se deve compreender eventos em seu processo.'], correct: 0, expl: 'Marx mantém de Hegel o movimento e a exigência de compreender eventos em seu processo; rejeita o espírito abstrato como motor.' },
  { src: 'TEXTO DE APRESENTAÇÃO DE MARX · sobre produção', quote: 'Aquilo que os indivíduos são coincide com sua produção — com o que produzem e com a maneira como produzem.', prompt: 'Que consequência analítica decorre dessa passagem?', options: ['Estudar uma sociedade exige examinar como e o que ela produz, não só o que pensa.', 'A técnica sozinha define cada pessoa e sua cultura.', 'A produção é assunto restrito a economistas, não a historiadores.'], correct: 0, expl: 'A passagem aproxima o que as pessoas são de sua forma de produzir, tornando a produção objeto histórico. Isso não equivale a determinismo tecnológico.' },
  { src: 'HOBSBAWM · O QUE OS HISTORIADORES DEVEM A KARL MARX? (1968)', quote: '[…] o valor principal de Marx para os historiadores hoje reside em suas proposições sobre a história, enquanto distintas de suas proposições sobre a sociedade em geral.', prompt: 'Que leitura é consistente com o argumento de Hobsbawm?', options: ['O mais útil em Marx são suas hipóteses sobre a mudança histórica das sociedades.', 'Hobsbawm recusa qualquer uso de Marx na pesquisa histórica.', 'Todo o marxismo vulgar deve ser adotado como método de pesquisa.'], correct: 0, expl: 'Hobsbawm distingue o marxismo vulgar do pensamento maduro de Marx e localiza o valor deste na combinação de estrutura social e historicidade.' }
];

/* ----- Jogo 7: banco de 12 questões do Quiz rápido ----- */
const QUIZ_BANK = [
  { prompt: 'O que significa dizer que a concepção materialista parte de “premissas reais”?', options: ['Parte de indivíduos vivos, de sua atuação e de condições materiais.', 'Parte de princípios filosóficos universais, independentes da experiência.', 'Parte das ideias dominantes de cada época histórica estudada.'], correct: 0, expl: 'No texto da disciplina, as premissas reais são indivíduos, sua atuação e suas condições materiais de vida.' },
  { prompt: 'Segundo Hobsbawm, onde está o valor principal de Marx para os historiadores?', options: ['Em suas proposições sobre a história, distintas das proposições gerais sobre a sociedade.', 'Em um sistema de leis rígidas que antecipa cada acontecimento.', 'Em uma teoria econômica que dispensa a pesquisa empírica.'], correct: 0, expl: 'Esse é o argumento central do ensaio de Hobsbawm.' },
  { prompt: 'Qual é a ruptura central de Marx com Hegel?', options: ['A recusa do espírito abstrato como motor da história.', 'A recusa da ideia de que a história se move.', 'A recusa de qualquer relação entre processo e acontecimento.'], correct: 0, expl: 'Marx retém o movimento e o processo, mas rejeita o espírito abstrato.' },
  { prompt: 'O que Hobsbawm chama de marxismo vulgar?', options: ['Um conjunto de ideias simplificadas, como o economicismo e a dominância simples.', 'Todo o pensamento maduro de Marx sobre história.', 'A crítica de Marx à historiografia do século XIX.'], correct: 0, expl: 'O marxismo vulgar é o conjunto simplificado que Hobsbawm separa do pensamento maduro de Marx.' },
  { prompt: 'O que é um modo de produção?', options: ['A combinação histórica de forças produtivas e relações de produção.', 'O conjunto de técnicas usadas por uma única fábrica.', 'A opinião dominante sobre economia numa época.'], correct: 0, expl: 'O modo de produção articula meios de produzir e relações sociais em que se produz.' },
  { prompt: 'O que é historicidade?', options: ['O fato de que relações sociais são produzidas no tempo e se transformam.', 'A crença de que o passado se repete de forma idêntica.', 'A tese de que só os documentos oficiais explicam a história.'], correct: 0, expl: 'Hobsbawm destaca a estrutura social e sua historicidade como a imensa força de Marx.' },
  { prompt: 'Para que serve a categoria de mediação?', options: ['Para reconstruir os caminhos concretos entre um processo amplo e um caso particular.', 'Para ligar um fato diretamente à sua causa mais geral.', 'Para eliminar a necessidade de documentos na pesquisa.'], correct: 0, expl: 'Sem mediações, a explicação salta do geral ao particular sem demonstração.' },
  { prompt: 'Como a ideologia é tratada na concepção materialista?', options: ['Como formas de consciência produzidas em condições sociais determinadas.', 'Como mentira deliberada de quem detém o poder.', 'Como opinião individual sem relação com a sociedade.'], correct: 0, expl: 'Situar socialmente as ideias não é negá-las, nem reduzi-las a mentiras.' },
  { prompt: 'Que característica Hobsbawm atribui ao marxismo entre as teorias estruturais?', options: ['A insistência em tensões internas que contrabalançam a tendência a se manter.', 'A negação de qualquer estrutura social permanente.', 'A defesa de que o sistema sempre tende à estabilidade.'], correct: 0, expl: 'Essas tensões internas (contradições) permitem explicar por que e como as sociedades mudam.' },
  { prompt: 'O que a dialética pede ao pesquisador?', options: ['Observar relações em movimento, com tensões e possibilidades de transformação.', 'Procurar duas posições opostas e escolher a mais plausível.', 'Descrever estruturas fixas sem considerar sua mudança.'], correct: 0, expl: 'A dialética trata as relações como processo, com tensões internas.' },
  { prompt: 'Como classe social é entendida nesta disciplina?', options: ['Como posição nas relações sociais de produção, constituída historicamente.', 'Como faixa de renda fixa, aplicável a qualquer época.', 'Como categoria moral sem relação com o trabalho.'], correct: 0, expl: 'Classe se define pela posição na produção e precisa ser analisada em cada contexto.' },
  { prompt: 'Quais são as duas críticas contemporâneas de Hobsbawm no ensaio?', options: ['Ao mecanicismo nas ciências sociais e ao estrutural-funcionalismo a-histórico.', 'Ao uso de arquivos e ao uso de entrevistas na pesquisa.', 'À história política e à história econômica em geral.'], correct: 0, expl: 'As duas críticas visam modelos que eliminam a historicidade ou a simplificam em excesso.' }
];

/* ==========================================================================
   BLOCO 4 — Navegação, ficha de conceito, fontes, leituras e interface
   ========================================================================== */
const PAGES = ['inicio', 'marx', 'metodo', 'conceitos', 'fontes', 'historiografia', 'jogos', 'leituras'];
const TITLES = { inicio: 'Marx e a história', marx: 'Marx', metodo: 'Método', conceitos: 'Conceitos', fontes: 'Fontes', historiografia: 'Historiografia', jogos: 'Investigações', leituras: 'Leituras' };
let currentPage = null;
let lastFocus = null;

const announce = msg => { const a = $('#announcer'); if (a) { a.textContent = ''; setTimeout(() => { a.textContent = msg; }, 30); } };
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/* ---------- imagens: carregamento direto, tentativas alternativas e fallback ---------- */
function imageHTML(img, extraClass) {
  if (!img || !img.src) return '';
  const src = String(img.src).trim();
  const fallbacks = Array.isArray(img.fallbacks)
    ? img.fallbacks.map(v => String(v).trim()).filter(Boolean)
    : [];
  const loading = img.loading === 'eager' ? 'eager' : 'lazy';
  return '<img src="' + esc(src) + '" alt="' + esc(img.alt || '') +
    '" loading="' + loading + '" decoding="async" referrerpolicy="strict-origin-when-cross-origin" data-label="' +
    esc(img.label || img.alt || 'Imagem histórica') + '" data-fallbacks="' +
    esc(JSON.stringify(fallbacks)) + '"' +
    (extraClass ? ' class="' + extraClass + '"' : '') + '>';
}
document.addEventListener('error', function (e) {
  const el = e.target;
  if (!el || el.tagName !== 'IMG' || el.dataset.failed === '1') return;

  // Tenta cada endereço alternativo antes de mostrar o espaço reservado.
  let fallbacks = [];
  try { fallbacks = JSON.parse(el.dataset.fallbacks || '[]'); } catch (_) { fallbacks = []; }
  const next = fallbacks.shift();
  if (next) {
    el.dataset.fallbacks = JSON.stringify(fallbacks);
    el.src = next;
    return;
  }

  el.dataset.failed = '1';
  const d = document.createElement('div');
  d.className = 'img-missing' + (extraFromImg(el) ? ' ' + extraFromImg(el) : '');
  d.setAttribute('role', 'img');
  d.setAttribute('aria-label', el.alt ? 'Imagem indisponível: ' + el.alt : 'Imagem indisponível');
  d.dataset.label = el.dataset.label || el.getAttribute('src') || 'Imagem indisponível';
  el.replaceWith(d);
}, true);
function extraFromImg(el) { return el.classList.contains('reading-cover') ? 'reading-cover' : ''; }

/* ---------- navegação ---------- */
function closeMenu() { const n = $('#mainNav'), b = $('#menuToggle'); if (n) n.classList.remove('open'); if (b) { b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Abrir menu'); } }
function closeDialog() { const d = $('#conceptDialog'); if (!d || !(d.open || d.hasAttribute('open'))) return; if (typeof d.close === 'function') d.close(); else d.removeAttribute('open'); }

function showPage(id, push, scroll) {
  if (PAGES.indexOf(id) < 0) id = 'inicio';
  const changed = currentPage !== id;
  $$('.page').forEach(p => p.classList.toggle('active', p.dataset.page === id));
  $$('.main-nav a[data-nav]').forEach(a => {
    const on = a.dataset.nav === id;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  closeMenu();
  if (push !== false) {
    const h = '#' + id;
    if (location.hash !== h) history.pushState({ page: id }, '', h);
  }
  document.title = (id === 'inicio' ? 'Teoria da História II | Marx e a história' : TITLES[id] + ' | Teoria da História II');
  if (changed && scroll !== false) window.scrollTo(0, 0);
  currentPage = id;
  if (changed) announce('Página: ' + TITLES[id]);
}

function openConcept(id) {
  const c = CONCEPT_BY_ID[id]; if (!c) return;
  const d = $('#conceptDialog'); const content = $('#dialogContent');
  const link = (attr, val, label) => '<a href="#" ' + attr + '="' + esc(val) + '">' + esc(label) + '</a>';
  const row = (title, html) => html ? '<h3>' + title + '</h3><div class="link-row">' + html + '</div>' : '';
  content.innerHTML =
    '<span class="tag">' + esc(c.tag) + '</span><h2 id="dialogTitle">' + esc(c.title) + '</h2>' +
    '<p class="def">' + esc(c.def) + '</p>' +
    '<h3>Argumento no texto</h3><p>' + esc(c.arg) + '</p>' +
    '<h3>Exemplo histórico</h3><p>' + esc(c.ex) + '</p>' +
    '<h3>Erro comum</h3><p>' + esc(c.err) + '</p>' +
    '<h3>Questão de pesquisa</h3><p>' + esc(c.q) + '</p>' +
    row('Conceitos vizinhos', c.nb.map(n => link('data-concept', n, CONCEPT_BY_ID[n].title)).join('')) +
    row('Fontes', c.src.map(s => link('data-open-source', s, SOURCE_BY_ID[s].short)).join('')) +
    row('Leituras', c.rd.map(r => { const x = READINGS.find(z => z.id === r); return link('data-open-reading', r, x.title); }).join('')) +
    row('Jogos', c.gm.map(g => { const x = GAMES.find(z => z.id === g); return link('data-open-game', g, x.title); }).join(''));
  d.setAttribute('aria-labelledby', 'dialogTitle');
  if (!d.open) {
    lastFocus = document.activeElement;
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
  }
  d.scrollTop = 0;
  const closeBtn = $('#dialogClose'); if (closeBtn) closeBtn.focus();
}

function openSource(id) { showPage('fontes', true, currentPage !== 'fontes'); selectSource(id, true); }
function openReading(id) {
  showPage('leituras', true, false);
  const s = $('#readingSearch'); if (s && s.value) { s.value = ''; renderReadings(); }
  const el = $('#reading-' + id);
  if (el) { el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' }); el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); el.style.boxShadow = '0 0 0 3px var(--gold-light)'; setTimeout(() => { el.style.boxShadow = ''; }, 1800); }
}
function openGame(id) { showPage('jogos', true, currentPage !== 'jogos'); selectGame(id); }

/* ---------- interceptador global de cliques (delegação) ---------- */
document.addEventListener('click', function (e) {
  const t = e.target.closest('[data-concept],[data-open-source],[data-open-reading],[data-open-game],[data-nav],a[href^="#"]');
  if (!t) return;
  if (t.hasAttribute('data-concept')) { e.preventDefault(); openConcept(t.getAttribute('data-concept')); return; }
  const leaveDialog = () => closeDialog();
  if (t.hasAttribute('data-open-source')) { e.preventDefault(); leaveDialog(); openSource(t.getAttribute('data-open-source')); return; }
  if (t.hasAttribute('data-open-reading')) { e.preventDefault(); leaveDialog(); openReading(t.getAttribute('data-open-reading')); return; }
  if (t.hasAttribute('data-open-game')) { e.preventDefault(); leaveDialog(); openGame(t.getAttribute('data-open-game')); return; }
  if (t.hasAttribute('data-nav')) { e.preventDefault(); leaveDialog(); showPage(t.getAttribute('data-nav')); return; }
  const href = t.getAttribute('href') || '';
  if (href.charAt(0) === '#') {
    const id = href.slice(1);
    if (!id || id === '#') { e.preventDefault(); return; }
    if (PAGES.indexOf(id) >= 0) { e.preventDefault(); leaveDialog(); showPage(id); return; }
    const el = document.getElementById(id);
    if (el) { e.preventDefault(); leaveDialog(); el.setAttribute('tabindex', '-1'); el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' }); el.focus({ preventScroll: true }); }
  }
});
window.addEventListener('popstate', () => showPage((location.hash || '#inicio').slice(1), false));
window.addEventListener('hashchange', () => { const id = (location.hash || '#inicio').slice(1); if (id !== currentPage && PAGES.indexOf(id) >= 0) showPage(id, false); });

/* ---------- tema, fonte, menu, progresso de leitura ---------- */
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  const lab = $('#themeLabel'), btn = $('#themeToggle');
  if (lab) lab.textContent = t === 'dark' ? 'Tema claro' : 'Tema escuro';
  if (btn) btn.setAttribute('aria-label', t === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro');
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', t === 'dark' ? '#15120e' : '#a3192f');
}
const FONT_STEPS = [15, 16, 18, 20, 22];
const FONT_DEFAULT = 2;
let fontIdx = FONT_DEFAULT;
function applyFont(i) {
  fontIdx = Math.max(0, Math.min(FONT_STEPS.length - 1, i));
  document.documentElement.style.setProperty('--fs-base', FONT_STEPS[fontIdx] + 'px');
  LS.set(KEYS.font, String(fontIdx));
  const dec = $('#fontDecrease'), inc = $('#fontIncrease');
  if (dec) dec.disabled = fontIdx === 0;
  if (inc) inc.disabled = fontIdx === FONT_STEPS.length - 1;
}
function initChrome() {
  let theme = LS.get(KEYS.theme, null);
  if (theme !== 'dark' && theme !== 'light') theme = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  applyTheme(theme);
  const tb = $('#themeToggle');
  if (tb) tb.addEventListener('click', () => { const n = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; applyTheme(n); LS.set(KEYS.theme, n); });
  const saved = parseInt(LS.get(KEYS.font, String(FONT_DEFAULT)), 10);
  applyFont(isNaN(saved) ? FONT_DEFAULT : saved);
  const fd = $('#fontDecrease'), fr = $('#fontReset'), fi = $('#fontIncrease');
  if (fd) fd.addEventListener('click', () => applyFont(fontIdx - 1));
  if (fr) fr.addEventListener('click', () => applyFont(FONT_DEFAULT));
  if (fi) fi.addEventListener('click', () => applyFont(fontIdx + 1));
  const mt = $('#menuToggle'), nav = $('#mainNav');
  if (mt && nav) mt.addEventListener('click', () => { const o = nav.classList.toggle('open'); mt.setAttribute('aria-expanded', String(o)); mt.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); });
  const bar = $('#readingProgress');
  if (bar) window.addEventListener('scroll', () => { const h = document.documentElement.scrollHeight - window.innerHeight; bar.style.width = (h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0) + '%'; }, { passive: true });
  const dlg = $('#conceptDialog'), dc = $('#dialogClose');
  if (dc) dc.addEventListener('click', closeDialog);
  if (dlg) {
    dlg.addEventListener('click', e => { if (e.target === dlg) closeDialog(); });
    dlg.addEventListener('close', () => { if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus(); });
  }
}

/* ---------- autores e linhas do tempo ---------- */
function renderAuthors() {
  const g = $('#authorGallery'); if (!g) return;
  g.innerHTML = AUTHORS.map(a =>
    '<article class="author-card">' + imageHTML({ src: a.src || WIKI(a.file), fallbacks: a.fallbacks || [], loading: 'eager', alt: a.alt, label: a.name + ' · Wikimedia Commons' }) +
    '<div class="author-body"><h3>' + esc(a.name) + '</h3><small>' + esc(a.dates) + '</small><p>' + esc(a.note) + '</p>' +
    '<a href="#" data-concept="' + a.concept + '">Ficha: ' + esc(CONCEPT_BY_ID[a.concept].title) + '</a>' +
    '<p style="margin-top:.5rem;font-size:.72rem">' + esc(a.credit) + '</p></div></article>').join('');
}
function renderTimeline(boxId, detailId, items) {
  const box = $('#' + boxId), det = $('#' + detailId); if (!box || !det) return;
  box.innerHTML = items.map((it, i) => '<button type="button" class="timeline-item" data-i="' + i + '" aria-pressed="false">' + esc(it.y) + ' · ' + esc(it.t) + '</button>').join('');
  const show = i => {
    $$('.timeline-item', box).forEach((b, j) => { b.classList.toggle('active', i === j); b.setAttribute('aria-pressed', String(i === j)); });
    det.innerHTML = '<b>' + esc(items[i].y) + '</b><p><strong>' + esc(items[i].t) + '.</strong> ' + esc(items[i].d) + '</p>';
  };
  box.addEventListener('click', e => { const b = e.target.closest('.timeline-item'); if (b) show(parseInt(b.dataset.i, 10)); });
  show(0);
}

/* ---------- conceitos ---------- */
let cFilter = 'todos', cQuery = '';
function renderConcepts() {
  const grid = $('#conceptGrid'); if (!grid) return;
  const q = norm(cQuery.trim());
  const list = CONCEPTS.filter(c => (cFilter === 'todos' || c.filter === cFilter) && (!q || norm([c.title, c.short, c.def, c.tag].join(' ')).indexOf(q) >= 0));
  grid.innerHTML = list.map(c =>
    '<button type="button" class="concept-card" data-concept="' + c.id + '"><span class="tag">' + esc(c.tag) + '</span><h3>' + esc(c.title) + '</h3><p>' + esc(c.short) + '</p><span class="more">Abrir ficha →</span></button>').join('');
  const cnt = $('#conceptCount'); if (cnt) cnt.textContent = list.length === 0 ? 'Nenhum conceito encontrado.' : list.length + ' de ' + CONCEPTS.length + ' conceitos';
}
function initConcepts() {
  const f = $('#conceptFilters');
  if (f) f.addEventListener('click', e => {
    const b = e.target.closest('.filter-pill'); if (!b) return;
    cFilter = b.dataset.filter;
    $$('.filter-pill', f).forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    renderConcepts();
  });
  const s = $('#conceptSearch'); if (s) s.addEventListener('input', () => { cQuery = s.value; renderConcepts(); });
  renderConcepts();
}

/* ---------- fontes ---------- */
let currentSource = SOURCES[0].id;
function renderSourceMenu() {
  const l = $('#sourceList'); if (!l) return;
  l.innerHTML = SOURCES.map(s => '<button type="button" role="tab" id="tab-' + s.id + '" data-source-tab="' + s.id + '" aria-selected="' + (s.id === currentSource) + '" tabindex="' + (s.id === currentSource ? '0' : '-1') + '">' + esc(s.short) + '<small>' + esc(s.year) + '</small></button>').join('');
}
function selectSource(id, focusTab) {
  if (!SOURCE_BY_ID[id]) return;
  currentSource = id;
  renderSourceMenu();
  const s = SOURCE_BY_ID[id], det = $('#sourceDetail'); if (!det) return;
  const link = (attr, val, label) => '<a href="#" ' + attr + '="' + esc(val) + '">' + esc(label) + '</a>';
  const quote = q => q ? '<blockquote class="source-quote">“' + esc(q.text) + '”<small>' + esc(q.ref) + '</small></blockquote>' : '';
  det.setAttribute('role', 'tabpanel'); det.setAttribute('aria-labelledby', 'tab-' + id);
  det.innerHTML =
    '<h2>' + esc(s.title) + '</h2><div class="source-meta">' + s.meta.map(m => '<span>' + esc(m) + '</span>').join('') + '</div>' +
    (s.image ? '<figure class="source-figure">' + imageHTML(s.image) + '<figcaption>' + esc(s.caption || s.image.caption) + ' ' + esc(s.image.credit) + '</figcaption></figure>' : '') +
    '<h3>Contextualização</h3><p>' + esc(s.context) + '</p>' +
    (s.quote ? '<h3>Trecho do texto da disciplina</h3>' + quote(s.quote) + quote(s.quote2) : '<h3>Síntese didática</h3><p>' + esc(s.parafrase) + '</p>') +
    '<div class="source-layers">' +
      '<div class="source-layer"><h3>Camada do texto</h3><ul>' + s.layers.texto.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' +
      '<div class="source-layer"><h3>Camada do contexto</h3><p>' + esc(s.layers.contexto) + '</p></div>' +
      '<div class="source-layer"><h3>Problematização</h3><ul>' + s.layers.problema.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' +
    '</div>' +
    '<h3>Conceitos</h3><div class="link-row">' + s.concepts.map(c => link('data-concept', c, CONCEPT_BY_ID[c].title)).join('') + '</div>' +
    '<h3>Leituras e jogos</h3><div class="link-row">' + s.readings.map(r => link('data-open-reading', r, READINGS.find(x => x.id === r).title)).join('') + s.games.map(g => link('data-open-game', g, GAMES.find(x => x.id === g).title)).join('') + '</div>';
  if (focusTab) { const t = $('#tab-' + id); if (t) t.focus({ preventScroll: true }); }
}
function initSources() {
  const l = $('#sourceList'); if (!l) return;
  l.addEventListener('click', e => { const b = e.target.closest('[data-source-tab]'); if (b) selectSource(b.dataset.sourceTab, false); });
  l.addEventListener('keydown', e => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (!(e.key in keys) && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    const i = SOURCES.findIndex(s => s.id === currentSource);
    let n = e.key === 'Home' ? 0 : e.key === 'End' ? SOURCES.length - 1 : (i + keys[e.key] + SOURCES.length) % SOURCES.length;
    selectSource(SOURCES[n].id, true);
  });
  selectSource(currentSource, false);
}

/* ---------- leituras ---------- */
function renderReadings() {
  const grid = $('#readingGrid'); if (!grid) return;
  const si = $('#readingSearch'); const q = norm(si ? si.value.trim() : '');
  const list = READINGS.filter(r => !q || norm([r.title, r.author, r.tag, r.summary, r.year].join(' ')).indexOf(q) >= 0);
  grid.innerHTML = list.map(r => {
    const link = (attr, val, label) => '<a href="#" ' + attr + '="' + esc(val) + '">' + esc(label) + '</a>';
    return '<article class="reading-card" id="reading-' + r.id + '">' +
      (r.cover ? '<div style="display:flex;gap:1rem;align-items:flex-start"><div style="flex:0 0 84px;width:84px">' + imageHTML(r.cover, 'reading-cover') + '</div><div>' : '') +
      '<span class="reading-year">' + esc(r.year) + '</span><h3>' + esc(r.title) + '</h3><span class="reading-author">' + esc(r.author) + '</span><span class="reading-tag">' + esc(r.tag) + '</span>' +
      (r.cover ? '</div></div>' : '') +
      '<p>' + esc(r.summary) + '</p><p class="reading-note">' + esc(r.note) + '</p>' +
      '<div class="reading-links">' + r.concepts.map(c => link('data-concept', c, 'Conceito: ' + CONCEPT_BY_ID[c].title)).join('') + link('data-open-source', r.source, 'Fonte: ' + SOURCE_BY_ID[r.source].short) + link('data-open-game', r.game, 'Jogo: ' + GAMES.find(x => x.id === r.game).title) + '</div></article>';
  }).join('');
  const cnt = $('#readingCount'); if (cnt) cnt.textContent = list.length === 0 ? 'Nenhuma leitura encontrada.' : list.length + ' de ' + READINGS.length + ' leituras';
}

/* ==========================================================================
   BLOCO 5 — Jogos (7 mecânicas), pontuação e inicialização
   ========================================================================== */
let activeGame = null;
let S = null;
let timerHandle = null;
const stageEl = () => $('#gameStage');

function stopTimers() { if (timerHandle) { clearInterval(timerHandle); timerHandle = null; } }

/* ---------- pontuação ---------- */
function scoreStrip() {
  return '<div class="game-score-strip" role="group" aria-label="Pontuação">' +
    '<div class="score-item"><span class="score-label">PONTOS</span><span class="score-value" id="scPoints">' + state.points + '</span></div>' +
    '<div class="score-item"><span class="score-label">SEQUÊNCIA</span><span class="score-value" id="scStreak">' + state.streak + '</span></div>' +
    '<div class="score-item"><span class="score-label">RECORDE</span><span class="score-value" id="scBest">' + state.best + '</span></div></div>';
}
function refreshScore(pulse) {
  const map = { scPoints: state.points, scStreak: state.streak, scBest: state.best };
  Object.keys(map).forEach(id => {
    const el = document.getElementById(id); if (!el) return;
    const changed = el.textContent !== String(map[id]);
    el.textContent = map[id];
    if (pulse && changed && !reduceMotion()) { el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse'); }
  });
}
/* +100 por acerto; bônus de sequência (sequência × 20) a partir do 2º acerto seguido; erro zera a sequência. */
function award(ok) {
  let gain = 0;
  if (ok) {
    state.streak += 1;
    gain = 100 + (state.streak >= 2 ? state.streak * 20 : 0);
    state.points += gain;
    if (state.streak > state.best) state.best = state.streak;
  } else { state.streak = 0; }
  saveState(); refreshScore(true);
  return gain;
}
function starsHTML(n) {
  let h = '';
  for (let i = 1; i <= 3; i++) h += i <= n ? '★' : '<span class="empty">☆</span>';
  return '<div class="stars" aria-label="' + n + ' de 3 estrelas">' + h + '</div>';
}
const starsFromRatio = r => r >= 0.85 ? 3 : r >= 0.6 ? 2 : r >= 0.3 ? 1 : 0;
function starsText(n) { return n > 0 ? '★'.repeat(n) + '☆'.repeat(3 - n) : '☆☆☆'; }

function completeGame(id, stars) {
  if (stars >= 1 && stars > (state.done[id] || 0)) { state.done[id] = stars; saveState(); }
  renderGameMenu(); updateProgress();
}
function updateProgress() {
  const n = Object.keys(state.done).filter(k => state.done[k] >= 1 && GAMES.some(g => g.id === k)).length;
  const c = $('#gamesCompleted'), p = $('#gamesProgress');
  if (c) c.textContent = n;
  if (p) p.style.width = Math.round((n / GAMES.length) * 100) + '%';
}

/* ---------- telas comuns ---------- */
function introHTML(g) {
  return scoreStrip() +
    '<div class="game-scenario"><p><b>Contexto.</b> ' + esc(g.intro.scenario) + '</p></div>' +
    '<p class="game-prompt">Objetivo: ' + esc(g.intro.goal) + '</p>' +
    '<p style="margin:0;color:var(--muted);font-size:.88rem">' + esc(g.intro.how) + '</p>' +
    '<div class="game-actions"><button type="button" class="button button-primary" data-act="start" data-focus>Começar ↗</button></div>';
}
function resultHTML(g, o) {
  const next = GAMES[(GAMES.indexOf(g) + 1) % GAMES.length];
  return scoreStrip() +
    '<div class="game-result" role="status" tabindex="-1" data-focus><h3>' + esc(o.title) + '</h3>' + starsHTML(o.stars) + '<div class="score">' + esc(o.line) + '</div><p>' + esc(o.text) + '</p></div>' +
    (o.review || '') +
    '<h3 style="font-family:var(--font-ui);font-size:var(--fs-micro);letter-spacing:.14em;color:var(--muted);text-transform:uppercase;margin:.4rem 0 0">Conceitos praticados</h3>' +
    '<div class="link-row">' + (o.concepts || g.concepts).map(c => '<a href="#" data-concept="' + c + '">' + esc(CONCEPT_BY_ID[c].title) + '</a>').join('') + '</div>' +
    '<div class="game-actions">' + (o.extra || '') + '<button type="button" class="button button-primary" data-act="restart">Tentar novamente</button><button type="button" class="button button-outline" data-open-game="' + next.id + '">Próxima investigação →</button></div>';
}
function paint(html) {
  const st = stageEl(); if (!st) return;
  st.innerHTML = html;
  const f = st.querySelector('[data-focus]');
  if (f) { if (!f.hasAttribute('tabindex') && f.tagName !== 'BUTTON') f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); }
}
function feedbackBox(kind, title, paras) {
  return '<div class="feedback ' + kind + '" role="status"><b>' + title + '</b>' + paras.map(p => '<p>' + p + '</p>').join('') + '</div>';
}

/* ---------- motor de perguntas (jogos 2, 3, 4 e 7) ---------- */
function engineStart(g) {
  S = { items: g.build(), i: 0, picks: [], hits: 0, answered: false };
  engineRender(g);
}
function engineRender(g) {
  const it = S.items[S.i], n = S.items.length;
  let prog;
  if (g.progress === 'bar') prog = '<div class="game-progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + S.i + '" aria-label="Progresso"><span style="width:' + Math.round((S.i / n) * 100) + '%"></span></div>';
  else prog = '<div class="game-progress" aria-label="Etapa ' + (S.i + 1) + ' de ' + n + '">' + S.items.map((_, k) => '<span class="' + (k < S.i ? 'done' : k === S.i ? 'current' : '') + '"></span>').join('') + '</div>';
  const label = (g.unitLabel || 'QUESTÃO') + ' ' + nn(S.i + 1) + ' / ' + nn(n) + (it.stage ? ' · ' + it.stage.toUpperCase() : '');
  let sc = '';
  if (it.quote) sc = '<div class="game-scenario"><p><i>“' + esc(it.quote) + '”</i></p><p style="margin-top:.5rem;font-family:var(--font-ui);font-size:var(--fs-micro);letter-spacing:.08em;color:var(--muted)">' + esc(it.srcLabel) + '</p></div>';
  else if (it.scenario) sc = '<div class="game-scenario"><p>' + (it.asClaim ? '<i>“' + esc(it.scenario) + '”</i>' : esc(it.scenario)) + '</p></div>';
  paint(scoreStrip() + '<p class="eyebrow" style="margin:0">' + esc(label) + '</p>' + prog + sc +
    '<p class="game-prompt" id="qPrompt">' + esc(it.prompt) + '</p>' +
    '<div class="choice-list" role="group" aria-labelledby="qPrompt">' + it.options.map((o, k) => '<button type="button" class="choice" data-act="choose" data-k="' + k + '">' + esc(o.t) + '</button>').join('') + '</div>' +
    '<div id="engineFb" aria-live="polite"></div>');
  S.answered = false;
}
function engineChoose(g, k) {
  if (S.answered) return;
  S.answered = true;
  const it = S.items[S.i], ok = !!it.options[k].ok;
  const gain = award(ok);
  if (ok) S.hits++;
  S.picks.push({ k, ok });
  const btns = $$('.choice', stageEl());
  btns.forEach((b, j) => { b.disabled = true; if (it.options[j].ok) b.classList.add('correct'); else if (j === k) b.classList.add('wrong'); });
  const last = S.i === S.items.length - 1;
  const fb = ok
    ? feedbackBox('ok', 'Consistente · +' + gain + ' pontos' + (state.streak >= 2 ? ' · sequência ' + state.streak : ''), [esc(it.expl)])
    : feedbackBox('err', 'Ainda não', ['A alternativa consistente é: <strong>' + esc(it.options.find(o => o.ok).t) + '</strong>', esc(it.expl)]);
  $('#engineFb').innerHTML = fb + '<div class="game-actions"><button type="button" class="button button-primary" data-act="next" data-nextbtn>' + (last ? 'Ver resultado ↗' : (g.progress === 'bar' ? 'Próxima questão →' : 'Próxima etapa →')) + '</button></div>';
  const nb = $('[data-nextbtn]', stageEl()); if (nb) nb.focus({ preventScroll: false });
}
function engineNext(g) {
  if (S.i < S.items.length - 1) { S.i++; engineRender(g); const p = $('#qPrompt'); if (p) { p.setAttribute('tabindex', '-1'); p.focus({ preventScroll: true }); } }
  else engineFinish(g);
}
function engineFinish(g) {
  const n = S.items.length, stars = starsFromRatio(S.hits / n);
  const misses = S.items.map((it, i) => ({ it, p: S.picks[i], i })).filter(x => x.p && !x.p.ok);
  const review = misses.length
    ? '<div>' + misses.map(m => feedbackBox('err', 'Revisão · ' + (m.it.stage || (g.unitLabel || 'Questão') + ' ' + nn(m.i + 1)), [
        '<strong>Sua resposta:</strong> ' + esc(m.it.options[m.p.k].t),
        '<strong>Resposta consistente:</strong> ' + esc(m.it.options.find(o => o.ok).t),
        esc(m.it.expl)])).join('') + '</div>'
    : feedbackBox('ok', 'Revisão', ['Sem erros para rever. Experimente outra investigação ou refaça esta.']);
  completeGame(g.id, stars);
  paint(resultHTML(g, { title: g.resultTitle, stars, line: S.hits + ' / ' + n + ' consistentes', text: g.resultText(S.hits, n), review }));
}
function engineHandle(g, act, el) {
  if (act === 'choose') engineChoose(g, parseInt(el.dataset.k, 10));
  else if (act === 'next') engineNext(g);
}
const optsFrom = (arr, correct, doShuffle) => { const o = arr.map((t, i) => ({ t, ok: i === correct })); return doShuffle ? shuffle(o) : o; };

/* ---------- Jogo 1: Laboratório do historiador ---------- */
function labStart() {
  S = { phase: 'select', picks: [], res: null, interp: shuffle(LAB.interp), answered: false, score: 0 };
  labRenderSelect();
}
function labRenderSelect() {
  paint(scoreStrip() + '<div class="game-scenario"><p><b>Problema.</b> ' + esc(LAB.problem) + '</p><p style="margin-top:.4rem;color:var(--muted);font-size:.85rem">' + esc(LAB.note) + '</p></div>' +
    '<p class="game-prompt" id="labPrompt">Fase 1 · Selecione até 4 evidências relevantes para uma análise materialista.</p>' +
    '<p class="result-count" id="labCount" aria-live="polite">0 de 4 selecionadas</p>' +
    '<div class="evidence-grid" role="group" aria-labelledby="labPrompt">' + shuffle(LAB.evidences).map(e => '<button type="button" class="evidence" data-act="pick" data-id="' + e.id + '" aria-pressed="false"><strong>' + esc(e.kind) + '</strong><span>' + esc(e.text) + '</span></button>').join('') + '</div>' +
    '<div class="game-actions"><button type="button" class="button button-primary" id="labConfirm" data-act="confirm" disabled>Confirmar seleção ↗</button></div>');
}
function labPick(el) {
  const id = el.dataset.id, i = S.picks.indexOf(id);
  if (i >= 0) S.picks.splice(i, 1);
  else if (S.picks.length < 4) S.picks.push(id);
  else { announce('Limite de 4 evidências. Desmarque uma para trocar.'); return; }
  el.classList.toggle('selected', S.picks.indexOf(id) >= 0);
  el.setAttribute('aria-pressed', String(S.picks.indexOf(id) >= 0));
  $('#labCount').textContent = S.picks.length + ' de 4 selecionadas';
  $('#labConfirm').disabled = S.picks.length === 0;
}
function labConfirm() {
  const ev = LAB.evidences, picked = ev.filter(e => S.picks.indexOf(e.id) >= 0);
  S.relPicked = picked.filter(e => e.r === 'rel').length;
  S.irrPicked = picked.filter(e => e.r === 'irr').length;
  picked.forEach(e => { if (e.r === 'rel') award(true); else if (e.r === 'irr') award(false); });
  S.phase = 'interp';
  const mark = e => { const p = S.picks.indexOf(e.id) >= 0; return p ? (e.r === 'rel' ? 'correct' : e.r === 'irr' ? 'wrong' : 'selected') : ''; };
  const tag = e => { const p = S.picks.indexOf(e.id) >= 0; return (p ? 'SELECIONADA · ' : (e.r === 'rel' ? 'NÃO SELECIONADA · ' : '')) + { rel: 'RELEVANTE', par: 'PARCIAL', irr: 'IRRELEVANTE' }[e.r]; };
  paint(scoreStrip() +
    '<p class="game-prompt" tabindex="-1" data-focus>Fase 2 · Feedback por evidência</p>' +
    '<div class="evidence-grid">' + ev.map(e => '<div class="evidence ' + mark(e) + '"><strong>' + esc(tag(e)) + ' · ' + esc(e.kind) + '</strong><span>' + esc(e.text) + '</span><small>' + esc(e.fb) + '</small></div>').join('') + '</div>' +
    '<p class="game-prompt" id="ipr">Agora escolha a interpretação mais consistente com o conjunto de evidências relevantes.</p>' +
    '<div class="choice-list" role="group" aria-labelledby="ipr">' + S.interp.map((o, k) => '<button type="button" class="choice" data-act="interp" data-k="' + k + '">' + esc(o.t) + '</button>').join('') + '</div><div id="labFb" aria-live="polite"></div>');
}
function labInterp(k) {
  if (S.answered) return; S.answered = true;
  const o = S.interp[k], ok = !!o.ok;
  S.interpOK = ok; const gain = award(ok);
  $$('.choice', stageEl()).forEach((b, j) => { b.disabled = true; if (S.interp[j].ok) b.classList.add('correct'); else if (j === k) b.classList.add('wrong'); });
  $('#labFb').innerHTML = (ok ? feedbackBox('ok', 'Consistente · +' + gain + ' pontos', [esc(LAB.model)]) : feedbackBox('err', 'Ainda não', [esc(o.why), '<strong>Modelo de interpretação.</strong> ' + esc(LAB.model.replace('Modelo de interpretação: ', ''))])) +
    '<div class="game-actions"><button type="button" class="button button-primary" data-act="finish" data-nextbtn>Ver resultado ↗</button></div>';
  const nb = $('[data-nextbtn]', stageEl()); if (nb) nb.focus();
}
function labFinish(g) {
  const hits = Math.max(0, S.relPicked + (S.interpOK ? 1 : 0) - S.irrPicked), stars = starsFromRatio(hits / 5);
  const missed = LAB.evidences.filter(e => e.r === 'rel' && S.picks.indexOf(e.id) < 0);
  const review = (missed.length || S.irrPicked) ? feedbackBox('info', 'Revisão', [
    missed.length ? 'Evidências relevantes que ficaram de fora: ' + missed.map(e => esc(e.kind.toLowerCase())).join('; ') + '.' : 'Você incluiu todas as evidências relevantes.',
    S.irrPicked ? 'Evidências irrelevantes selecionadas: ' + S.irrPicked + '. Pergunte-se sempre: esta fonte responde ao problema formulado?' : 'Nenhuma evidência irrelevante selecionada.']) : feedbackBox('ok', 'Revisão', ['Seleção e interpretação consistentes.']);
  completeGame(g.id, stars);
  paint(resultHTML(g, { title: 'Laboratório concluído', stars, line: hits + ' / 5 decisões consistentes', text: 'O trabalho do historiador combina seleção criteriosa de evidências e interpretação que explique o conjunto.', review }));
}
function labHandle(g, act, el) {
  if (act === 'pick') labPick(el);
  else if (act === 'confirm') labConfirm();
  else if (act === 'interp') labInterp(parseInt(el.dataset.k, 10));
  else if (act === 'finish') labFinish(g);
}

/* ---------- Jogo 5: Jogo da memória ---------- */
function memStart() {
  stopTimers();
  const pairs = sample(CONCEPTS, 6);
  const cards = shuffle(pairs.flatMap(c => [{ pid: c.id, t: c.title, kind: 'Conceito' }, { pid: c.id, t: c.mem, kind: 'Definição' }]));
  S = { cards, open: [], matched: 0, moves: 0, lock: false, secs: 0, timerOn: false, started: false, done: false, pairs };
  paint(scoreStrip() +
    '<p class="game-prompt" tabindex="-1" data-focus>Vire duas cartas por vez: combine cada conceito com sua definição curta.</p>' +
    '<div class="game-actions" style="align-items:center;margin-top:0;font-family:var(--font-ui);font-size:.85rem"><span>Jogadas: <b id="memMoves">0</b></span><span>Pares: <b id="memPairs">0</b>/6</span><span id="memTimeWrap" hidden>Tempo: <b id="memTime">0:00</b></span><label style="display:inline-flex;gap:.4rem;align-items:center"><input type="checkbox" id="memTimerToggle" data-act="timer"> Cronômetro</label></div>' +
    '<div class="memory-grid" role="group" aria-label="Cartas da memória">' + cards.map((c, i) =>
      '<button type="button" class="memory-card" data-act="flip" data-i="' + i + '" style="animation-delay:' + (i * 45) + 'ms" aria-label="Carta ' + (i + 1) + ', virada para baixo"><span class="memory-card-inner"><span class="memory-card-front" aria-hidden="true">?</span><span class="memory-card-back">' + esc(c.t) + '</span></span></button>').join('') + '</div>');
}
function fmtTime(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function memTimerToggle(on) {
  S.timerOn = on;
  const w = $('#memTimeWrap'); if (w) w.hidden = !on;
  stopTimers();
  if (on) timerHandle = setInterval(() => { if (S.started && !S.done) { S.secs++; const t = $('#memTime'); if (t) t.textContent = fmtTime(S.secs); } }, 1000);
}
function memFlip(el) {
  if (S.lock || S.done) return;
  const i = parseInt(el.dataset.i, 10);
  if (el.classList.contains('flipped') || el.classList.contains('matched')) return;
  S.started = true;
  el.classList.add('flipped'); el.setAttribute('aria-label', 'Carta ' + (i + 1) + ': ' + S.cards[i].kind + ', ' + S.cards[i].t);
  S.open.push(i);
  if (S.open.length < 2) return;
  S.moves++; $('#memMoves').textContent = S.moves;
  const [a, b] = S.open, ca = S.cards[a], cb = S.cards[b];
  const bA = $('[data-i="' + a + '"]', stageEl()), bB = $('[data-i="' + b + '"]', stageEl());
  if (ca.pid === cb.pid) {
    [bA, bB].forEach(x => { x.classList.remove('flipped'); x.classList.add('matched'); });
    S.matched++; S.open = []; $('#memPairs').textContent = S.matched;
    award(true); announce('Par encontrado: ' + CONCEPT_BY_ID[ca.pid].title);
    if (S.matched === 6) memFinish();
  } else {
    S.lock = true; award(false); announce('Não formam par.');
    setTimeout(() => {
      [bA, bB].forEach((x, n) => { x.classList.remove('flipped'); const idx = n === 0 ? a : b; x.setAttribute('aria-label', 'Carta ' + (idx + 1) + ', virada para baixo'); });
      S.open = []; S.lock = false;
    }, reduceMotion() ? 500 : 950);
  }
}
function memFinish() {
  S.done = true; stopTimers();
  const g = GAMES.find(x => x.id === 'memoria'), stars = S.moves <= 10 ? 3 : S.moves <= 15 ? 2 : 1;
  completeGame(g.id, stars);
  setTimeout(() => paint(resultHTML(g, { title: 'Todos os pares encontrados', stars, line: S.moves + ' jogadas' + (S.timerOn ? ' · ' + fmtTime(S.secs) : ''), text: '3 estrelas com até 10 jogadas; 2 com até 15; 1 acima disso. Os conceitos desta rodada estão abaixo, para revisão.', concepts: S.pairs.map(c => c.id) })), reduceMotion() ? 200 : 800);
}
function memHandle(g, act, el) {
  if (act === 'flip') memFlip(el);
}

/* ---------- Jogo 6: Flashcards de conceitos ---------- */
function flashStart(review) {
  const deck = review && Array.isArray(review) ? review : sample(CONCEPTS, 8);
  S = { deck, i: 0, revealed: false, known: [], unknown: [], isReview: !!(review && Array.isArray(review)) };
  flashRender();
}
function flashRender() {
  const c = S.deck[S.i], n = S.deck.length;
  S.revealed = false;
  paint(scoreStrip() +
    '<p class="eyebrow" style="margin:0">CARTÃO ' + nn(S.i + 1) + ' / ' + nn(n) + (S.isReview ? ' · REVISÃO' : '') + '</p>' +
    '<div class="game-progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + S.i + '" aria-label="Progresso dos cartões"><span style="width:' + Math.round((S.i / n) * 100) + '%"></span></div>' +
    '<div class="flashcard-container"><div class="flashcard" id="fc" role="button" tabindex="0" aria-pressed="false" data-act="reveal" aria-label="Cartão: ' + esc(c.title) + '. Pense na definição e pressione Enter ou Espaço para virar." data-focus>' +
      '<div class="flashcard-face flashcard-front"><span class="eyebrow">CONCEITO</span><h3 style="font-size:1.8rem;margin:.5rem 0">' + esc(c.title) + '</h3><p style="margin:0;opacity:.9">Pense na definição antes de virar.</p></div>' +
      '<div class="flashcard-face flashcard-back"><span class="eyebrow">DEFINIÇÃO</span><p style="margin:.6rem 0 0;font-size:1.05rem">' + esc(c.def) + '</p></div></div></div>' +
    '<div id="fcActions" aria-live="polite"></div>');
}
function flashReveal() {
  if (S.revealed) return;
  S.revealed = true;
  const fc = $('#fc'); fc.classList.add('revealed'); fc.setAttribute('aria-pressed', 'true');
  announce('Definição: ' + S.deck[S.i].def);
  $('#fcActions').innerHTML = '<p style="margin:0 0 .5rem;font-family:var(--font-ui);font-size:.85rem;color:var(--muted)">Autoavaliação: você sabia a definição?</p><div class="game-actions"><button type="button" class="button button-primary" data-act="know" data-nextbtn>Sabia ✓</button><button type="button" class="button button-outline" data-act="dunno">Não sabia ✗</button></div>';
  const nb = $('[data-nextbtn]', stageEl()); if (nb) nb.focus({ preventScroll: true });
}
function flashAnswer(knew) {
  const c = S.deck[S.i];
  (knew ? S.known : S.unknown).push(c);
  award(knew);
  if (S.i < S.deck.length - 1) { S.i++; flashRender(); } else flashFinish();
}
function flashFinish() {
  const g = GAMES.find(x => x.id === 'flash'), n = S.deck.length, k = S.known.length, ratio = k / n, stars = Math.max(1, starsFromRatio(ratio));
  if (!S.isReview) completeGame(g.id, stars);
  const pct = Math.round(ratio * 100);
  const sug = S.unknown.length
    ? feedbackBox('info', 'Sugestão de repetição', ['Revise estes conceitos antes de uma nova rodada: ' + S.unknown.map(c => '<strong>' + esc(c.title) + '</strong>').join(', ') + '.'])
    : feedbackBox('ok', 'Sugestão de repetição', ['Você marcou todos como sabidos. Tente explicá-los com um exemplo histórico próprio.']);
  const extra = S.unknown.length ? '<button type="button" class="button button-outline" data-act="reviewMissed">Repetir só os que não sabia</button>' : '';
  paint(resultHTML(g, { title: S.isReview ? 'Revisão concluída' : 'Rodada concluída', stars, line: k + ' / ' + n + ' · domínio ' + pct + '%', text: 'A autoavaliação honesta é parte do estudo: marque “não sabia” sem receio, pois isso orienta a próxima revisão.', review: sug, concepts: S.deck.map(c => c.id), extra }));
  S.lastUnknown = S.unknown.slice();
}

/* ---------- definição dos 7 jogos ---------- */
const GAMES = [
  { id: 'lab', short: 'Laboratório do historiador', title: 'Laboratório do historiador', type: 'LABORATÓRIO', concepts: ['materialismo', 'relacoes', 'totalidade', 'mediacao'],
    intro: { scenario: 'Você é pesquisador(a) diante de um dossiê sobre a jornada de trabalho numa cidade têxtil inglesa do século XIX.', goal: 'selecionar até 4 evidências relevantes e escolher a interpretação mais consistente com elas.', how: 'Cada evidência recebe feedback (relevante, parcial ou irrelevante). Ao final, você vê um modelo de interpretação.' },
    start: labStart, handle: function (act, el) { labHandle(this, act, el); } },
  { id: 'processo', short: 'Investigação de um processo', title: 'Investigação de um processo histórico', type: 'PERCURSO', progress: 'steps', unitLabel: 'ETAPA', concepts: ['classe', 'luta', 'mediacao', 'estado'],
    intro: { scenario: 'O golpe de Luís Bonaparte, em dezembro de 1851, é o caso que Marx analisa em O 18 de Brumário.', goal: 'percorrer 5 etapas de uma investigação, decidindo como explicar a conjuntura.', how: 'Cada decisão tem feedback imediato; a síntese final reúne as etapas.' },
    build: () => PROCESSO.map(p => ({ stage: p.stage, scenario: p.scenario, prompt: p.prompt, options: optsFrom(p.options, p.correct, true), expl: p.expl })),
    resultTitle: 'Investigação concluída', resultText: (h, n) => h === n ? 'Sua síntese integra grupos sociais, mediações e tradições, evitando o personalismo e o economicismo.' : 'Reveja as etapas marcadas: o caminho consistente reconstrói relações sociais e mediações em vez de atribuir tudo a um fator.',
    start: function () { engineStart(this); }, handle: function (a, e) { engineHandle(this, a, e); } },
  { id: 'erros', short: 'Desafio de interpretação', title: 'Desafio de interpretação', type: 'CLASSIFICAÇÃO', progress: 'steps', unitLabel: 'AFIRMAÇÃO', concepts: ['historicidade', 'mediacao', 'forcas', 'basesuper'],
    intro: { scenario: 'Seis afirmações curtas aparecem em trabalhos de estudantes. Cada uma contém um erro típico de interpretação.', goal: 'identificar a categoria do erro em cada afirmação.', how: 'As categorias são: idealismo simplificador, economicismo, determinismo, anacronismo e ausência de mediação.' },
    build: () => ERROS.map(e => ({ scenario: e.s, asClaim: true, prompt: 'Que tipo de erro de interpretação a afirmação contém?', options: ERROS_CATS.map((c, i) => ({ t: c, ok: i === e.c })), expl: e.expl })),
    resultTitle: 'Desafio concluído', resultText: (h, n) => h === n ? 'Você reconheceu todos os erros típicos. Procure-os também em suas próprias leituras.' : 'Os erros se confundem com frequência. Releia as explicações marcadas e as fichas indicadas.',
    start: function () { engineStart(this); }, handle: function (a, e) { engineHandle(this, a, e); } },
  { id: 'leitura', short: 'Leitura dos autores', title: 'Desafio de leitura dos autores', type: 'LEITURA', progress: 'steps', unitLabel: 'PASSAGEM', concepts: ['materialismo', 'ideologia', 'trabalho', 'historicidade'],
    intro: { scenario: 'Seis passagens do texto da disciplina — cinco de Marx e Engels e uma de Hobsbawm — pedem leitura cuidadosa.', goal: 'escolher a leitura mais consistente com cada passagem.', how: 'O feedback explica o que a leitura mais cuidadosa preserva e o que as outras deformam.' },
    build: () => LEITURA.map(l => ({ quote: l.quote, srcLabel: l.src, prompt: l.prompt, options: optsFrom(l.options, l.correct, true), expl: l.expl })),
    resultTitle: 'Leitura concluída', resultText: (h, n) => h === n ? 'Suas leituras se mantiveram fiéis às passagens, sem esquematizá-las.' : 'Releia as passagens marcadas e compare cada alternativa com o que o texto de fato afirma.',
    start: function () { engineStart(this); }, handle: function (a, e) { engineHandle(this, a, e); } },
  { id: 'memoria', short: 'Jogo da memória', title: 'Jogo da memória', type: 'MEMÓRIA', concepts: ['materialismo', 'historicidade', 'relacoes'],
    intro: { scenario: 'Doze cartas escondem seis pares formados por um conceito e sua definição curta.', goal: 'encontrar todos os pares com o menor número de jogadas.', how: 'Vire duas cartas por vez. Até 10 jogadas: 3 estrelas; até 15: 2; acima: 1. O cronômetro é opcional.' },
    start: memStart, handle: function (act, el) { memHandle(this, act, el); } },
  { id: 'flash', short: 'Flashcards de conceitos', title: 'Flashcards de conceitos', type: 'FLASHCARDS', concepts: ['praxis', 'trabalho', 'modo'],
    intro: { scenario: 'Oito cartões sorteados apresentam conceitos do portal.', goal: 'recordar a definição antes de virar o cartão e avaliar honestamente o próprio domínio.', how: 'Pense na definição, vire o cartão e marque “Sabia” ou “Não sabia”. No fim, veja o relatório e uma sugestão de repetição.' },
    start: function () { flashStart(); }, handle: function (act, el) {
      if (act === 'reveal') flashReveal();
      else if (act === 'know') flashAnswer(true);
      else if (act === 'dunno') flashAnswer(false);
      else if (act === 'reviewMissed') flashStart(S.lastUnknown && S.lastUnknown.length ? S.lastUnknown : undefined);
    } },
  { id: 'quiz', short: 'Quiz rápido', title: 'Quiz rápido', type: 'QUIZ', progress: 'bar', unitLabel: 'QUESTÃO', concepts: ['dialetica', 'contradicao', 'basesuper', 'modo'],
    intro: { scenario: 'Oito questões sorteadas de um banco de doze cobrem as definições centrais do portal.', goal: 'responder com atenção às definições e aos argumentos dos textos.', how: 'Há feedback explicativo após cada resposta e estrelas ao final.' },
    build: () => sample(QUIZ_BANK, 8).map(q => ({ prompt: q.prompt, options: optsFrom(q.options, q.correct, true), expl: q.expl })),
    resultTitle: 'Quiz concluído', resultText: (h, n) => h >= 7 ? 'Domínio sólido das definições centrais.' : 'Reveja as fichas dos conceitos indicados e tente novamente: o banco tem outras questões.',
    start: function () { engineStart(this); }, handle: function (a, e) { engineHandle(this, a, e); } }
];

/* ---------- menu e seleção de jogos ---------- */
function renderGameMenu() {
  const m = $('#gameMenu'); if (!m) return;
  m.innerHTML = GAMES.map((g, i) => {
    const st = state.done[g.id] || 0;
    return '<button type="button" data-open-game="' + g.id + '" class="' + (activeGame && activeGame.id === g.id ? 'active' : '') + '"' + (activeGame && activeGame.id === g.id ? ' aria-current="true"' : '') + '>' + nn(i + 1) + ' · ' + esc(g.short) + '<small>' + esc(g.type) + ' · ' + (st ? starsText(st) : 'NÃO CONCLUÍDO') + '</small></button>';
  }).join('');
}
function selectGame(id) {
  const g = GAMES.find(x => x.id === id) || GAMES[0];
  stopTimers();
  activeGame = g; S = null;
  const idx = GAMES.indexOf(g);
  const eb = $('#gameEyebrow'), tt = $('#gameTitle'), ty = $('#gameType');
  if (eb) eb.textContent = 'INVESTIGAÇÃO ' + nn(idx + 1) + ' / ' + nn(GAMES.length);
  if (tt) tt.textContent = g.title;
  if (ty) ty.textContent = g.type;
  renderGameMenu();
  paint(introHTML(g));
}
function initGames() {
  const st = stageEl();
  if (st) {
    st.addEventListener('click', e => {
      const el = e.target.closest('[data-act]'); if (!el || !activeGame || el.tagName === 'INPUT') return;
      const act = el.dataset.act;
      if (act === 'start' || act === 'restart') { activeGame.start(); return; }
      activeGame.handle(act, el);
    });
    st.addEventListener('change', e => { if (e.target && e.target.id === 'memTimerToggle' && S) memTimerToggle(e.target.checked); });
    st.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-act="reveal"]')) { e.preventDefault(); activeGame.handle('reveal', e.target); }
    });
  }
  const rb = $('#resetProgress');
  if (rb) rb.addEventListener('click', () => {
    if (!window.confirm('Reiniciar atividades concluídas, pontos, sequência e recorde? Tema e tamanho da fonte serão mantidos.')) return;
    state.done = {}; state.points = 0; state.streak = 0; state.best = 0;
    [KEYS.done, KEYS.points, KEYS.streak, KEYS.best].forEach(k => LS.del(k));
    stopTimers(); updateProgress(); selectGame(activeGame ? activeGame.id : GAMES[0].id); announce('Progresso reiniciado.');
  });
  selectGame(GAMES[0].id);
  updateProgress();
}
function initReadings() {
  const s = $('#readingSearch'); if (s) s.addEventListener('input', renderReadings);
  renderReadings();
}

/* ---------- inicialização ---------- */
function boot() {
  initChrome();
  renderAuthors();
  renderTimeline('homeTimeline', 'homeTimelineDetail', TIMELINE_HOME);
  renderTimeline('marxTimeline', 'marxTimelineDetail', TIMELINE_MARX);
  initConcepts();
  initSources();
  initReadings();
  initGames();
  const first = (location.hash || '#inicio').slice(1);
  showPage(PAGES.indexOf(first) >= 0 ? first : 'inicio', false, false);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

})();
