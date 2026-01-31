console.log("DM_shield.js carregou");

let _texto = `  
AÇÕES PADRÃO

Sua ação padrão normalmente representa a coisa mais importante que você vai fazer em seu turno.



AGREDIR. Você faz um ataque com uma arma corpo a corpo ou à distância. Com uma arma corpo a corpo, você pode atacar qualquer inimigo dentro de 1,5m (adjacente no mapa).
Você pode substituir um ataque corpo a corpo por uma manobra de combate (veja abaixo).

Com uma arma de ataque à distância, você pode atacar qualquer inimigo que consiga ver e que esteja no alcance da arma (ou até o dobro do alcance, sofrendo uma penalidade de -5).



Atirando em Combate Corpo a Corpo.

Quando faz um ataque à distância contra um ser em combate corpo a corpo, você sofre -5 no teste de ataque.
Um ser está em combate corpo a corpo se estiver a 1,5m (adjacente) de qualquer inimigo (incluindo você).



MANOBRA DE COMBATE.

Uma manobra é um ataque corpo a corpo para fazer algo diferente de causar dano - como arrancar a arma do oponente ou empurrá-lo para um abismo.
Não é possível fazer manobras de combate com ataques à distância.
Faça um teste de manobra (um teste de ataque corpo a corpo) oposto com o ser. Mesmo que ele esteja usando uma arma de ataque à distância, deve fazer o teste usando seu bônus de Luta.
Em caso de empate, outro teste deve ser feito. Em geral, você pode usar qualquer arma corpo a corpo para fazer manobras de combate.
Estas são as manobras que você pode fazer.



AGARRAR. Você usa uma mão para segurar um ser (por seu braço, sua roupa etc.). Um ser agarrado fica desprevenido e imóvel, sofre -2 nos testes de ataque e só pode atacar com armas leves.
Ele pode se soltar com uma ação padrão, vencendo um teste de manobra oposto. Enquanto agarra um ser, você fica com uma mão ocupada e move-se metade do deslocamento normal (mas arrastando o ser que estiver agarrando).
Você pode soltá-lo com uma ação livre. Você pode atacar um ser agarrado com sua mão livre. Se preferir, pode substituir um ataque por um teste de manobra contra o ser.
Se vencer, causa dano de impacto igual a um ataque desarmado. Isso significa que você está esmagando ou sufocando o inimigo.

Só é possível agarrar com um ataque desarmado. Um personagem fazendo um ataque à distância contra um alvo envolvido na manobra agarrar tem 50% de chance de mirar no alvo errado!



DERRUBAR. Você deixa o alvo caído. Esta queda normalmente não causa dano. Se você vencer o teste oposto por 5 pontos ou mais,
derruba o oponente com tanta força que também o empurra um quadrado em uma direção a sua escolha. Se isso o jogar além de um parapeito ou precipício,
ele pode fazer um teste de Reflexos (DT 20) para se agarrar numa beirada.



DESARMAR. Você derruba um item que o ser esteja segurando. Normalmente o item cai no mesmo lugar em que o alvo está (a menos que o alvo esteja voando, sobre uma ponte etc.).
Se você vencer o teste oposto por 5 pontos ou mais, derruba o item com tanta força que também o empurra um quadrado em uma direção a sua escolha.



EMPURRAR. Você empurra o ser 1,5m. Para cada 5 pontos de diferença entre os testes, você empurra o alvo mais 1,5m.
Você pode gastar uma ação de movimento para avançar junto com o ser (até o limite do seu deslocamento).



QUEBRAR. Você atinge um item que o ser esteja segurando. Veja adiante em "Quebrando Objetos".

Tentar quebrar ou destruir um objeto desde uma porta fechada até uma arma empunhada por um inimigo é similar a atacar um ser.
Para objetos soltos, faça um ataque contra a Defesa do objeto, definida por sua categoria de tamanho.
Se o objeto estiver em movimento, recebe +5 na Defesa. Para um objeto carregado por outro ser, veja a manobra quebrar.
Se você acerta o ataque, causa dano normal. Entretanto, objetos normalmente tem resistência a dano, dependendo de seu material.
Um objeto reduzido a 0 PV está quebrado, e não pode ser usado até ser consertado.



QUEBRANDO OBJETOS


Objetos minúsculos
defesa 15
PV 1-4

Objetos pequenos
defesa 12
PV 5-8

Objetos médios
defesa 10
PV 10-15

Objetos grandes
defesa 8
PV 20-50

Objetos enormes
defesa 5
PV 100-500

Objetos colossais
defesa 0
PV 600-1000

RD
material qualquer 0
madeira 5
ferro 10
muito resistente 20

lendário +15
heróico +25
para encantamento +10



QUEBRANDO ITENS E ARMAS


Arma leve de madeira
RD 5 PV 2

Arma de uma mão de madeira
RD 5 PV 5

Arma de duas mãos de madeira
RD 5 PV 10


Arma leve de metal
RD 10 PV 5

Arma de uma mão de metal
RD 10 PV 10

Arma de duas mãos de metal
RD 10 PV 20





ATROPELAR. Você usa uma ação padrão durante um movimento para avançar pelo espaço ocupado por um ser (normalmente, você não pode fazer uma ação padrão durante um movimentos isto é uma exceção).
O ser pode lhe dar passagem ou resistir. Se der passagem, você avança pelo espaço dele: nenhum teste é necessário.
Se resistir, faça um teste de manobra oposto; se você vencer, deixa o ser caído e continua seu avanço.
Se o alvo vencer, continua de pé e impede seu avanço. Atropelar é uma ação livre se tentada durante uma investida.
  


CONJURAR UM RITUAL. A maioria dos rituais exige uma ação padrão para ser executado.
  


FINTAR. Faça um teste de Enganação oposto ao teste de Reflexos de um ser em alcance curto. Se você passar, ele fica desprevenido contra seu próximo ataque, mas apenas até o fim de seu próximo turno.



PREPARAR. Você prepara uma ação (padrão, de movimento ou livre) para realizar após seu turno, mas antes de seu turno na próxima rodada.
Diga a ação que vai fazer e em quais circunstâncias (por exemplo, "disparar minha pistola no primeiro serque passar pela porta").
A qualquer momento antes de seu próximo turno, você pode fazer a ação preparada como uma reação a essas circunstâncias.
Pelo resto do combate, sua Iniciativa fica imediatamente acima da qual você fez a ação preparada.Se até o seu próximo turno você não Tiver realizado a ação preparada,
não pode mais realizá-la (embora possa preparar a mesma ação de novo.



USAR HABILIDADE OU ITEM.Algumas habilidades e itens exigem uma ação padrão para serem usados.

`

let _texto2 = `

AÇÕES DE MOVIMENTO

Uma ação de movimento serve para mudar algo de posição seja você, seja um item.

LEVANTAR-SE. Levantar do chão (ou de uma cama, cadeira...) exige uma ação de movimento.



MANIPULAR ITEM. Muitas vezes, manipular um item exige uma ação de movimento. Pegar um objeto em uma mochila, abrir ou fechar uma porta e atirar uma corda para alguém são ações de movimento.



MIRAR. Você usa uma ação de movimento para mirar em um alvo que possa ver, dentro do alcance de sua arma. Ao fazer essa ação, você anula a penalidade de -5 em testes de Pontaria contra aquele alvo caso ele esteja engajado em combate corpo a corpo. Você só pode usar esta ação se for treinado em Pontaria.



MOVIMENTAR-SE. Você percorre uma distância igual a seu deslocamento (tipicamente 9m). Outros tipos de movimento, como nadar ou escalar, também usam esta ação.



SACAR OU GUARDAR ITEM. Sacar ou guardar um item exige uma ação de movimento. Alguns efeitos permitem fazer isso como uma ação livre.



MOVIMENTAÇÃO

DESLOCAMENTO. Esta é a medida de quantos metros você pode percorrer com uma ação de movimento. O deslocamento padrão é 9m, mas algumas habilidades podem mudá-lo.

ATRAVESSAR UM ESPAÇO OCUPADO. Você pode se mover livremente através de um espaço (ou um quadrado) ocupado por um aliado.

Um inimigo caído conta como uma categoria de tamanho menor para esse efeito. No entanto, não pode atravessar um quadrado ocupado por um inimigo,
a menos que ele esteja indefeso ou seja pelo menos três categorias de tamanho maior ou menor que você.
Você também pode atravessar um espaço ocupado por um inimigo usando a perícia Acrobacia ou a manobra atropelar.

CARGA. Se você estiver sobrecarregado, seu deslocamento diminui em 3m.

DIAGONAIS. Em um mapa, mover-se na diagonal custa o dobro. Ou seja, andar 1,5m (1 quadrado) na diagonal conta como 3m (2 quadrados).

OUTROS TIPOS DE MOVIMENTO. Além de andar, você pode usar uma ação de movimento para se mover de outras maneiras. Consulte as perícias Acrobacia e Atletismo.

SUBIR OU MERGULHAR. Voando ou nadando, mo- vimentar-se na vertical custa o dobro na subida (ou o triplo em diagonais) e metade na descida (ou o normal em diagonais).
Ou seja, voar 1,5m para cima conta como 3m, enquanto voar 3m para baixo conta como 1,5m.

TERRENO DIFÍCIL. Lugares onde é difícil andar, como uma floresta cheia de raízes, neve funda ou mesmo uma rua lotada de pessoas, são terreno difícil.
Mover-se em terreno difícil custa o dobro. Ou seja, você se move metade do deslocamento normal - ou gasta 3m de deslocamento por quadrado, em vez de 1,5m.

`

let _texto3 = `
Ações Completas

Ações completas exigem muito tempo e esforço.

CORRIDA. Você corre mais rapidamente que seu deslocamento normal. Veja a perícia Atletismo.



GOLPE DE MISERICÓRDIA. Você desfere um golpe letal em um oponente adjacente e indefeso. Um golpe de misericórdia é um acerto crítico automático.
Além de sofrer dano, a vítima tem uma chance de morrer instantaneamente. Esta chance é de 25% (1 em 1d4) para personagens e NPCs importantes e de 75% (1 a 3 em 1d4) para NPCs secundários.



INVESTIDA. Você avança até o dobro de seu des- locamento (e no mínimo 3m) em linha reta e, no fim do movimento, faz um ataque corpo a corpo.
Você recebe +1d20 no teste de ataque, mas sofre -5 na Defesa até o seu próximo turno, porque sua guarda fica aberta.
Você não pode fazer uma investida em terreno difícil. Durante uma investida, você pode fazer a manobra atropelar como uma ação livre (mas não pode atropelar e atacar o mesmo alvo).



CONJURAR UM RITUAL. Ao conjurar rituais com execução maior do que uma ação completa, você gasta uma ação completa a cada rodada.







Ações Livres

Uma ação livre demanda pouco ou nenhum tempo, esforço ou atenção. Normalmente você pode executar quantas ações livres quiser por turno, mas o mestre pode limitar ou proibir ações complexas.



ATRASAR. Escolhendo atrasar sua ação, você age mais tarde na ordem de Iniciativa, em relação à Iniciativa que rolou.
Isto é o mesmo que reduzir sua Iniciativa voluntariamente pelo resto do combate. Quando sua nova Iniciativa chegar, você age normalmente.
Você pode especificar este novo valor de Iniciativa ou apenas esperar até algum momento e então agir, fixando sua nova Iniciativa neste ponto.
Atrasar é útil para ver o que seus amigos ou inimigos farão, antes de decidir o que você mesmo fará.
 


LIMITES PARA ATRASAR. Você pode atrasar sua Iniciativa até 0 menos seu bônus de Iniciativa. Quando a contagem de Iniciativa chega a esse ponto,
você deve agir ou abrir mão de qualquer ação na rodada. Por exemplo, um personagem com um bónus de Iniciativa +5 pode esperar até a contagem de Iniciativa chegar a -5.
Nesse ponto, deve agir ou desistir de seu turno. Isso importa quando vários personagens atrasam suas ações.

VÁRIOS ATRASOS. Se vários personagens estão atrasando suas ações, aquele com o maior bonus de Iniciativa (ou a maior Agilidade, em caso de empate) tem a vantagem.
Se dois ou mais personagens que estejam atrasando quiserem agir na mesma contagem de Iniciativa, aquele com o maior bônus age primeiro.
Se dois ou mais personagens estão tentando agir um depois do outro, aquele com o maior modificador de Iniciativa age depois.



FALAR. Em geral, falar é uma ação livre. Lançar rituais ou usar habilidades de classe que dependem da voz não são ações livres.
O mestre também pode limitar aquilo que você consegue falar durante uma rodada (vinte palavras são o limite padrão).



JOGAR-SE NO CHÃO. Jogar-se no chão é uma ação livre. Você recebe os benefícios e penalidades normais por estar caído, mas normalmente não sofre dano ao se jogar no chão.



LARGAR UM ITEM. Deixar cair um item que esteja segurando é uma ação livre. Mas deixar cair (ou jogar) um item com a intenção de acertar algo é uma ação padrão. E deixar cair (ou jogar) um item para que outra pessoa agarre é uma ação de movimento.
`

let _texto4 = `
Dano Não Letal

Dano não letal se soma ao dano letal para determinar quando você fica inconsciente, mas não para determinar quando você fica morrendo.
Se você tem dano letal e não letal e é curado, cura primeiro o dano não letal. Por padrão, o dano causado é letal.
Você pode usar uma arma corpo a corpo para causar dano não letal (controlando a força dos golpes, evitando pontos vitais...), mas sofre -5 no teste de ataque.
Ataques desarmados e certas armas causam dano não letal. Você pode usar esses ataques e armas para causar dano letal, mas sofre a mesma penalidade de -5 no teste de ataque.


soco 1d4xFOR +FOR
corpo a corpo dano+FOR
disparo e fogo dano


Tipos

BALÍSTICO. Dano causado por projéteis arremessados a altas velocidades, como balas de um fuzil. Armas de fogo são as principais fontes deste tipo de dano.

CORTE. Armas afiadas, como espadas, machados e as garras de um animal, causam dano de corte.

ELETRICIDADE. Alguns rituais, itens e perigos naturais (como um relâmpago) causam dano deste tipo.

FOGO. Causado por calor e chamas, tanto naturais quanto conjuradas por rituais.

FRIO. Alguns rituais, além de clima severo, causam dano de frio.

IMPACTO. Causado por armas de contusão, como bastões, além de ondas de choque, explosões e quedas.

MENTAL. Certos rituais e habilidades assustadoras ou que manipulam a mente da vitima causam dano deste tipo. Caso não passe na DT, que é o dano de sanidade, fica insano.

MÁGICO. Criaturas , rituais e objetos amaldiçoados podem causar dano mágico. Esse tipo de dano sempre tem um subtipo ligado a um dos elementos.

PERFURAÇÃO. Objetos pontudos, como uma faca ou a mordida de um animal.

QUÍMICO. Inclui ácido, venenos e outros compostos químicos perigosos.





INSPIRAÇÃO RESOLUTA

Com esta regra, quando um personagem morre, seu jogador pode rolar 1d10 no início de cada rodada até o final da cena e fornecer o bônus rolado para outro personagem a sua escolha.
Afinal, a morte pode ser um evento traumático, mas também pode ser a inspiração que faltava para que os agentes encontrassem forças para vencer os desafios.
O objetivo desta regra é permitir que um jogador cujo personagem tenha morrido continue jogando de alguma forma durante a cena de sua morte.


1-2) CHAMAS DA VINGANÇA. Até final da cena, o personagem escolhido recebe +5 em testes de ataque contra o ser que causou a sua morte.

3-4) FORÇA DO ÓDIO. O fim chega para todos, mas será você que trará o fim premeditado daquele jurado de ódio.
O personagem escolhido recebe +2 em For até o final da cena e, no seu próximo turno, pode realizar uma ação padrão adicional.

5-6) MENTE EM LUTO. Sua mente se torna um vazio, tentando processar a perda. O personagem escolhido recebe resistência mental 10 até o final da cena.

7-8) RESOLUTO. O personagem escolhido recupera 4d8+4 PV e 2d6 PE.

9-10) LOUCURA SELVAGEM. O trauma causa um surto de adrenalida. Qualquer efeito de paralisia que estivesse afetando o personagem escolhido se encerra automaticamente e,
no seu próximo turno, ele pode realizar uma ação padrão adicional.
`


let _texto5 = `
SITUAÇÕES ESPECIAIS

CAMUFLAGEM. Você recebe camuflagem quando um efeito atrapalha a visão dos inimigos.
Pode ser escuridão, neblina, folhagens ou outro efeito similar no local onde você está ou no espaço entre você e o oponente.
Ataques contra você têm 20% de chance de falha (ao fazer um ataque, o atacante rola 1d10 junto com o d20 do teste de ataque;
se o resultado desse d10 for 1 ou 2, o ataque erra, independentemente do resultado do teste de ataque).



CAMUFLAGEM TOTAL. Você recebe quando um efeito impede a visão dos inimigos - por exemplo, em uma câmara em escuridão total.
A chance de falha em camuflagem total é 50% (1 a 5 no d10).



COBERTURA. Você recebe cobertura quando está atrás de algo que bloqueia o ataque dos inimigos, como um muro, a lateral de um carro ou um ser maior que você.
Cobertura fornece +5 na Defesa.
No mapa, o atacante e o alvo escolhem, cada um, um canto do quadrado onde estão. Trace uma linha reta entre os cantos.
Se a linha é interrompida por um obstáculo ou ser, o alvo tem cobertura. O alvo não recebe cobertura se a linha seguir ao longo de um obstáculo,
ou apenas tocar a ponta de um obstáculo. Você recebe cobertura total quando seus inimigos não podem alcançá-lo -por exemplo, se estiver atrás de uma parede.



COBERTURA TOTAL impede que você seja alvo de ataques ou habilidades, a menos que dito o contrário.



FLANQUEAR. Quando você luta corpo a corpo contra um oponente e um aliado faz o mesmo no lado oposto ou seja,
o inimigo está entre vocês - vocês estão flanqueando o alvo. Ambos recebem +2 em seus testes de ataque contra o alvo flanqueado.
Não se pode flanquear à distância.








SITUAÇÕES ESPECIAIS

O ATACANTE ESTÁ...

Caído -2d20
Cego 50% de chance de falha
Em posição elevada +1d20
Flanqueando o alvo +2d20 somente dano corpo a corpo
Invisivel (não se aplica a alvos cegos) +2d20
Ofuscado -1d20



O ALVO ESTÁ...

Caido -5 na defesa contra ataques corpo a corpo, +5 na defesa contra ataques à distància
Cego -5 na defesa
Desprevenido -5 na defesa
Sob camuflagem 20% de chance de falha
Sob camuflagem total 50% de chance de falha
Sob cobertura +5 na defesa
Sob cobertura total O alvo não pode ser atacado
`

let _texto6 = `

Momentos de paz na vida de um aventureiro, como parar em uma taverna ou hotel, ou repousar em um acampamento na floresta.
As cenas em que os personagens não estão ativamente explorando ou combatendo são chamadas cenas de interlúdio.

Essas cenas são como um intervalo entre as cenas de ação e investigação, em que os personagens (e jogadores) podem descansar,
acalmar um pouco os ânimos e refletir sobre as coisas que descobriram até o momento, além de planejar seus próximos passos.
O mestre define quando uma cena de interlúdio começa e termina. Ela geralmente envolve descansar em algum local seguro, como um esconderijo ou hotel,
e dura tempo suficiente para que os personagens possam se recuperar e se preparar para as próximas cenas, mas não tem um valor medido em horas predefinidas.

Em alguns casos, os jogadores podem querer recuar da missão por um tempo e forçar uma cena de interlúdio.
O mestre decide se é possível ou não realizar esse interlúdio, e quais as condições disponíveis para o grupo.
Personagens ao relento e sem um acampamento não podem fazer um interlúdio. À critério do mestre, forçar muitos interlúdios pode aumentar a urgência das próximas cenas de investigação.
Durante um interlúdio, um personagem pode fazer até DUAS das ações a seguir.




ALIMENTAR-SE


Você faz uma refeição especial. Isto representa algo além de um prato simples, e envolve preparar um prato elaborado,
encomendar uma refeição de qualidade ou visitar um restaurante específico. Você escolhe um dos pratos a seguir e recebe o benefício indicado. 
Um personagem só pode se beneficiar de uma refeição por interlúdio e apenas se, a critério do mestre, tiver onde encontrar esta refeição (como um mercado próximo, o restaurante de uma pousada etc.).

PRATO FAVORITO. Você come sua refeição preferida, um pequeno conforto em meio aos deleitos do mundo. Se realizar a ação meditar neste interlúdio, 
recupera 1d6 pontos de MANA adicionais.


PRATO NUTRITIVO. Uma refeição contendo uma variedade de alimentos saudáveis e nutritivos. Se realizar a ação dormir neste interlúdio, 
você aumenta sua recuperação de PV em uma vez (recuperação confortável, ou dobrada, por exemplo, se torna triplicada).


PRATO ENERGÉTICO. Alimentos que aumentam a concentração e energia mental. Se realizar a ação dormir neste interlúdio, 
você aumenta sua recuperação de PE em uma vez (recuperação confortável, ou dobrada, por exemplo, se torna triplicada).


PRATO RÁPIDO. Um alimento de preparo rápido, mas nutritivo, pode economizar tempo valioso de um interlúdio. Se realizar a ação revisar caso neste interlúdio, 
você recebe +5 em seu teste de perícia.




DORMIR


Você dorme por um período curto. Com esta ação, recupera uma quantidade de pontos de vida e pontos de esforço conforme seu limite de PE e sua condição de descanso:

NORMAL. Recupera um número de pontos de vida e de pontos de esforço igual ao seu limite de PE por rodada. Assim, um personagem de NEX 35% (limite de PE 7) recupera 7 PV e 7 PE.
Dormir em um quarto simples, com uma cama e banheiro funcionais, é o padrão para recuperação normal. 


PRECARIA. Recuperação reduzida pela metade. Dormir dentro do carro ou numa tenda de acampamento são exemplos de descanso precário.


CONFORTÁVEL. Recuperação dobrada. Descansar em um um hotel ou pousada trés estrelas, com amenidades e entretenimento, configura um descanso confortável.


LUXUOSA. Recuperação triplicada. Um hotel de luxo, com tratamento vip, spa e refeições de alto padrão, configura um descanso luxuoso.


As condições as quais os personagens têm acesso dependem de seu capital e de onde estão: personagens em uma cidadezinha, mesmo que tenham um grande dinheiro, 
provavelmente não terão acesso à condição luxuosa, por exemplo. Você só pode dormir uma vez por interlúdio.




EXERCITAR-SE

Você sai para correr, puxa ferros ou treina seus mo- vimentos de luta. Você recebe um bônus de +1d6 em um teste baseado em Agilidade, Força ou Vigor realizado por 1d10 cenas.
Você pode acumular um número máximo de bônus por exercício igual ao seu Vigor, mas só pode usar um bônus em cada teste.




LER

Você lê um livro, antigo ou qualquer outro material relevante para suas perícias ou o caso em questão. 
Você recebe um bônus de +1d6 em um teste baseado em Intelecto ou Presença realizado por 1d10 cenas. Você pode acumular um número máximo de bônus por leitura igual ao seu Intelecto, 
mas só pode usar um bónus em cada teste.




MANUTENÇÃO

Você conserta um item quebrado, recuperando os PV dele ao máximo.




MEDITAR

O personagem senta e medita, acende incensos e louva sua divindade. Se realizar a ação dormir neste interlúdio, 
você aumenta sua recuperação de Mana em uma vez (recuperação confortável, ou dobrada, por exemplo, se torna triplicada).




REVISAR CASO


O personagem revisa suas anotações e as pistas que coletou até o momento sobre o caso. O jogador escolhe qual cena de investigação quer revisar e, 
assim como faria em uma cena de investigação normal, narra a maneira como seu personagem estuda o caso e escolhe uma pericia apropriada. Por exemplo, 
se tirou fotos dos locais investigados, pode fazer um teste de Percepção para encontrar algo incomum que não percebeu antes. 
A DT do teste é definida conforme descrito anteriormente em Ações de Investigação. Se passar, o personagem recebe uma pista complementar que deixou passar. 
Se todas as pistas da cena escolhida já tiverem sido encontradas, o mestre confirma que os jogadores encontraram todas as pistas. 
Um personagem pode repetir essa ação na mesma cena de interlúdio.


`

let _texto7 = `

ABALADO. O personagem sofre -1d20 em testes. Se ficar abalado novamente, em vez disso
fica apavorado. Condição de medo.


AGARRADO. O personagem fica desprevenido imóvel, sofre em testes de ataque e só pode
atacar com armas leves. Um personagem fazendo um ataque à distância contra um alvo
envolvido na manobra agarrar tem 50% de chance de acertar o alvo errado. Condição de
paralisia.


ALQUEBRADO. O custo em pontos de esforço das habilidades e dos rituais do personagem
aumenta em +1. Condição mental


APAVORADO. O personagem sofre -2d20 em testes de pericia e deve fugir da fonte do
medo da maneira mais eficiente possível (mas pode parar de fazê-lo assim que a perder de
vista ou se afastar mais do que alcance médio). Se não puder, poderá agir, mas não poderá
se aproximar voluntariamente da fonte do medo. Condição de medo


ASFIXIADO. O personagem não pode respirar. Um personagem asfixiado pode prender seu
fôlego por um total de rodadas igual ao seu valor de Vigor +1. a cada vez que sofre dano
enquanto está nesta condição, reduz este valor em 1. Ao final de seu turno na última
dessas rodadas, o personagem fica morrendo.


ATORDOADO. O personagem fica desprevenido e não pode fazer ações. Condição mental


CAIDO. Deitado no chão. O personagem sofre -2d20 em ataques corpo a corpo e seu
deslocamento é reduzido a 1,5m. Além disso, sofre -5 na Defesa contra ataques corpo a
corpo, mas recebe +5 na Defesa contra ataques à distância.


CEGO. O personagem fica desprevenido e lento, não pode fazer testes de Percepção para
observar e sofre -2d20 em testes de pericias baseadas em Agilidade ou Força. Todos os
alvos de seus ataques recebem camuflagem total. Você é considerado cego enquanto
estiver em uma área de escuridão total, a menos que algo lhe permita perceber no escuro.
Condição de sentidos


CONFUSO, O personagem comporta-se de modo aleatório Role 1d6 no inicio de seus
turnos:
1) Movimenta-se em uma direção escolhida por uma rolagem de 1d8;
2-3) Não pode fazer ações e fica balbuciando incoerentemente
4-5) Usa a arma que estiver empunhando para atacar o ser mais próximo, ou a si mesmo se estiver sozinho (nesse caso, apenas role o dano):
6) A condição termina e pode agir normalmente. Condição mentalDEBILITADO. O personagem sofre -2d20 em testes de Agilidade, Força e Vigor. Se o
personagem ficar debilitado novamente, em vez disso fica inconsciente.


DESPREVENIDO. Despreparado para reagir. O personagem sofre -5 na Defesa e -1d20 em
testes de Reflexos. Você fica desprevenido contra inimigos que não possa perceber


DOENTE. Sob efeito de uma doença.


EM CHAMAS. O personagem está pegando fogo, No inicio de seus turnos, sofre 1d6 pontos
de dano de fogo. O personagem pode gastar uma ação padrão para apagar o fogo com as
mãos. Imersão em água também apaga as chamas


ENJOADO. O personagem só pode realizar uma ação padrão ou de movimento (não ambas)
por rodada.


ENREDADO. O personagem fica lento, vulnerável e sofre em testes de ataque. Condição de
paralisia.


ENVENENADO. O efeito desta condição varia de acordo com o veneno. Pode ser outra
condição (por exemplo, fraco ou enjoado) ou dano recorrente (por exemplo, 1d12 pontos
de dano de veneno por rodada). A descrição do veneno determina a duração dele (caso
nada seja dito, a condição dura pela cena) Dano recorrente de condições envenenado
sempre se acumula (mesmo se as condições ou fontes que as causam forem iguais)


ESMORECIDO. O personagens sofre -2d20 em testes de Intelecto e Presença. Condição
mental


EXAUSTO. O personagem fica debilitado, lento e vulnerável. Se ficar exausto novamente,
em vez disso fica inconsciente. Condição de fadiga.


FAMINTO. Um personagem pode resistir um dia inteiro sem comida, sem maiores problemas. Depois disso, deve fazer um teste de Fortitude por dia (DT 15+1 por teste anterior).
Se falhar fica fraco. Se falhar novamente fica debilitado, e a cada cena sofre 1d4 dano de fome. A terceira falha deixa o personagem inconsciente,
e a cada cena sofre 1d4 dano de fome. Por fim, a quarta falha é letal, e a cada rodada leva 1d10 de dano. Enquanto estiver fraco por fome, ficar fraco por sede, não acumula,
mas se caso tratado será aplicado até ser tratado. Essa condição só pode ser curada por comida.


FASCINADO. Com a atenção presa em alguma coisa. O personagem sofre -2d20 em
Percepção e não pode fazer ações, exceto observar aquilo que o fascinou. Qualquer ação
hostil contra o personagem anula esta condição. Balançar um ser fascinado para tirá-lo
desse estado gasta uma ação padrão, Condição mental


FATIGADO. O personagem fica fraco e vulnerável. Se o personagem ficar fatigado
novamente, em vez disso fica exausto. Condição de fadiga


FRACO. O personagem sofre -1d20 testes de Agilidade, Força e Vigor Se ficar fraco
novamente, em vez disso fica debilitado.


FRUSTRADO. O personagem sofre -1d20 em testes de Intelecto e Presença. Se ficar
frustrado novamente. em vez disso fica esmorecido. Condição mental


IMÓVEL. Todas as formas de deslocamento do personagem são reduzidas a 0m. Condição
de paralisia.


INCONSCIENTE. O personagem fica indefeso e não pode fazer ações, incluindo reações.
Balançar um ser para acorda-lo gasta uma ação padrão.


INDEFESO. O personagem é considerado desprevenido, mas sofre -10 na Defesa, falha
automaticamente em testes de Reflexos e pode sofrer golpes de misericórdia


LENTO. Todas as formas de deslocamento do personagem são reduzidas à metade
(arredonde para baixo para o primeiro incremento de 1,5m) e ele não pode correr ou fazer
investidas. Condição de paralisia.


MACHUCADO. O personagem tem menos da metade de seus pontos de vida totais.


MORRENDO. Com pontos de vida. Um personagem morrendo fica inconsciente e, se
terminar mais de três rodadas (não necessariamente consecutivas) morrendo na mesma
cena, morre. Esta condição se encarra se o personagem voltar a ter pelo mens 1. РѴ.


OFUSCADO. O personagem sofre -1d20 em testes de ataque e de Percepção. Condição de
sentidos.


PARALISADO. O personagem fica imóvel e indefeso e só pode realizar ações puramente
mentais. Condição de paralisia.


PASMO. O personagem não pode fazer ações. Condição mental


PETRIFICADO. O personagem fica inconsciente e recebe resistência a dano 10.


SANGRANDO. Com um ferimento aberto. No inicio seus turnos, o personagem deve fazer
um teste de Vigor (DT 20). Se passar, estabiliza e remove essa condição. Se falhar, perde 1d6
pontos de vida e continua sangrando.


SEDENTO. Um personagem pode resistir alguns dias sem água. A cada dia sem beber água, deve fazer um teste de Fortitude por dia (DT 15+5 por teste anterior).
Se falhar fica fraco. Se falhar novamente fica debilitado, e a cada cena perde 1d4 PE. A terceira falha deixa o personagem inconsciente, e a cada cena perde 1d4 PE.
Por fim, a quarta falha é letal, e a cada cena perde 1d4 PE. Enquanto estiver fraco por sede, ficar fraco por sede, não acumula, mas se caso tratado será aplicado até ser tratado.
Essa condição só pode ser curada por comida.


SONOLENTO. Um personagem pode ficar uma noite sem dormir. Sem problemas algum, embora não recupere pontos de vida e de energia. Depois disso,
deve fazer um teste de Fortitude por dia sem dormir (DT 20+2 por teste anterior). Se falhar fica fatigado. Se já estiver fatigado, fica exausto.
Se já estiver exausto, cai inconsciente e não pode ser acordado até que durma pelo menos oito horas.


SURDO. O personagem não pode fazer testes de Percepção para ouvir e sofre -2d20 em
testes de iniciativa. Além disso, é considerado em condição ruim para lançar rituais.
Condição de sentidos.


SURPREENDIDO. Não ciente de seus inimigos. O personagem fica desprevenido e não pode
fazer ações até a segunda rodada.


VULNERAVEL. O personagem sofre -5 na Defesa.



`

let _texto8 = `
    Figurantes
    "Eu sou NOME e sou ORIGEM, sou um CLASSE de IDADE e estou por aí e me ocorreu HISTÓRICO e quero OBJETIVO. EU TRAÇO DE APARÊNCIA e TRAÇO DE PERSONALIDADE."

    considere atributos na hora de descrever e usar o personagem


    NPCS de destaque
    "Eu sou NOME e sou ORIGEM, sou um CLASSE de IDADE e estou por aí e me ocorreu HISTÓRICO e quero OBJETIVO. EU TRAÇO DE APARÊNCIA e TRAÇO DE PERSONALIDADE."
    
    Meu maior desejo e medo;
    Eu reagiria assim ao perigo;
    Tenho essa falha e quero esconde-la;
    Tento mostrar essa qualidade; 
    Faço isso muitas vezes;

    considere atributos na hora de descrever e usar o personagem



    Aliados são divididos em tipos, de acordo com suas habilidades gerais.



    Acólito
    Uma pessoa envolvida com o mágico, com o conhecimento suficiente para auxiliar em rituais.

    BONUS. Você recebe +1d20 em testes de Ocultismo e não precisa manipular componentes ritualísticos para conjurar rituais (o aliado faz isso por você).

    CONJURAÇÃO CONJUNTA. Quando conjura um ritual, você pode gastar 1 PE para aumentar a DT contra esse ritual em +2.



    Faz-Tudo
    O faz-tudo é uma pessoa treinada em uma ou mais perícias e possui bastante prática com elas.

    BONUS. Escolha duas pericias exceto Luta e Pontaria. Você é considerado treinado nessas perícias.

    DICA VALIOSA. Você pode gastar 1 PE para receber +1d6 em um teste de uma das perícias escolhidas.



    Guerrilheiro
    Um soldado, policial ou outro individuo treinado para o combate armado.

    BONUS. Você recebe +1d20 em testes de ataque.

    ATAQUE CONJUNTO. Quando ataca, você pode gastar 1PE. Se acertar o ataque, causa +1d8 pontos de dano.



    Socorrista
    Um médico, enfermeiro ou outro individuo treinado em primeiros socorros e no uso de remédios.

    BONUS. Você é considerado treinado em Medicina. 

    BOLSA DE REMÉDIOS. Você pode gastar 1 PE para recuperar 1d8+1 PV de si mesmo ou de um aliado adjacente.



NOMES FEMININOS

1d20 e 1d6

1-2

1.  Áurea 
2.  Isadora 
3.  Vitória 
4.  Lívia 
5.  Emilia 
6.  Angélica 
7.  Lorena 
8.  Adriana 
9.  Lais 
10. Francisca 
11. Ariane 
12. Milena 
13. Elza 
14. Teresa 
15. Laura 
16. Maiara 
17. Rita 
18. Isabelle 
19. Marcela 
20. Alana 

2-4

1.  Olivia 
2.  Alice 
3.  Bruna 
4.  Emma 
5.  Anna 
6.  Aurora 
7.  Charlote 
8.  Samanta 
9.  Amanda 
10. Clara 
11. Jaqueline 
12. Helena 
13. Valéria 
14. Gabriela 
15. Elisa 
16. Mia 
17. Soraia 
18. Paola 
19. Astrid 
20. Mirela 

5-6

1.  Natasha 
2.  Liana 
3.  Cassandra 
4.  Julieta 
5.  Mónica 
6.  Andressa 
7.  Julia 
8.  Alessandra 
9.  Carina 
10. Vivian 
11. Natália 
12. Lavinia 
13. Catarina 
14. Ingrid 
15. Luisa 
16. Carolina 
17. Cordelia 
18. Daniela 
19. Larissa 
20. Luna


NOMES MASCULINOS

1d20 e 1d6

1-2

1.  Carlos 
2.  Mateus 
3.  Teodoro 
4.  Neto 
5.  Tomás 
6.  Reginaldo 
7. Tadeu 
8.  Joaquim 
9.  José 
10. Angelo 
11. Heitor 
12. Alceu 
13. Douglas 
14. Geraldo 
15. Lorenzo 
16. Cristopher
17. Alfredo 
18. Diogo 
19. Alex 
20. Samuel 

3-4

1.  Cicero 
2.  Álvaro 
3.  Adriano 
4.  Felco 
5.  Reinaldo 
6.  Igor 
7.  Guilherme 
8.  Sérgio 
9.  Osvaldo 
10. Evandro 
11. Cassio 
12. Hugo 
13. Vicente 
14. Júlio 
15. Valdomiro 
16. Benedito 
17. Nicolas 
18. Conrado 
19. Nelson 
20. Armando 

5-6

1.  Sebastião 
2.  Renan 
3.  Caique
4.  Laro
5.  Davi 
6.  Vitor 
7.  Roberto 
8.  Arthur 
9.  Mauro 
10. Arnoldo 
11. Saulo 
12. Henrique 
13. Hereno 
14. Antenor 
15. Fabricio
16. Renato
17. Túlio 
18. Giovane 
19. Aurélio 
20. Osmar


ORIGEM

1-8.   Estudioso
9-10.  Agente de Saúde 
11.    Amnésico 
12-13. Artista 
14-15. Atleta 
16.    Chef 
17.    Criminoso 
18.    Cultista Arrependido 
19.    Desgarrado 
20.    Engenheiro 
21.    Executivo 
22-23. Investigador 
24.    Lutador 
25.    Magnata 
26.    Mercenário 
27.    Militar 
28.    Operário 
29-30. Policial 
31.    Religioso 
32.    Servidor Público 
33.    Coveiro
34.    Ferreiro
35.    Trabalhador Rural 
36.    Trambiqueiro 
37-38. Calouro
39-40. Escravo

CLASSES

1d12

1.  Arqueiro
2.  Guerreiro
3.  Bárbaro
4.  Ladino 
5.  Monge
6.  Artificiador
7.  Bardo
8.  Caçador
9.  Feticeiro
10. Necromante
11. Druída
12. Alquimista 

IDADE

1d20

1. Criança (1d6+6 anos)
6 a 12 anos
A menor faixa etária possível para personagens. Obviamente, existem pessoas mais jovens, mas não recomendamos jogar com personagens abaixo de 9 anos.
Crianças são mais fracas e frágeis que adultos. Você começa o jogo com Força e Vigor 0 e pode aumentar esses atributos no máximo para 1.

TAMPINHA. Você possui deslocamento 6m e tamanho Pequeno (+5 em testes de Furtividade, -5 em manobras de combate, precisa usar armas leves como armas de uma mão e armas de uma mão como armas de duas mãos, e não pode usar armas de duas mãos).

PÁGINA EM BRANCO. Você recebe apenas um beneficio de origem (uma das perícias ou o poder, a sua escolha).

SORTE DE PRINCIPIANTE. Você recebe +2 em Defesa e +5 em todos os testes de resistência. Inimigos normalmente ignoram crianças, justamente por elas serem menos perigosas!


2. Adolescente (1d4+12 anos)
13 a 16 anos
Nessa faixa etária o personagem já tem algum conhecimento, mas ainda não está plenamente "formado".
Adolescentes não possuem a musculatura completamente desenvolvida. Você começa o jogo com Força 0 e pode aumentar esse atributo no máximo para 2.

ANOS DE FORMAÇÃO. Você recebe apenas dois benefícios de origem (as duas perícias ou uma perícia e o poder, a sua escolha).

ÍMPETO JUVENIL. Você recebe +2 pontos de esforço e +2 pontos de mana. Adolescentes acham que podem tudo, e essa confiança exarcebada acaba deixando-os mais heroicos.



Jovem (1d8+16 anos)
17 a 24 anos 
Essa é a faixa perfeita para diversos aventureiros iniciantes.



6-15. Adulto (1d20+24)
25 a 44 anos
Uma idade comum para aventureiros iniciados. Adultos já possuem certa vivência que os tornam mais competentes. Por outro lado, apesar de ainda serem relativamente novos, já passaram por situações difíceis, e carregam algumas marcas.

VIVENCIA. Você recebe um poder de classe adicional a sua escolha (você ainda precisa preencher os pré-requisitos do poder).

PESO DA IDADE. Você precisa escolher uma desvantagem de idade (veja a seguir).


16-18. Maduro (1d20+44)
45 a 64 anos
Exploradores maduros provavelmente estarão no auge de suas carreiras. Eles já não possuem a mesma energia de pessoas mais novas, mas compensam isso com experiência e sabedoria.

EXPLORADOR. Começa com a patente explorador e lv 2. 

PESO DA IDADE. Você precisa escolher duas desvantagens de idade.


19-20. Idoso (1d20+64)
65 anos ou mais.
Poucas pessoas atingem essa faixa etária - infelizmente, esta não é uma carreira segura. Porém, aqueles que sobrevivem até essa idade respeitável tornam-se uma fonte de sabedoria inestimável para as novas gerações. E, em casos extremos, podem partir em missões, para mostrar aos mais novos como se lidava com o mundo em épocas antigas...

DECREPITUDE. Quando recebe a habilidade Aumento de Atributo, você não pode aumentar Agilidade, Força ou Vigor. Infelizmente, seu auge físico já ficou para trás.

VANGUARDA. Começa com a patente vanguarda e lv 3.

FORMADO PELA TERRA. Você tem +5 em Atualidades e Arcanismo.

PESO DA IDADE. Você precisa escolher três desvantagens de idade.






O PESO DA IDADE

As faixa etárias adulto, maduro e idoso obrigam o jogador a escolher, respectivamente, uma, duas ou três desvantagens de idade.

A seguir está a lista de desvantagens e seus efeitos. Como a velhice não atinge todas as pessoas da mesma forma, esta mecânica representa melhor os efeitos do envelhecimento do que modificadores estáticos.
Caso seu personagem torne-se adulto, maduro ou idoso ao longo do jogo, precisará escolher uma desvantagem de idade por faixa etária.

para definir uma desvantagem aleatória use:

1d14 

ou 1d12 e ignore TEIMOSO e TOSSE.

1. CATARATA. Seus olhos já não são os mesmos. Você sofre -5 em testes de Percepção e Pontaria.


2. DEFINHAMENTO. A idade roubou seu peso, deixando-o um fiapo do que era antes. Você sofre -5 em testes de Fortitude e de manobras de combate.


3. "DEVAGAR, JOVEM!". Você já não anda no mesmo ritmo que antes. Seu deslocamento é reduzido em -3m e você não pode fazer investidas.


4. DISTRAÍDO, Você já não é mais tão atento quanto outrora. Você fica surpreendido na primeira rodada de qualquer cena de ação e perde seu primeiro turno em qualquer cena de investigação.


5. FRÁGIL. Sua vitalidade se foi. Você perde 2 PV por NEX.


6. GOTA. Sempre que faz um teste de Agilidade ou baseado em Agilidade, ou escolhe a ação esquiva, você sofre 1d6 pontos de dano.


7. JUNTAS DURAS. Suas articulações doem. Você sofre -5 em testes de Acrobacia e Reflexos.


8. MELANCOLICO. Para você, o mundo já não tem mais cor, e você tem menos vontade de realizar façanhas. Você perde 1 PE por NEX.


9. "NO MEU TEMPO". Você se prende a visões idealizadas de um passado que nunca ocorreu, e se torna presa fácil para manipulação. Você sofre -5 em testes de Intuição e Vontade.


10. PULMAO RUIM. Seu fôlego é uma fração do que era antes. Sempre que faz um teste de Força ou baseado em Força, você sofre 1d6 pontos de dano. Além dis- so, você não consegue prender a respiração por um número de rodadas igual a seu Vigor (assim, quando precisa prender a respiração, deve fazer testes de Fortitude a partir da primeira rodada) e sempre que faz uma investida, fica fatigado até o fim da cena. RABUGENTO. Você é duro de aguentar. Você sofre -5 em testes de Presença e de perícias baseadas em Presença, com exceção de Intimidação.


11. RECURVADO. A idade dobrou suas costas, deixando-o mais baixo. Você é considerado Pequeno (veja a habilidade "Tampinha, de crianças), mas não recebe o bónus de Furtividade.


12. SONO RUIM. Você acorda várias vezes no meio da noite. Sua condição de descanso (veja a página 93) é sempre uma categoria pior. Por exemplo, condições normais para você contam como condições ruins. Se a condição de descanso já é ruim, você não recupera nenhum ponto de vida ou de esforço.


13. TEIMOSO. Você faz as coisas sempre do seu jeito. Você não pode receber nem fornecer bônus por ajuda.


14. TOSSE. Em cenas de ação e investigação, role 1d6 no início de cada rodada. Num resultado 1, você tem uma crise de tosse e perde seu turno. Em cenas de interpretação, role 1d6 sempre que fizer um teste de perícia baseada em Presença. Num resultado 1, você tem uma crise de tosse e sofre -5 no teste.



TRAÇOS DE APARENCIA 

2d20

2.  Caolho 
3.  Marcas de queimadura na pele 
4.  Sardas no rosto 
5.  Nariz torto ou quebrado 
6.  Cabelos coloridos (lilás, anil...) 
7.  Gago 
8.  Rosto de traços delicados 
9.  Olheiras profundas 
10. Postura encurvada 
11. Usa roupas velhas, desbotadas ou esfarrapadas 
12. Muito baixo 
13. Nariz grande 
14. Cicatriz no rosto 
15. Acima do peso 
16. Baixo 
17. Tatuagens pequenas 
18. Rosto angular e elegante 
19. Postura altiva 
20. Magro 
21. Alto 
22. Rosto quadrado e firme 
23. Ombros largos 
24. Rosto redondo e simpático 
25. Nariz pequeno 
26. Usa piercings 
27. Usa roupas formais 
28. Cabelos compridos (até os ombros) 
29. Tatuagens grandes à mostra 
30. Barba ou maquiagem estilosa 
31. Extremamente alto 
32. Corte de cabelo estiloso (moicano, undercut...) 
33. Usa roupas de marca 
34. Cabelos muito compridos (até a cintura) 
35. Tique nervoso no olho 
36. Calvo, careca ou cabelo raspado 
37. Olhos grandes e expressivos 
38. Banguela 
39. Olhos de cor rara (azul, verde, âmbar...) 
40. Olhos de cores diferentes




TRAÇOS DE PERSONALIDADE


2.  Muito religioso, cita passagens sagradas 
3.  Segue as leis ao pé da letra 
4.  Não consegue decorar nomes próprios 
5.  Está sempre arrumando o cabelo 
6.  Enérgico, não deixa ninguém ficar parado 
7.  Romântico e acredita no bem de todos 
8.  Ansioso e rói unhas 
9.  Metódico e perfeccionista 
10. Se irrita facilmente e não leva desaforo pra casa 
11. Observador e curioso 
12. Ambicioso e calculista 
13. Simpático e festeiro 
14. Pensativo e distraído 
15. Respeitoso e educado 
16. Cuidadoso, pensa antes de falar 
17. Corajoso 
18. Empolgado e falastrão 
19. Sério e formal 
20. Inocente e otimista 
21. Teimoso 
22. Desconfiado e pessimista 
23. Brincalhão e informal 
24. Timido e modesto 
25. Covarde 
26. Impulsivo, fala antes de pensar 
27. Grosseiro e vulgar 
28. Fala sem parar e com todo mundo 
29. Gosta de ficar sozinho 
30. Mandão e autoritário 
31. Chato e grudento 
32. Cínico e insensível 
33. Orgulhoso de seu trabalho 
34. Sempre tenta levar vantagem 
35. Responsável e leva sua palavra muito a sério 
36. Preguiçoso e fica bocejando constantemente 
37. Espirra ou tosse com frequência 
38. Gosta de cantarolar alegremente 
39. Gosta de negociar favores 
40. Supersticioso, carrega amuletos de boa sorte



`
function ActionsP() {            

            if (document.getElementById("ArmaClasseClose")) return;

            let divC = document.createElement("div"); 
            divC.id = "ArmaClasseClose"
            divC.style.width = "1050px"
            divC.style.height = "50px"
            divC.style.backgroundColor = "gray"
            divC.style.border = "3px solid black"
            divC.style.position = "absolute"
            divC.style.marginTop = "-225px"
            divC.style.marginLeft = "800px"
            document.getElementById("body").appendChild(divC)

            let div = document.createElement("div");
            div.id = "ArmaClasse"
            div.style.width = "1050px"
            div.style.height = "825px"
            div.style.backgroundColor = "gray"
            div.style.marginTop = "-3px"
            div.style.border = "3px solid black"
            div.style.position = "absolute"
            div.style.marginTop = "-175px"
            div.style.marginLeft = "800px"

            document.getElementById("body").appendChild(div)

            let btn = document.createElement("button")
            btn.id = "closeArmaClasse"
            btn.style.width = "50px"
            btn.style.height = "50px"
            btn.style.backgroundSize = "cover"
            btn.style.backgroundImage = 'url("static/close.png")';
            btn.style.marginLeft = "1000px"
            

            document.getElementById("ArmaClasseClose").appendChild(btn)

            let h3 = document.createElement("h3");
            h3.id = "ArmaClasseAbout"
            
            h3.innerHTML = _texto

            document.getElementById("ArmaClasse").appendChild(h3)

            

            btn.onclick = () => {
                btn.remove()
                h3.remove()
                div.remove()
                divC.remove()
            }
         }

function ActionsM() {            

            if (document.getElementById("ArmaClasseClose")) return;

            let divC = document.createElement("div"); 
            divC.id = "ArmaClasseClose"
            divC.style.width = "1050px"
            divC.style.height = "50px"
            divC.style.backgroundColor = "gray"
            divC.style.border = "3px solid black"
            divC.style.position = "absolute"
            divC.style.marginTop = "-225px"
            divC.style.marginLeft = "800px"
            document.getElementById("body").appendChild(divC)

            let div = document.createElement("div");
            div.id = "ArmaClasse"
            div.style.width = "1050px"
            div.style.height = "825px"
            div.style.backgroundColor = "gray"
            div.style.marginTop = "-3px"
            div.style.border = "3px solid black"
            div.style.position = "absolute"
            div.style.marginTop = "-175px"
            div.style.marginLeft = "800px"

            document.getElementById("body").appendChild(div)

            let btn = document.createElement("button")
            btn.id = "closeArmaClasse"
            btn.style.width = "50px"
            btn.style.height = "50px"
            btn.style.backgroundSize = "cover"
            btn.style.backgroundImage = 'url("static/close.png")';
            btn.style.marginLeft = "1000px"
            

            document.getElementById("ArmaClasseClose").appendChild(btn)

            let h3 = document.createElement("h3");
            h3.id = "ArmaClasseAbout"
            
            h3.innerHTML = _texto2

            document.getElementById("ArmaClasse").appendChild(h3)

            

            btn.onclick = () => {
                btn.remove()
                h3.remove()
                div.remove()
                divC.remove()
            }
         }

function ActionsCL() {            

            if (document.getElementById("ArmaClasseClose")) return;

            let divC = document.createElement("div"); 
            divC.id = "ArmaClasseClose"
            divC.style.width = "1050px"
            divC.style.height = "50px"
            divC.style.backgroundColor = "gray"
            divC.style.border = "3px solid black"
            divC.style.position = "absolute"
            divC.style.marginTop = "-225px"
            divC.style.marginLeft = "800px"
            document.getElementById("body").appendChild(divC)

            let div = document.createElement("div");
            div.id = "ArmaClasse"
            div.style.width = "1050px"
            div.style.height = "825px"
            div.style.backgroundColor = "gray"
            div.style.marginTop = "-3px"
            div.style.border = "3px solid black"
            div.style.position = "absolute"
            div.style.marginTop = "-175px"
            div.style.marginLeft = "800px"

            document.getElementById("body").appendChild(div)

            let btn = document.createElement("button")
            btn.id = "closeArmaClasse"
            btn.style.width = "50px"
            btn.style.height = "50px"
            btn.style.backgroundSize = "cover"
            btn.style.backgroundImage = 'url("static/close.png")';
            btn.style.marginLeft = "1000px"
            

            document.getElementById("ArmaClasseClose").appendChild(btn)

            let h3 = document.createElement("h3");
            h3.id = "ArmaClasseAbout"
            
            h3.innerHTML = _texto3

            document.getElementById("ArmaClasse").appendChild(h3)

            

            btn.onclick = () => {
                btn.remove()
                h3.remove()
                div.remove()
                divC.remove()
            }
         }


function ACChoice() { //Escolha de 3 opções

    if (document.getElementById("div")) return;

    let div = document.createElement("div")
    div.id = "div"
    div.style.width = "200px"
    div.style.height = "300px"
    div.style.marginTop = "30px"


    document.getElementById("body").appendChild(div)

    let btn1 = document.createElement("button")
    btn1.id = "choice1"
    btn1.style.border = "2px solid black"
    btn1.style.width = "0 auto"
    btn1.style.height = "0 auto"
    btn1.style.margin = "10px"
    btn1.textContent = "Ações padrão"

    document.getElementById("div").appendChild(btn1)

    let btn2 = document.createElement("button")
    btn2.id = "choice2"
    btn2.style.border = "2px solid black"
    btn2.style.width = "0 auto"
    btn2.style.height = "0 auto"
    btn2.style.margin = "10px"
    btn2.textContent = "Ações de movimento"

    document.getElementById("div").appendChild(btn2)

    let btn3 = document.createElement("button")
    btn3.id = "choice3"
    btn3.style.border = "2px solid black"
    btn3.style.width = "0 auto"
    btn3.style.height = "0 auto"
    btn3.style.margin = "10px"
    btn3.textContent = "Ações completas e livres"

    document.getElementById("div").appendChild(btn3)

    btn1.onclick = () => {
        btn1.remove()
        btn2.remove()
        btn3.remove()
        div.remove()
        ActionsP()
    }

    btn2.onclick = () => {
        btn1.remove()
        btn2.remove()
        btn3.remove()
        div.remove()
        ActionsM()
    }

    btn3.onclick = () => {
        btn1.remove()
        btn2.remove()
        btn3.remove()
        div.remove()
        ActionsCL()
    }
}

function DMGIR() {
    
            if (document.getElementById("ArmaClasseClose")) return;

            let divC = document.createElement("div"); 
            divC.id = "ArmaClasseClose"
            divC.style.width = "1050px"
            divC.style.height = "50px"
            divC.style.backgroundColor = "gray"
            divC.style.border = "3px solid black"
            divC.style.position = "absolute"
            divC.style.marginTop = "-225px"
            divC.style.marginLeft = "800px"
            document.getElementById("body").appendChild(divC)

            let div = document.createElement("div");
            div.id = "ArmaClasse"
            div.style.width = "1050px"
            div.style.height = "825px"
            div.style.backgroundColor = "gray"
            div.style.marginTop = "-3px"
            div.style.border = "3px solid black"
            div.style.position = "absolute"
            div.style.marginTop = "-175px"
            div.style.marginLeft = "800px"

            document.getElementById("body").appendChild(div)

            let btn = document.createElement("button")
            btn.id = "closeArmaClasse"
            btn.style.width = "50px"
            btn.style.height = "50px"
            btn.style.backgroundSize = "cover"
            btn.style.backgroundImage = 'url("static/close.png")';
            btn.style.marginLeft = "1000px"
            

            document.getElementById("ArmaClasseClose").appendChild(btn)

            let h3 = document.createElement("h3");
            h3.id = "ArmaClasseAbout"
            
            h3.innerHTML = _texto4

            document.getElementById("ArmaClasse").appendChild(h3)

            

            btn.onclick = () => {
                btn.remove()
                h3.remove()
                div.remove()
                divC.remove()
            }
         }

function SEspeciais() {
    
            if (document.getElementById("ArmaClasseClose")) return;

            let divC = document.createElement("div"); 
            divC.id = "ArmaClasseClose"
            divC.style.width = "1050px"
            divC.style.height = "50px"
            divC.style.backgroundColor = "gray"
            divC.style.border = "3px solid black"
            divC.style.position = "absolute"
            divC.style.marginTop = "-225px"
            divC.style.marginLeft = "800px"
            document.getElementById("body").appendChild(divC)

            let div = document.createElement("div");
            div.id = "ArmaClasse"
            div.style.width = "1050px"
            div.style.height = "825px"
            div.style.backgroundColor = "gray"
            div.style.marginTop = "-3px"
            div.style.border = "3px solid black"
            div.style.position = "absolute"
            div.style.marginTop = "-175px"
            div.style.marginLeft = "800px"

            document.getElementById("body").appendChild(div)

            let btn = document.createElement("button")
            btn.id = "closeArmaClasse"
            btn.style.width = "50px"
            btn.style.height = "50px"
            btn.style.backgroundSize = "cover"
            btn.style.backgroundImage = 'url("static/close.png")';
            btn.style.marginLeft = "1000px"
            

            document.getElementById("ArmaClasseClose").appendChild(btn)

            let h3 = document.createElement("h3");
            h3.id = "ArmaClasseAbout"
            
            h3.innerHTML = _texto5

            document.getElementById("ArmaClasse").appendChild(h3)

            

            btn.onclick = () => {
                btn.remove()
                h3.remove()
                div.remove()
                divC.remove()
            }
         }


function Conditions() {
    
            if (document.getElementById("ArmaClasseClose")) return;

            let divC = document.createElement("div"); 
            divC.id = "ArmaClasseClose"
            divC.style.width = "1050px"
            divC.style.height = "50px"
            divC.style.backgroundColor = "gray"
            divC.style.border = "3px solid black"
            divC.style.position = "absolute"
            divC.style.marginTop = "-225px"
            divC.style.marginLeft = "800px"
            document.getElementById("body").appendChild(divC)

            let div = document.createElement("div");
            div.id = "ArmaClasse"
            div.style.width = "1050px"
            div.style.height = "825px"
            div.style.backgroundColor = "gray"
            div.style.marginTop = "-3px"
            div.style.border = "3px solid black"
            div.style.position = "absolute"
            div.style.marginTop = "-175px"
            div.style.marginLeft = "800px"

            document.getElementById("body").appendChild(div)

            let btn = document.createElement("button")
            btn.id = "closeArmaClasse"
            btn.style.width = "50px"
            btn.style.height = "50px"
            btn.style.backgroundSize = "cover"
            btn.style.backgroundImage = 'url("static/close.png")';
            btn.style.marginLeft = "1000px"
            

            document.getElementById("ArmaClasseClose").appendChild(btn)

            let h3 = document.createElement("h3");
            h3.id = "ArmaClasseAbout"
            
            h3.innerHTML = _texto7

            document.getElementById("ArmaClasse").appendChild(h3)

            

            btn.onclick = () => {
                btn.remove()
                h3.remove()
                div.remove()
                divC.remove()
            }
         }


         
function Npcs() {
    
            if (document.getElementById("ArmaClasseClose")) return;

            let divC = document.createElement("div"); 
            divC.id = "ArmaClasseClose"
            divC.style.width = "1050px"
            divC.style.height = "50px"
            divC.style.backgroundColor = "gray"
            divC.style.border = "3px solid black"
            divC.style.position = "absolute"
            divC.style.marginTop = "-225px"
            divC.style.marginLeft = "800px"
            document.getElementById("body").appendChild(divC)

            let div = document.createElement("div");
            div.id = "ArmaClasse"
            div.style.width = "1050px"
            div.style.height = "825px"
            div.style.backgroundColor = "gray"
            div.style.marginTop = "-3px"
            div.style.border = "3px solid black"
            div.style.position = "absolute"
            div.style.marginTop = "-175px"
            div.style.marginLeft = "800px"

            document.getElementById("body").appendChild(div)

            let btn = document.createElement("button")
            btn.id = "closeArmaClasse"
            btn.style.width = "50px"
            btn.style.height = "50px"
            btn.style.backgroundSize = "cover"
            btn.style.backgroundImage = 'url("static/close.png")';
            btn.style.marginLeft = "1000px"
            

            document.getElementById("ArmaClasseClose").appendChild(btn)

            let h3 = document.createElement("h3");
            h3.id = "ArmaClasseAbout"
            
            h3.innerHTML = _texto8

            document.getElementById("ArmaClasse").appendChild(h3)

            

            btn.onclick = () => {
                btn.remove()
                h3.remove()
                div.remove()
                divC.remove()
            }
         }
