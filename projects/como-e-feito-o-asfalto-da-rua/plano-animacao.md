# Plano de animação — Como é feito o asfalto da rua

Uma linha por frase da narração (`frases.json`). Todas as cenas têm pelo menos 2 tipos de animação.

| Frase | A ideia vira... | O que se MOVE | O que FLUI | O que se TRANSFORMA | Quem FAZ | Cenário e plano |
|---|---|---|---|---|---|---|
| 1 "A rua que você pisa não é feita de asfalto." | rua normal, carro passando | carro atravessa | poeira atrás do carro | — | guia aponta para baixo | cidade, plano baixo em travelling |
| 2 "…quatro camadas, e a de cima tem só uns quatro centímetros." | corte da rua abrindo | carro segue ao fundo | — | `rua_camadas` cresce (etapa) | guia fala; etiqueta "4 cm de capa" | cidade, close no bloco em corte |
| 3 "Para descobrir como isso segura um caminhão, você vai construir uma rua." | chega a obra | caminhão basculante entra | poeira | cones aparecem | servente carrega caixa | cidade, plano geral |
| 4 "Primeiro, o chão." | pé de terra | câmera rasante | poeira | — | servente cava | campo/terra, close no chão |
| 5 "Você tira a terra mole e nivela o que sobrou." | escavadeira arrancando terra | escavadeira cava e gira | terra voa da caçamba | monte de terra cresce | servente cava com pá | campo, plano geral |
| 6 "Depois passa um rolo pesado, bem devagar, até a terra ficar dura como concreto." | rolo compactando | rolo avança devagar | poeira levantada | chão alisa | servente aponta | campo, câmera fixa baixa |
| 7 "Essa camada se chama subleito." | corte do pavimento | — | terra assentando | `rua_camadas` etapa sobe até o subleito | engenheira aponta e fala; etiqueta "subleito" | campo, close no corte |
| 8 "Se ela ficar fofa, a rua afunda em poucos meses." | problema: chuva e lama | carro afunda e balança | água cai | chão vira lama | guia surpreso; ícone X; preto e branco | campo, chuva, plano médio |
| 9 "Mas terra sozinha vira lama quando chove." | poça batendo | carro patina | água + bolhas | — | guia de ombros | campo, chuva, close |
| 10 "Então você joga pedra britada por cima e compacta de novo." | caminhão despeja brita | caçamba levanta | brita cai e espalha | monte de brita cresce | servente espalha com pá | campo, plano geral |
| 11 "Essa é a sub-base, que segura a água antes que ela suba." | corte com brita | rolo passa | brita assentando | `rua_camadas` etapa sobe | engenheira aponta; etiqueta "sub-base" | campo, close no corte |
| 12 "Agora vem a base, com pedra escolhida e bem graduada." | pedras de vários tamanhos | pedras rolam | brita sendo despejada | monte cresce | servente cava | campo, close nas pedras |
| 13 "Ela espalha o peso das rodas por toda a largura da pista." | carga se abrindo em leque | carro passa por cima | — | `rua_camadas` completa a base | engenheira aponta; 2 setas para baixo | campo, plano médio |
| 14 "Só que aparece um problema." | pedra seca e dura | — | — | — | engenheira dá de ombros | campo, close |
| 15 "O asfalto não gruda em pedra seca." | líquido escorrendo e não colando | — | asfalto escorre e volta | — | guia surpreso; ícone X; preto e branco | campo, close |
| 16 "Então um caminhão espargidor molha a base com um ligante preto." | espargidor passando | caminhão avança | asfalto jorra dos bicos | faixa preta cresce (rastro) | servente aponta | cidade, plano médio lateral |
| 17 "É essa cola que segura a capa no lugar quando você freia." | close da faixa molhada | carro freia em cima | asfalto brilhando | — | guia fala | cidade, close no asfalto |
| 18 "E o asfalto nem nasce na rua." | rua vazia | câmera se afasta | poeira | — | guia de ombros | cidade, plano geral |
| 19 "Ele é feito numa usina, misturando brita, areia e cimento asfáltico." | usina completa | esteiras e tambor giram | fumaça e fogo | silos abastecendo | engenheira aponta | industrial, plano geral |
| 20 "Tudo é aquecido a mais de cento e cinquenta graus…" | tambor quente | tambor gira | fogo, vapor | massa ficando mole | — | industrial, travelling no tambor |
| 21 "E aqui vai o dado que quase ninguém sabe." | engenheira em close | — | vapor | — | engenheira fala; ícone lâmpada | industrial, close |
| 22 "Essa massa é quase toda pedra: o ligante é só uns cinco por cento." | misturador com pedras | pás girando | brita e asfalto entram | mistura homogênea | servente carrega | industrial, plano médio; destaque "5% DE LIGANTE" |
| 23 "Só que ela esfria rápido." | massa soltando vapor | vapor subindo | vapor | massa esfriando | — | industrial, close |
| 24 "Por isso o caminhão leva a carga coberta com lona, correndo contra o relógio." | caminhão na cidade | caminhão corre | vapor pela lona | — | — | cidade, travelling lateral |
| 25 "Na rua, a vibroacabadora recebe a massa e anda devagar." | máquina chegando | vibroacabadora avança | poeira | — | servente aponta | cidade, plano médio |
| 26 "Ela deixa atrás de si uma faixa lisa, quente e uniforme." | faixa nova crescendo | máquina anda | asfalto cai da caçamba para a máquina; vapor | faixa nova (rastro) | — | cidade, plano médio com deriva |
| 27 "Mas ainda está fofa." | asfalto mole | rolo se aproxima | vapor | — | servente anda | cidade, close baixo |
| 28 "Então entram os rolos compactadores, passando várias vezes." | dois rolos cruzando | rolos vão e voltam | vapor | asfalto fecha | — | cidade, câmera fixa lateral |
| 29 "É agora, no calor, que o asfalto ganha a dureza que aguenta caminhão." | rolo vibrando | rolo passa vibrando | vapor | — | engenheira aponta; ícone V | cidade, plano médio |
| 30 "E o controle é sério: o grau de compactação passa de noventa e cinco por cento." | prancheta e medição | rolo ao fundo | vapor | — | engenheira lê prancheta; etiqueta "95% de compactação" | cidade, plano médio |
| 31 "E tem um detalhe que quase ninguém repara." | rua de perfil | carro ao longe | poeira | — | guia aponta | cidade, câmera baixa |
| 32 "A rua é um pouco mais alta no meio." | perfil do caimento | câmera rasante | — | — | guia aponta; seta para cima | cidade, travelling rasante |
| 33 "Esse caimento leva a água da chuva para o bueiro, e não para cima de você." | chuva escorrendo | carro passa | água corre para os bueiros | — | — | cidade, chuva, seta horizontal |
| 34 "No fim, o asfalto é só a casca de um sanduíche de terra e pedra." | corte girando com carro | carro passa | — | `rua_camadas` gira | engenheira aponta | campo, plano médio com deriva |
| 35 "Agora me diz: você achava que a rua era só asfalto, ou já sabia das camadas?" | pergunta na tela | carro ao fundo | — | — | guia fala | cidade, close |
| 36 "Comenta aqui embaixo." | fecho alegre | carro passa | — | — | guia comemora; criança acena | cidade, plano médio |
