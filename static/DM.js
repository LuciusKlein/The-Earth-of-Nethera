console.log("DM.js carregou");

let texto = `  
                        Arco: 1d6 20/x3 médio 2 

                        Rank D - +2 ao mirar ataque e dano
                        Rank C - 2d6
                        Rank B - 2d8+2 ao mirar
                        Rank A - 2d10+2 20/x3
                        Rank S - +5, -2 marg, +1 multiplicador ao mirar

                        Espada 1d8/1d10 19/x2 1,5m 2

                        Rank D - -1 marg
                        Rank C - +2 acerto
                        Rank B - +3 desl
                        Rank A - +5 acerto
                        Rank S - ataque extra

                        Clava 3d4 20/x2 1,5m 2

                        Rank D - 3d6
                        Rank C - 3d8 +1 multiplicador
                        Rank B - -FOR marg
                        Rank A - +10RD
                        Rank S - 3d10

                        Adaga 1d4 20/x3 1,5m 1

                        Rank D - +2 multiplicador
                        Rank C - +5 furtividade
                        Rank B - +5 ataque quando furtivo
                        Rank A - +2 ataques se acertar desprevinido
                        Rank S - +2 multiplicador

                        Bastão 1d6/1d8 20/x2 1,5m 1

                        Rank D - +2 def
                        Rank C - +5 manobra de luta
                        Rank B - 1d8/1d10
                        Rank A - pode atacar até 3 seres desde que estejam em 3m de distancia do monge
                        Rank S - +5 Reflexo, acrobacia, vontade e atletismo

                        Martelo 1d6 20/x2 1,5m 1

                        Rank D - +2 sobrevivencia +2 dano
                        Rank C - +5 sobrevivencia +5 dano
                        Rank B - +10 sobrevivencia +5 ciencia
                        Rank A - +15 sobrevivencia +10 ciencia
                        Rank S - pode aprimorar equipamentos e reparar armas durante cenas quaisquer

                        Foice/Gadanho 3d4 20/x4 1,5m 2

                        Rank D - +1d4
                        Rank C - +2d4
                        Rank B - -2 marg
                        Rank A - a cada 5 de dano recupera 1 pv
                        Rank S - a cada 5 de dano recupera 1 de mana

                        Cajado 1d6 20/x2 1,5m 2

                        Rank D - +2 DT e arcanismo
                        Rank C - +1d6 dano por circulo
                        Rank B - +5 DT e arcanismo
                        Rank A - +1d8 por circulo
                        Rank S - +10 DT e arcanismo

                        Lança 1d6 20/x2 curto 2 
                        
                        Rank D - alcance médio
                        Rank C - 1d8
                        Rank B - 1d10
                        Rank A - espanta animais vorazes
                        Rank S - critico contra natureza voraz
                        `

let texto2 = `
                    Ritual
             `

let texto3 = `
                    Você pode conjurar qualquer magia ou ritual, porém caso conjure um ritual que não tenha vinculo com o elemento ou acesso ao circulo levará dano conforme a tabela a seguir:

                    rituais de 1° circulo: 2d6+2 do elemento conjurado.
                    rituais de 2° circulo 2d8+2 do elemento conjurado. 
                    rituais de 3° circulo 2d10+5 do elemento conjurado.
                    rituais de 4° circulo 2d12+5 do elemento conjurado.

                    Você pode se afinar com todos os elementos desde que tenha os pontos necessários de magia para aprender a magia ou elemento e seus devidos requisitos e máximos.

                    Elemento primordial: 5 pontos.
                    Elemento mesclado: 12 pontos.
                    Elemento aprimorado: 10 pontos.

                    custo de um ritual de 1° circulo = 2 pontos.
                    custo de um ritual de 2° circulo = 4 pontos.
                    custo de um ritual de 3° circulo = 6 pontos.
                    custo de um ritual de 4° circulo = 8 pontos.

                    amaldiçoar uma arma ou equipamento = 4 pontos.

                    poder paranormal = 6 pontos



                    Todos começam com 2 pontos e um elemento primordial qualquer afinado.

                    O arcanista começa com 4 pontos ao invés de 2 normais.

                    Guerreiros ganham 2 pontos a cada nível. Com um máximo de 5 elementos primoridiais, 3 elementos mesclados e 1 elemento aprimorado afinados.

                    Sábios ganham 4 pontos a cada nível. Com um máximo de 7 elementos primoridiais, 5 elementos mesclados e 1 elemento aprimorado afinados.

                    Arcanistas ganham 8 pontos a cada nível. pode ter afinação com todos os elementos.
             `

let texto4 = `
                Elementos e sinergia

                    A representação da Força e Coragem
                    Fogo +2 acerto                                          
                    .
                    Éter +2 em testes de intelecto                          
                    .
                    Água +2 marg submerso                                   
                    .
                    Escuridão +2 em pericias ilícitas                       
                    .
                    Ar +3 desl                                              
                    .
                    Terra +2 def                                            
                    .
                    Sagrado +2 em pericias boas                             
                    .
                    Vida +1d10 em testes de medicina                        
                    .
                    Raio +1d6 em testes de agilidade                        
                    . 
                    Gelo +1d6 em testes de agilidade                        
                    . +1d6 dano de fogo ou água
                    Cristal +2 def                                          
                    . +1d5 dano de gelo 
                    Ferro +2 def                                            
                    . +1d6 dano de magma ou fogo
                    Psíquico +5 em intuição                                 
                    . +1d6 dano de tempo ou escuridão
                    Magma +1d10 dano                                        
                    . +1d6 dano de gelo ou água
                    Sangue +1d10 dano                                       
                    . +1d6 dano de magia
                    Veneno +10 em testes de resistencia a veneno            
                    . +1d6 dano de sangue ou vida
                    Tempo +1d10 RD                                          
                    . +1d6 dano de éter ou raio
                    Natureza +1d10 em testes de sobrevivencia               
                    . +1d6 dano de fogo 

                    `

texto5 = `
Raças, bônus e poderes


    Anão +2 sobrevivencia ou fortitude
    &nbsp&nbsp&nbsp Rápido e baixo, 9desl, +1 AGI, FOR max 3        
    &nbsp&nbsp&nbsp Robusto e baixo, 6desl, +1 pv por lv.  











    Humano +2 sobrevivencia ou vontade        
        Versatilidade, +2 pericias treinadas e 1 pericia perita        
        Adrenalina, ao entrar no estado morrendo, uma vez por combate se não revivido nas proximas 2 rodadas tem direito a um teste de fortitude DT (dano que causou estado morrendo). Porém rodadas até a morte são reduzidos para 2. Essa habilidade só pode ser usada uma vez por dia.    











    Orc +2 luta ou intimidação        
        Casca grossa, +10 em intimidação, -5 diplomacia        
        Máquina de guerra, ataque extra, se o ataque anterior foi um crítico, apenas um ataque extra.     












    Elfo +2 sobrevivencia ou arcanismo        
        Inocência, dormir recupera mana em dobro, +5 diplomacia, -5 em intuição e mais 2 em DT para resistir a testes de vontade        
        Sabedoria Élfica, +1 INT, +3 perícias    












    Minotauro +2 atletismo ou fortitude        
        Carga pesada, cargas tem sempre peso 1, exceto 5 que é 2. E 10 é 5 e assim por diante.        
        Investida derradeira, não sofre penalidade de defesa e atropelar aumenta em 5 na DT.    












    Draconiano +2 arcanismo ou atualidades        
        Estilo komodo, +2 luta, +5 em manobras de combate        
        Estilo naja, +2 reflexo, +2 def    












    Khajiit +2 acrobacia ou furtividade        
        Pata de gato, desl normal furtivo, +2 furtividade        
        criminoso, +5 crime, não precisa de kit para fazer teste    












    Tortuga +2 fortitude ou vontade        
        tanque lento, +5 defesa, -3desl        
        mordida forte, +1 multiplicador, -5 acerto     












    Argoniano +2 furtividade ou percepção        
        aquático, considerado aquático, +1 dado debaixo d'água        
        terrestre, +2d6 corte em mãos e camuflagem total é 75% erro e camuflagem parcial é 50%    












    Meio gigante +2 atletismo ou luta         
        Alvo grande, ao ganhar qualquer fonte de pv máximo, ganha metade extra. em compensação você é considerado grande e tem 6desl.        
        Espirito de montanha, não pode ser abalado/esmorecido ou empurrado/derrubado, uma montanha viva.     












    Suraggel +2 intimidação ou diplomacia        
        Aura indomável, aliados ao redor sofrem ou +2 em def ou +5 no dano        
        Sangue divino, cura acelerada 2, -10 em fortitude.     












    Goblin +2 sobrevivencia ou crime        
        Pickpocket, +5 em testes de ocultar e para perceber crime, + 2 em dt para detectar seu roubo.
        Engenhoso, pode escolher um item de até categoria I para se tornar categoria 0.
`

texto6 = `

Classes

Ao se iniciar no mundo de aventuras um aventureiro deve escolher entre tres grandes caminhos

Batalhador, guerreiro bruto e focado na luta e combate,

Começa com 20 pontos de vida + VIG e a cada lv ganha 4+VIG PV
Começa com 4 pontos de esforço + FOR e a cada lv ganha 4+FOR PE
Começa com 2 pontos de mana + PRE e a cada lv ganha 2+PRE PM
perícias, Luta ou Pontaria, Reflexo ou Fortitude e 1+INT de perícias a escolha
proficiências, Armas simples, táticas e proteções leves

a cada 3 lv você pode pegar poderes de classe;

novos poderes:



Hora Do Sacrifício. Você pode escolher uma nova Reação Especial de Defesa, Proteger.
Se estiver em alcance curto de um aliado que sofrerá um ataque, você pode se deslocar para permanecer adjacente ao aliado e de frente para o inimigo. 
E então o ataque será direcionado à você. Pré-requisito: Treinado em Iniciativa.


Não Vou Cair. Enquanto você estiver no estado Machucado, você pode adicionar seu Vigor em testes de resistência e na Defesa. Pré-requisito: lv 6.


Olha O Muque. Quando for fazer um teste de Presença (Exceto Vontade.), você pode gastar 2 PE para adicionar sua Força neste teste. Pré-requisito: 2 FOR.


Acuidade. Armas leves e de uma mão contam como armas ágeis para você. 
Você recebe +5 em testes de ataque com armas que já contavam como ágeis antes desse poder. Pré-requisitos: Agi 3, lv 6.


Ataque Giratório. Você pode gastar uma ação completa e 2 PE para realizar um ataque corpo a corpo contra todos os seres adjacentes a você,
rolando um teste de ataque contra a Defesa de todos com uma penalidade de -1d20. Se fizer isso, sofre -5 em todos os testes de ataque até seu próximo turno.


Combater com Armas Grandes. Você pode usar duas armas de uma mão com o poder Combater com Duas armas. Pré-requisitos: lv 9, Combater com Duas Armas.


Fúria Controlada. Ao ficar machucado, você recebe resistência a dano 2.


Investida Imparável. Você pode fazer investidas em terreno difícil, mesmo que não tenha uma linha reta pelo solo. Pré-requisitos: treinado em Atletismo.


Mestre do Blefe. Você recebe +5 de Enganação e pode realizar o uso fintar como  uma ação de movimento. Pré-requisitos: treinado em Enganação.


Pausa Crítica. Você pode gastar uma ação completa para analisar os pontos fracos de um alvo para que seu próximo ataque contra ele caso acerte tenha +5 na margem de ameaça.
Pré-requisitos: lv 12, veterano em Tática.


Suplex. Quando usa a manobra agarrar contra um ser, você pode gastar 2 PE. Se fizer isso e vencer contra o teste oposto, você encerra a manobra,
mas arremessa o alvo para trás, lançando ele para um espaço adjacente atrás de você (1,5m), e deixando ele caído e causa 2d6 de impacto. Se você vencer o teste oposto por 5 pontos ou mais,
o alvo não pode se levantar até o início de seu próximo turno e leva 4d6 de impacto. Pré-requisitos: For 3, veterano em Luta.


Disparo Rápido. Uma vez por cena, ao realizar um ataque com uma arma de disparo, você pode gastar 2 PE para realizar um ataque adicional com ela.
Além disso, caso esteja usando a regra opcional de contagem de munição, uma vez por rodada, você pode recarregar uma arma de disparo como uma ação livre,
(este poder não se aplica a armas de fogo). Pré-requisitos: Treinado em Iniciativa.










Versado, profissional, especializado em um assunto ou técnica,

Começa com 16 pontos de vida + VIG e a cada lv ganha 3+VIG PV
Começa com 3 pontos de esforço + FOR e a cada lv ganha 3+FOR PE
Começa com 3 pontos de mana + PRE e a cada lv ganha 3+PRE PM
perícias,7+INT de perícias a escolha
proficiências, Armas simples e proteções leves

a cada 3 lv você pode pegar poderes de classe;

novos poderes:




Memória Fotográfica. Gastando 2 PE, você pode obter um sucesso automático em testes que requer lembrar de algo.


Toxicologia. Você recebe +1d20 em testes de Medicina e Ciências para identificar Venenos e elaborar Antídotos.


Ladrão Experiente. Você recebe +5 em testes de Furtividade e Crime. Pré-requisitos: Treinado em Furtividade e Crime.


Atirador Avançado. Você recebe +2 em testes de ataque e na margem de ameaça de armas táticas de fogo e de disparo. Pré-requisitos: Veterano em Pontaria.


Batalhador Urbano. Você recebe +2 em rolagens de dano e +1 no multiplicador de crítico com armas táticas corpo a corpo e de disparo (exceto de fogo). Pré-requisitos: Veterano em Luta, Ninja Urbano.







Arcanista, sinergizado, aprendiz e acolido pela magia e seus dons milagrosos.

Começa com 12 pontos de vida + VIG e a cada lv ganha 2+VIG PV
Começa com 2 pontos de esforço + FOR e a cada lv ganha 2+FOR PE
Começa com 4 pontos de mana + PRE e a cada lv ganha 4+PRE PM
perícias, Arcanismo e vontade ou religião  e 3+INT de perícias a escolha
proficiências, Armas simples

a cada 3 lv você pode pegar poderes de classe;

novos poderes:

Afinidade Te Favorece. em level 10, você ganha RD 2 contra todos os seus elementos afinados, level 13 aumenta para 5. level 18 aumenta para 10.

Exorcismo Na Porrada. Ao utilizar um ritual ou magia com alcance: Toque e alvo: 1 ser ou 1 pessoa, você pode fazer um ataque corpo-a-corpo adicional em conjunto.

Concentração Aguçada. Você não precisa rolar testes de Vontade para se concentrar em um ritual ou magia em uma condição ruim. Pré-requisitos: lv 12.

Exorcismo. Gastando 2 PE, você é capaz de realizar um teste de Diplomacia ou Religião para acalmar com Ocultismo. 

Leitor de Mentes. Uma vez por cena, pode gastar 1 PE para receber +2 dados em testes de Intuição. Pré-requisitos: Treinado em Intuição.

Ocultado pelo Outro Lado. Você recebe +5 em testes de Furtividade e Crime contra pessoas não treinadas em Ocultismo.

TRILHAS




    Arqueiro +5 pontaria

        lv2  - Olhos de águia 2PE / você foca um ponto específico, podendo causar uma  
                 pequena lesão, você ganha +1 no multiplicador de crítico porém perde -2 
                 de defesa na próxima rodada                         
   
        lv8  - Bifocal 4PE / você faz dois ataques em alvos diferentes, e perde -1d20 no ataque 

        lv13 - Flecha Reta 4PE / a flecha atravessa o alvo causando sangramento por 1d6 
                  rodadas, caso tenha um alvo atrás, acerta ele se passou na defesa, sem 
                  perfurar.

        lv20 - Tiro certo / ao mirar pode gastar 6PE para acertar instantaneamente o alvo.
             Críticos, reduzem pela metade a resistência a dano.





Guerreiro +5 reflexo ou luta

        lv2  - Técnica letal / +2 na margem de ameaça
                            
        lv8  - Revidar 

        lv13 - Força Opressora

        lv20 - Potência Máxima
        




Bárbaro +5 luta ou fortitude

        lv2  - Muro ambulante 4PE / você não pode se mover porém recebe 10RD a todos 
                 ataques físicos, 1d4 rodadas, ou até querer sair.                     

        lv8  - Frenesi / +5 no acerto e no dano, se estiver na metade de seus PV máximos é 
                 10.

        lv13 - Técnica Sublime

        lv20 - Esmagar e Destruir / para cada 5 de dano realizado você causa 1 de dano para 
                  inimigos em volta por uma onda de choque.





Sádico +5 fortitude ou luta

       lv2 - Desviar / ao ser atacado, gasta 4PE para fazer um teste de reflexo contra o de 
               ataque. caso passe desvia. 1 vez por rodada.

       lv8  - Instinto Sanguinário/ 4PE ativa. o efeito dura a cena inteira. você não se controla,
                e só quer bater, você começa com 0 tokens, para cada turno que não bate ou não  
                é hostil, perde 2 pontos, quando ataca, ganha 1 ponto, máximo de 3.
                0 = nada acontece
                menor que 0, -1 dados de dano, -5 ataque, -1FOR
                maior que 0, +1 dados de dano, +5 ataque, +1FOR
                3 = escolha uma condição

                Rápido (ganha 1 ataque extra corpo a corpo de mão)
                Letal (+2 margem, +1 critíco)
                Frenético (RD 5)
                Monstruoso (+ 5 Reflexos, +5 Fortitude)
                Impiedoso (+5 Ataque)

        lv13 -Loucura Eterna / 4PE você grita em loucura, ficando insano em troca no próximo
                 ataque você continua atacando até errar, máximo de 3 golpes de punhos, o 
                 O primeiro ataque é com sua arma após é com seus punhos.

        lv20 - Prazer na dor / ao levar uma quantidade de dano superior a sua fortitude pode 
                  realizar uma ação a seguir:

                   Debilitar, causa um ataque e deixa o debilita um atributo do alvo

                   Decepar, causa um ataque, se for crítico, você arranca um membro, exceto 
                           a cabeça
   
                           Estilhaçar, destrói ossos, causando lento e debilitado DT 30 fortitude evita

                   Traumatizar, causa insanidade no inimigo DT 30 vontade evita
   



    
Ladino +5 furtividade ou crime

        lv2  - Ataque Furtivo
                     
        lv8  - Gatuno / em cenas de furtividade ao passar por 5 ou mais reduz a visibilidade em  
                 1. além do que a própria habilidade proporciona

        lv13 - Sombra Fugaz / não pode ser desprevenido ou vulnerável por furtividade,    
                  consegue se deslocar o dobro em sombras. 

        lv20 - Caçador Invisível / ataques furtivos são mais letais e causam 1d8 ao invés de 
                  1d6, além disso, ganha +5 em testes contra equipamentos ou coisas se não 
                  pessoas ou magia. E não sofre penalidade após atacar.

   



Monge +5 fortitude ou vontade

        lv2  - Concentração / você gasta uma ação padrão se concentrando, recebendo +2 em  
                  defesa e ataque pelo resto da cena 

        lv8  - Técnica ágil / você ataca uma vez e gasta 4PE para realizar dois ataques extras           
                 com seus punhos ou membros.

        lv13 - Perseverança Contínua / para cada ataque bem sucedido no próximo ataque  
                  ganha +2 de acerto, ser atacado encerra o efeito.

        lv20 - Corpo e Alma / uma vez por cena pode gastar 6PE e escolher ou receber +10 
                  em fortitude e vontade pela próxima cena ou reduzir um dano de sanidade ou de 
                  dano físico pela metade. 





Artesão +5 ciência e sobrevivência

        lv2  - Dedos rápidos / com muita destreza você gasta uma ação completa e 2PE e cria    
                 uma gambiarra aleatória lançável e jogue 1d6,

                 1 - Atordoamento 
                 2 - Fragmentação 
                 3 - Fumaça
                 4 - Incendiária 
                 5 - Antipessoal 
                 6 - Sucata. 
                 1 vez por cena.            

        lv8  - Aprimoramento / modificação permanente, DT 20+10 por modificação.

        lv13 - Improvisar 6PE / você aprimora um item temporariamente por 1d4 cenas, 10PE 
                  lv 15 dá dois aprimoramentos.

        lv20 - Preparado para tudo / mesma regras porém ao invés de achar produz, para cada  
                  I de categoria aumenta a DT em 10, categoria 0 10, I 20, II 30... você só pode 
                  produzir 1 vez por cena.
        




Bardo +5 Diplomacia ou Artes

         lv2  - Inspiração / 4 Mana, você inspira um aliado em 9 metros por 1 cena, escolhendo 
                  um benefício:

                   +1d6 em testes de perícias quaisquer
                   Repetir um teste que acabou de falhar.
                   Fascinar, Vontade DT 15 evita.
   
        lv8  - Melodia Etérea / 4 Mana você começa a tocar seu instrumento de preferência, e 
                enquanto você estiver tocando, aliados em 6 metros recebem:

                  +2 em testes quaisquer
                  +1d8 de vida no primeiro turno dentro da área
                  +2 contra testes de resistência
 
        lv13 - Quebrar Barreira do som / você toca insistentemente, causando confusão, DT 22
                  fortitude, seres ao redor incluindo o bardo ficam surdos até o fim da canção.

        lv20 - Aura Bárdica / cantar ou tocar afeta seres em 6 metros, para cada rodada dentro 
                 da aura, a pessoa ganha 2d8 de cura.





 Caçador +5 sobrevivência ou percepção

        lv2 - Marca do Caçador / 2PE Você marca uma criatura com um ataque bem sucedido, 
                atacando essa criatura marcada, você ganha +2 em ataque e +5 no dano, além 
                disso, o efeito dura 1d4 cenas. rastrear essa criatura dá mais 10 pontos no teste.

        lv8  - Armadilheiro / você gasta uma ação completa para criar uma armadilha, Alarme, 
                 Arames, Armadilha de Caça, Fosso, Laços e etc, além disso ganha +5 em testes 
                 contra armadilhas e para produzir elas.

        lv13 - Predador Sanguinário / Você ganha +10 em testes de rastreio, além disso, 
                  marcados, ao serem atacados pela primeira vez sofrem de sangramento ou 
                  debilitado por 1d4 rodadas.

        lv20 - Emoção da Caçada / Você ganha +3 em desl e 5 em luta enquanto tiver um  
                  inimigo marcado. ao atacar um marcado pela primeira vez pode escolher causar 
                  um dano que ignora suas resistências ou deixar o inimigo vulnerável por 1d6 
                  rodadas. atacar um marcado, gastando 6PE pode retirar uma condição boa por 1d4 rodadas.





Feiticeiro +5 arcanismo

        lv2  - Esforço espiritual  /  ao falhar uma magia por 5 ou mais não perde 1 de mana 
                 permanente, mas 5 de mana para cada 1 permanente.

        lv8  - Aprimorar Magia / você gasta a mesma quantidade de mana da magia conjurada, 
                 para aumentar a área ou duração do magia em 1 passo, respeitando o limite de 
                 PE.

        lv13 - Conjuração instantânea / você gasta 6 de mana extra para conjurar uma magia 
                  como ação livre por rodada.

        lv20 - Campo Anti-Magia / 10 Mana você conjura um campo anulador de magia que 
                  drena mana. ninguém pode conjurar rituais ou magias. Todos exceto aliados e o 
                  conjurador, perdem 1d4 de mana por rodada no campo, e você ganha metade 
                  dessa mana drenada temporariamente, com um máximo ganho equivalente a 
                  seu PE por rodada. para criaturas que vivem ou são sustentadas por mana 1d10 
                  de dano por turno dentro do campo será causado. além da mesma sofrer -5 em 
                  tudo.





 Necromante +5 arcanismo ou religião

        lv2  - Mente deturpada / você ganha mais 5 de resistência de dano mental e é imune a  
                 condições de medo, exceto quando pertubado ou insano.

        lv8  - Sugar Vitalidade / qualquer morte em um raio de 12m te dá +5 em teste até a 
                 próxima cena. máximo de 15. mortes de massacres aumentam o bônus para 20.

        lv13 - Dor canalizadora / sempre que receber um dano crítico, ganha +5 em ocultismo 
                 e resistência contra quem te causou o dano por 1 cena, além de poder conjurar 
                 um ritual como reação contra o agressor.

        lv20 - Aura do Pavor / você ganha +15 em intimidação e sua intimidação causa dano 
                 na mente do usuário, ao invés de causar apavorado, a pessoa se entrega ao 
                 medo e fica insana e apavorada.





Druída +5 sobrevivência ou adestramento

        lv2  - Companheiro Animal / você ganha um companheiro animal que te auxiliará nas 
                 missões, ele é considerado um animal-correio.

        lv8  - Terras boas / ganha cura acelerada 2 e +10 em medicina em terras naturais, 
                 como florestas, se não estiver em combate no fim da cena recebe 3d8+2 de cura.

        lv13 - Filho da Floresta / você recebe resistência 10 á efeitos e acontecimentos 
                 naturais. Não se aplica a rituais ou efeitos mágicos, mas sim a fenômenos e 
                 animais.

        lv20 - Forma bestial / 10MANA, você ganha uma forma bestial, e se transforma por 1d4 
                 rodadas em um animal que já tenha visto.





Alquimista +5 arcanismo ou ciência

         lv2 - Degrau em frascos / Você é proficiente em poções e pode produzir poções sem                                   
                 kit.
        lv8  - reações instáveis / você gasta uma ação completa produzindo uma poção, exige 
                 um kit e gasta 2PE, só pode ser feita uma vez por cena, você produz uma poção 
                 simples e causa um dos efeitos a seguir:

                   estimulante: +2 nos próximos 3 testes.
                   neutralizante: anula um efeito qualquer aleatório ativo
                   antibiótico: +5 em fortitude por 1d6 rodadas.

        lv13 - Improvisar ingrediente / você procura ingredientes próximos e sabe o seu devido                  
                 efeito antes de produzir uma poção, além disso pode improvisar efeitos que 
                 tenham relação com o ingrediente achado.

        lv20 - Misturas caóticas / você pode misturar vários efeitos em uma única poção
                  você cria uma poção comum qualquer com um dos seguintes efeitos:
                 Mutação genética: +5 fortitude, +1 FOR ou AGI.
                 Redução Imunológica: reduz a resistencia de um inimigo pela metade por 
                            1 rodada.
                    Solução Ácida: causa 2d10 de dano ácido e causa fraco, fortitude DT 30                                   
                            evita condição





Elemental +5 arcanismo ou fortitude

        lv2  - Canalização / 2 Mana seu corpo é banhado pelo fluxo de um elemento que tenha 
                 afinidade. ganhando +5 em RD contra um elemento e +1d6 de dano desse 
                 elemento, por 1d6 rodadas

        lv8  - Sobrecarga elemental / 4 Mana  Seu dano elemental sobe para 1d10 e seu RD 
                 para 10. além disso, atacar causa uma condição DT 10 + Pe/ro evita. ao fim do 
                 efeito leva 1d10 de dano mágico.

        lv13 - Transfiguração corporal / 4 Mana, partes do seu corpo viram espectros de 
                 elemento, ficando imune a efeitos como lento ou caído, dando dano em seres 
                 envolta ou dobrando deslocamento.

        lv20 - Fluxo fusional / 10 Mana, seu corpo se torna por elementos, se tornando imune a 
                 diversos efeitos com relação ao elemento, suas armas e roupas viram magia, 
                 todo dano é elemental e você ganha tamanho grande. o efeito dura uma cena
`



         function abaArmaClasse() {             //Armas de classe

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
            
            h3.innerHTML = texto

            document.getElementById("ArmaClasse").appendChild(h3)

            

            btn.onclick = () => {
                btn.remove()
                h3.remove()
                div.remove()
                divC.remove()
            }
         }
            
        


    
    

function SMChoice() { //Escolha de 3 opções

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
    btn1.textContent = "Rituais e Magias"

    document.getElementById("div").appendChild(btn1)

    let btn2 = document.createElement("button")
    btn2.id = "choice2"
    btn2.style.border = "2px solid black"
    btn2.style.width = "0 auto"
    btn2.style.height = "0 auto"
    btn2.style.margin = "10px"
    btn2.textContent = "Progressão mágica"

    document.getElementById("div").appendChild(btn2)

    let btn3 = document.createElement("button")
    btn3.id = "choice3"
    btn3.style.border = "2px solid black"
    btn3.style.width = "0 auto"
    btn3.style.height = "0 auto"
    btn3.style.margin = "10px"
    btn3.textContent = "Elementos e sinergia"

    document.getElementById("div").appendChild(btn3)

    btn1.onclick = () => {
        btn1.remove()
        btn2.remove()
        btn3.remove()
        div.remove()
        SMRtMg()
    }

    btn2.onclick = () => {
        btn1.remove()
        btn2.remove()
        btn3.remove()
        div.remove()
        SMPrgsMg()
    }

    btn3.onclick = () => {
        btn1.remove()
        btn2.remove()
        btn3.remove()
        div.remove()
        SMElmtSnrg()
    }
}



function SMRtMg() { //Rituais e Magias

        if (document.getElementById("SMRtMg_divC")) return;

    let divC = document.createElement("div")
    divC.id = "SMRtMg_divC"
    divC.style.width = "1050px"
    divC.style.height = "50px"
    divC.style.marginTop = "10px"
    divC.style.backgroundColor = "gray"
    divC.style.border = "3px solid black"
    divC.style.position = "absolute"
    divC.style.marginTop = "-225px"
    divC.style.marginLeft = "800px"

    document.getElementById("body").appendChild(divC)

    let btnC = document.createElement("button")
    btnC.id = "SMRtMg_buttonC"
    btnC.style.width = "50px"
    btnC.style.height = "50px"
    btnC.style.backgroundSize = "cover"
    btnC.style.backgroundImage = 'url("static/close.png")';
    btnC.style.marginLeft = "1000px"

    document.getElementById("SMRtMg_divC").appendChild(btnC)

    let div = document.createElement("div")
    div.id = "SMRtMg_div"
    div.style.width = "1050px"
    div.style.height = "825px"
    div.style.marginTop = "-3px"
    div.style.backgroundColor = "gray"
    div.style.border = "3px solid black"
    div.style.overflowY = "scroll"
    div.style.position = "absolute"
    div.style.marginTop = "-175px"
    div.style.marginLeft = "800px"

    document.getElementById("body").appendChild(div)

    let h3 = document.createElement("h3")
    h3.id = "SMRtMg_h3"
    h3.innerHTML = texto2
    h3.style.color = "black"

    document.getElementById("SMRtMg_div").appendChild(h3)

    btnC.onclick = () => {

        btnC.remove()
        divC.remove()
        div.remove()
        h3.remove()
        
    }

}


function SMPrgsMg() { //Progressão Mágica

    if (document.getElementById("SMPrgsMg_divC")) return;

    let divC = document.createElement("div")
    divC.id = "SMPrgsMg_divC"
    divC.style.width = "1050px"
    divC.style.height = "50px"
    divC.style.marginTop = "10px"
    divC.style.backgroundColor = "gray"
    divC.style.border = "3px solid black"
    divC.style.position = "absolute"
    divC.style.marginTop = "-225px"
    divC.style.marginLeft = "800px"

    document.getElementById("body").appendChild(divC)

    let btnC = document.createElement("button")
    btnC.id = "SMPrgsMg_buttonC"
    btnC.style.width = "50px"
    btnC.style.height = "50px"
    btnC.style.backgroundSize = "cover"
    btnC.style.backgroundImage = 'url("static/close.png")';
    btnC.style.marginLeft = "1000px"

    document.getElementById("SMPrgsMg_divC").appendChild(btnC)

    let div = document.createElement("div")
    div.id = "SMPrgsMg_div"
    div.style.width = "1050px"
    div.style.height = "825px"
    div.style.marginTop = "-3px"
    div.style.backgroundColor = "gray"
    div.style.border = "3px solid black"
    div.style.position = "absolute"
    div.style.overflowY = "scroll"
    div.style.marginTop = "-175px"
    div.style.marginLeft = "800px"

    document.getElementById("body").appendChild(div)

    let h3 = document.createElement("h3")
    h3.id = "SMPrgsMg_h3"
    h3.innerHTML = texto3
    h3.style.color = "black"

    document.getElementById("SMPrgsMg_div").appendChild(h3)

    btnC.onclick = () => {

        btnC.remove()
        divC.remove()
        div.remove()
        h3.remove()
        
    }
}


function SMElmtSnrg() { //Elementos e Sinergias

        if (document.getElementById("SMElmtSnrg_divC")) return;

    let divC = document.createElement("div")
    divC.id = "SMElmtSnrg_divC"
    divC.style.width = "1050px"
    divC.style.height = "50px"
    divC.style.marginTop = "10px"
    divC.style.backgroundColor = "gray"
    divC.style.border = "3px solid black"
    divC.style.position = "absolute"
    divC.style.marginTop = "-225px"
    divC.style.marginLeft = "800px"

    document.getElementById("body").appendChild(divC)

    let btnC = document.createElement("button")
    btnC.id = "SMElmtSnrg_buttonC"
    btnC.style.width = "50px"
    btnC.style.height = "50px"
    btnC.style.backgroundSize = "cover"
    btnC.style.backgroundImage = 'url("static/close.png")';
    btnC.style.marginLeft = "1000px"

    document.getElementById("SMElmtSnrg_divC").appendChild(btnC)

    let div = document.createElement("div")
    div.id = "SMElmtSnrg_div"
    div.style.width = "1050px"
    div.style.height = "825px"
    div.style.marginTop = "-3px"
    div.style.backgroundColor = "gray"
    div.style.border = "3px solid black"
    div.style.overflowY = "scroll"
    div.style.position = "absolute"
    div.style.marginTop = "-175px"
    div.style.marginLeft = "800px"

    document.getElementById("body").appendChild(div)

    let h3 = document.createElement("h3")
    h3.id = "SMElmtSnrg_h3"
    h3.innerHTML = texto4
    h3.style.color = "black"

    document.getElementById("SMElmtSnrg_div").appendChild(h3)

    btnC.onclick = () => {

        btnC.remove()
        divC.remove()
        div.remove()
        h3.remove()
        
    }

}

function abaRaças_etc() {

    if (document.getElementById("Raças_divC")) return;

    let divC = document.createElement("div")
    divC.id = "Raças_divC"
    divC.style.width = "1050px"
    divC.style.height = "50px"
    divC.style.marginTop = "10px"
    divC.style.backgroundColor = "white"
    divC.style.border = "3px solid black"
    divC.style.position = "absolute"
    divC.style.marginTop = "-225px"
    divC.style.marginLeft = "800px"

    document.getElementById("body").appendChild(divC)

    let btnC = document.createElement("button")
    btnC.id = "Raças_buttonC"
    btnC.style.width = "50px"
    btnC.style.height = "50px"
    btnC.style.backgroundSize = "cover"
    btnC.style.backgroundImage = 'url("static/close.png")';
    btnC.style.backgroundColor = "white"
    btnC.style.marginLeft = "1000px"

    document.getElementById("Raças_divC").appendChild(btnC)

    let div = document.createElement("div")
    div.id = "Raças_div"
    div.style.width = "1050px"
    div.style.height = "825px"
    div.style.marginTop = "-3px"
    div.style.backgroundColor = "white"
    div.style.border = "3px solid black"
    div.style.overflowY = "scroll"
    div.style.position = "absolute"
    div.style.marginTop = "-175px"
    div.style.marginLeft = "800px"
    div.style.position = "relative"
    

    document.getElementById("body").appendChild(div)

    let h3 = document.createElement("h3")
    h3.id = "Raças_h3"
    h3.innerHTML = texto5
    h3.style.color = "black"

    document.getElementById("Raças_div").appendChild(h3)

    let imgDWARF = document.createElement("img")
    imgDWARF.id = "Dwarf_img"
    imgDWARF.src = "./static/dwarf.png"
    imgDWARF.style.maxWidth = "15%"
    imgDWARF.style.position = "absolute"
    imgDWARF.style.marginLeft = "25px"
    imgDWARF.style.marginTop = "-3650px"

    document.getElementById("Raças_div").appendChild(imgDWARF)

    let imgHUMAN = document.createElement("img")
    imgHUMAN.id = "Human_img"
    imgHUMAN.src = "./static/human.png"
    imgHUMAN.style.maxWidth = "20%"
    imgHUMAN.style.position = "absolute"
    imgHUMAN.style.marginLeft = "25px"
    imgHUMAN.style.marginTop = "-3300px"

    document.getElementById("Raças_div").appendChild(imgHUMAN)

    let imgORC = document.createElement("img")
    imgORC.id = "Orc_img"
    imgORC.src = "./static/orc.png"
    imgORC.style.maxWidth = "15%"
    imgORC.style.position = "absolute"
    imgORC.style.marginLeft = "25px"
    imgORC.style.marginTop = "-3000px"

    document.getElementById("Raças_div").appendChild(imgORC)

    let imgELF = document.createElement("img")
    imgELF.id = "Elf_img"
    imgELF.src = "./static/elf.png"
    imgELF.style.maxWidth = "23%"
    imgELF.style.position = "absolute"
    imgELF.style.marginLeft = "25px"
    imgELF.style.marginTop = "-2660px"

    document.getElementById("Raças_div").appendChild(imgELF)

    let imgMINOTAUR = document.createElement("img")
    imgMINOTAUR.id = "Minotaur_img"
    imgMINOTAUR.src = "./static/minotaur.png"
    imgMINOTAUR.style.maxWidth = "18%"
    imgMINOTAUR.style.position = "absolute"
    imgMINOTAUR.style.marginLeft = "25px"
    imgMINOTAUR.style.marginTop = "-2350px"

    document.getElementById("Raças_div").appendChild(imgMINOTAUR)

    let imgDRACONATE = document.createElement("img")
    imgDRACONATE.id = "Draconate_img"
    imgDRACONATE.src = "./static/draconate.png"
    imgDRACONATE.style.maxWidth = "15%"
    imgDRACONATE.style.position = "absolute"
    imgDRACONATE.style.marginLeft = "25px"
    imgDRACONATE.style.marginTop = "-2000px"

    document.getElementById("Raças_div").appendChild(imgDRACONATE)

    let imgKHAJIIT = document.createElement("img")
    imgKHAJIIT.id = "Khajiit_img"
    imgKHAJIIT.src = "./static/khajiit.png"
    imgKHAJIIT.style.maxWidth = "15%"
    imgKHAJIIT.style.position = "absolute"
    imgKHAJIIT.style.marginLeft = "25px"
    imgKHAJIIT.style.marginTop = "-1680px"

    document.getElementById("Raças_div").appendChild(imgKHAJIIT)

    let imgTORTOISE = document.createElement("img")
    imgTORTOISE.id = "Tortoise_img"
    imgTORTOISE.src = "./static/tortoise.png"
    imgTORTOISE.style.maxWidth = "15%"
    imgTORTOISE.style.position = "absolute"
    imgTORTOISE.style.marginLeft = "25px"
    imgTORTOISE.style.marginTop = "-1320px"

    document.getElementById("Raças_div").appendChild(imgTORTOISE)

    let imgARGONIAN = document.createElement("img")
    imgARGONIAN.id = "Argonian_img"
    imgARGONIAN.src = "./static/argonian.png"
    imgARGONIAN.style.maxWidth = "22%"
    imgARGONIAN.style.position = "absolute"
    imgARGONIAN.style.marginLeft = "25px"
    imgARGONIAN.style.marginTop = "-1000px"

    document.getElementById("Raças_div").appendChild(imgARGONIAN)

    let imgGIANT = document.createElement("img")
    imgGIANT.id = "Giant_img"
    imgGIANT.src = "./static/giant.png"
    imgGIANT.style.maxWidth = "25%"
    imgGIANT.style.position = "absolute"
    imgGIANT.style.marginLeft = "25px"
    imgGIANT.style.marginTop = "-670px"

    document.getElementById("Raças_div").appendChild(imgGIANT)

    let imgSURAGGEL = document.createElement("img")
    imgSURAGGEL.id = "Suraggel_img"
    imgSURAGGEL.src = "./static/suraggel.png"
    imgSURAGGEL.style.maxWidth = "20%"
    imgSURAGGEL.style.position = "absolute"
    imgSURAGGEL.style.marginLeft = "25px"
    imgSURAGGEL.style.marginTop = "-330px"

    document.getElementById("Raças_div").appendChild(imgSURAGGEL)

    let imgGOBLIN = document.createElement("img")
    imgGOBLIN.id = "Goblin_img"
    imgGOBLIN.src = "./static/goblin.png"
    imgGOBLIN.style.maxWidth = "22%"
    imgGOBLIN.style.position = "absolute"
    imgGOBLIN.style.marginLeft = "25px"
    imgGOBLIN.style.marginTop = "0px"

    document.getElementById("Raças_div").appendChild(imgGOBLIN)


    btnC.onclick = () => {

        btnC.remove()
        divC.remove()
        div.remove()
        h3.remove()
        
    } 
}


function abaClasses_etc() { //Elementos e Sinergias

        if (document.getElementById("abaClasses_etc_divC")) return;

    let divC = document.createElement("div")
    divC.id = "abaClasses_etc_divC"
    divC.style.width = "1050px"
    divC.style.height = "50px"
    divC.style.marginTop = "10px"
    divC.style.backgroundColor = "white"
    divC.style.border = "3px solid black"
    divC.style.position = "absolute"
    divC.style.marginTop = "-225px"
    divC.style.marginLeft = "800px"

    document.getElementById("body").appendChild(divC)

    let btnC = document.createElement("button")
    btnC.id = "abaClasses_etc_buttonC"
    btnC.style.width = "50px"
    btnC.style.height = "50px"
    btnC.style.backgroundSize = "cover"
    btnC.style.backgroundImage = 'url("static/close.png")';
    btnC.style.backgroundColor = "white"
    btnC.style.marginLeft = "1000px"

    document.getElementById("abaClasses_etc_divC").appendChild(btnC)

    let div = document.createElement("div")
    div.id = "abaClasses_etc_div"
    div.style.width = "1050px"
    div.style.height = "825px"
    div.style.marginTop = "-3px"
    div.style.backgroundColor = "white"
    div.style.border = "3px solid black"
    div.style.overflowY = "scroll"
    div.style.position = "absolute"
    div.style.marginTop = "-175px"
    div.style.marginLeft = "800px"
    div.style.position = "relative"

    document.getElementById("body").appendChild(div)

    let h3 = document.createElement("h3")
    h3.id = "abaClasses_etc_h3"
    h3.innerHTML = texto6
    h3.style.color = "black"

    document.getElementById("abaClasses_etc_div").appendChild(h3)

    let imgARQUEIRO = document.createElement("img")
    imgARQUEIRO.id = "Arqueiro_img"
    imgARQUEIRO.src = "./static/arqueiro.png"
    imgARQUEIRO.style.maxWidth = "22%"
    imgARQUEIRO.style.position = "absolute"
    imgARQUEIRO.style.marginLeft = "800px"
    imgARQUEIRO.style.marginTop = "-6800px"

    document.getElementById("abaClasses_etc_div").appendChild(imgARQUEIRO)

    let imgGUERREIRO = document.createElement("img")
    imgGUERREIRO.id = "Guerreiro_img"
    imgGUERREIRO.src = "./static/guerreiro.png"
    imgGUERREIRO.style.maxWidth = "22%"
    imgGUERREIRO.style.position = "absolute"
    imgGUERREIRO.style.marginLeft = "800px"
    imgGUERREIRO.style.marginTop = "-6400px"

    document.getElementById("abaClasses_etc_div").appendChild(imgGUERREIRO)

    let imgBARBARO = document.createElement("img")
    imgBARBARO.id = "Barbaro_img"
    imgBARBARO.src = "./static/barbaro.png"
    imgBARBARO.style.maxWidth = "30%"
    imgBARBARO.style.position = "absolute"
    imgBARBARO.style.marginLeft = "720px"
    imgBARBARO.style.marginTop = "-6070px"

    document.getElementById("abaClasses_etc_div").appendChild(imgBARBARO)

    let imgSADICO = document.createElement("img")
    imgSADICO.id = "Sadico_img"
    imgSADICO.src = "./static/sádico.png"
    imgSADICO.style.maxWidth = "22%"
    imgSADICO.style.position = "absolute"
    imgSADICO.style.marginLeft = "800px"
    imgSADICO.style.marginTop = "-5600px"

    document.getElementById("abaClasses_etc_div").appendChild(imgSADICO)

    let imgLADINO = document.createElement("img")
    imgLADINO.id = "Ladino_img"
    imgLADINO.src = "./static/ladino.png"
    imgLADINO.style.maxWidth = "22%"
    imgLADINO.style.position = "absolute"
    imgLADINO.style.marginLeft = "800px"
    imgLADINO.style.marginTop = "-4900px"

    document.getElementById("abaClasses_etc_div").appendChild(imgLADINO)

    let imgMONGE = document.createElement("img")
    imgMONGE.id = "Monge_img"
    imgMONGE.src = "./static/monge.png"
    imgMONGE.style.maxWidth = "30%"
    imgMONGE.style.position = "absolute"
    imgMONGE.style.marginLeft = "720px"
    imgMONGE.style.marginTop = "-4490px"

    document.getElementById("abaClasses_etc_div").appendChild(imgMONGE)

    let imgARTESAO = document.createElement("img")
    imgARTESAO.id = "Artesao_img"
    imgARTESAO.src = "./static/artesão.png"
    imgARTESAO.style.maxWidth = "22%"
    imgARTESAO.style.position = "absolute"
    imgARTESAO.style.marginLeft = "800px"
    imgARTESAO.style.marginTop = "-4000px"

    document.getElementById("abaClasses_etc_div").appendChild(imgARTESAO)

    let imgBARDO = document.createElement("img")
    imgBARDO.id = "Bardo_img"
    imgBARDO.src = "./static/bardo.png"
    imgBARDO.style.maxWidth = "30%"
    imgBARDO.style.position = "absolute"
    imgBARDO.style.marginLeft = "720px"
    imgBARDO.style.marginTop = "-3380px"

    document.getElementById("abaClasses_etc_div").appendChild(imgBARDO)

    let imgCACADOR = document.createElement("img")
    imgCACADOR.id = "Cacador_img"
    imgCACADOR.src = "./static/caçador.png"
    imgCACADOR.style.maxWidth = "30%"
    imgCACADOR.style.position = "absolute"
    imgCACADOR.style.marginLeft = "700px"
    imgCACADOR.style.marginTop = "-2850px"

    document.getElementById("abaClasses_etc_div").appendChild(imgCACADOR)

    let imgFEITICEIRO = document.createElement("img")
    imgFEITICEIRO.id = "Feiticeiro_img"
    imgFEITICEIRO.src = "./static/feiticeiro.png"
    imgFEITICEIRO.style.maxWidth = "30%"
    imgFEITICEIRO.style.position = "absolute"
    imgFEITICEIRO.style.marginLeft = "700px"
    imgFEITICEIRO.style.marginTop = "-2300px"

    document.getElementById("abaClasses_etc_div").appendChild(imgFEITICEIRO)

    let imgNECROMANTE = document.createElement("img")
    imgNECROMANTE.id = "Necromante_img"
    imgNECROMANTE.src = "./static/necromante.png"
    imgNECROMANTE.style.maxWidth = "30%"
    imgNECROMANTE.style.position = "absolute"
    imgNECROMANTE.style.marginLeft = "700px"
    imgNECROMANTE.style.marginTop = "-1850px"

    document.getElementById("abaClasses_etc_div").appendChild(imgNECROMANTE)

    let imgDRUIDA = document.createElement("img")
    imgDRUIDA.id = "Druida_img"
    imgDRUIDA.src = "./static/druida.png"
    imgDRUIDA.style.maxWidth = "22%"
    imgDRUIDA.style.position = "absolute"
    imgDRUIDA.style.marginLeft = "800px"
    imgDRUIDA.style.marginTop = "-1450px"

    document.getElementById("abaClasses_etc_div").appendChild(imgDRUIDA)

    let imgALQUIMISTA = document.createElement("img")
    imgALQUIMISTA.id = "Alquimista_img"
    imgALQUIMISTA.src = "./static/Alquimista.png"
    imgALQUIMISTA.style.maxWidth = "22%"
    imgALQUIMISTA.style.position = "absolute"
    imgALQUIMISTA.style.marginLeft = "800px"
    imgALQUIMISTA.style.marginTop = "-900px"

    document.getElementById("abaClasses_etc_div").appendChild(imgALQUIMISTA)

    let imgELEMENTAL = document.createElement("img")
    imgELEMENTAL.id = "Elemental_img"
    imgELEMENTAL.src = "./static/elemental.png"
    imgELEMENTAL.style.maxWidth = "32%"
    imgELEMENTAL.style.position = "absolute"
    imgELEMENTAL.style.marginLeft = "700px"
    imgELEMENTAL.style.marginTop = "-350px"

    document.getElementById("abaClasses_etc_div").appendChild(imgELEMENTAL)


    btnC.onclick = () => {

        btnC.remove()
        divC.remove()
        div.remove()
        h3.remove()
        
    }
}
