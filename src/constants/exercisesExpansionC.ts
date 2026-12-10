/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ExerciseItem } from '../types';

/**
 * Expansão C da biblioteca de exercícios do TREINO CERTO.
 *
 * 16 exercícios incluídos no CP24 a partir dos prints da biblioteca de outro
 * app enviados pelo Rodrigo: 15 que faltavam no catálogo + 1 adicional
 * (Puxada Articulada unilateral). Nenhum dos 16 existia no catálogo com outro
 * nome equivalente (verificado antes da inclusão: sem "hulk", sem "hammer",
 * sem "wall ball", sem alongamento/mobilidade e sem puxada articulada).
 *
 * Distribuição:
 * - bíceps: 2 (Rosca hulk unilateral na polia e Rosca hulk unilateral)
 * - ombros: 3 (Desenvolvimento articulado aberto, Elevação frontal unilateral
 *   na polia e Elevação lateral neutra com halter)
 * - costas: 2 (Remada hammer neutra unilateral e Puxada Articulada unilateral)
 * - quadríceps: 1 (Leg press articulado)
 * - alongamento_mobilidade (grupo novo do CP24): 7 (5 alongamentos e
 *   2 mobilidades)
 * - corpo_inteiro: 1 (Wall ball)
 *
 * Os exercícios novos seguem o mesmo formato dos demais e usam o placeholder
 * nominal padrão (sem ilustração específica nem vídeo externo validado).
 * Equipamentos aproximados, sem equipamento exato no catálogo de 55 itens:
 * Leg press articulado usa o leg press 45° (máquina de leg press mais
 * próxima) e Puxada Articulada unilateral usa a remada articulada (máquina
 * articulada mais próxima). O Wall ball não tem bola medicinal no catálogo
 * de equipamentos: foi registrado como executável sem equipamento catalogado
 * (a descrição deixa claro que a bola medicinal e a parede são necessárias).
 */
export const EXERCISES_EXPANSION_C: readonly ExerciseItem[] = [
  {
    id: 'ex_biceps_rosca_hulk_unilateral_polia',
    name: 'Rosca hulk unilateral na polia',
    primaryMuscleGroup: 'biceps',
    secondaryMuscleGroups: ['antebracos'],
    compatibleEquipmentIds: ['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia'],
    equipmentAlternatives: [['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia']],
    shortDescription:
      'Rosca unilateral com o braço estendido para o lado na polia, conhecida como rosca hulk, que isola o bíceps com o ombro abduzido e exige controle total da descida.',
    initialPosition:
      'Fique em pé de lado para a polia baixa, com o braço estendido para o lado segurando o puxador, palma voltada para cima e cotovelo levemente flexionado.',
    executionSteps: [
      'Flexione o cotovelo trazendo o puxador em direção ao ombro, sem mover o braço para frente.',
      'Contraia o bíceps no topo do movimento por um instante, mantendo o cotovelo fixo ao lado do corpo.',
      'Desça o puxador de forma controlada até quase estender o braço, sem perder a tensão do bíceps.',
      'Complete todas as repetições de um lado antes de trocar de braço, mantendo o tronco firme e sem balançar.',
    ],
    breathingGuide: 'Expire ao flexionar o cotovelo e inspire durante a descida controlada.',
    commonMistakes: [
      'Balançar o tronco para ajudar a subir a carga.',
      'Deixar o cotovelo subir para frente, tirando o isolamento do bíceps.',
    ],
    safetyTips: [
      'Use carga moderada no início, pois o braço estendido para o lado aumenta a alavanca sobre o cotovelo.',
      'Mantenha o punho neutro e firme para não sobrecarregar o antebraço.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_biceps_rosca_hulk_unilateral',
    name: 'Rosca hulk unilateral',
    primaryMuscleGroup: 'biceps',
    secondaryMuscleGroups: ['antebracos'],
    compatibleEquipmentIds: ['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia'],
    equipmentAlternatives: [['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia']],
    shortDescription:
      'Variação unilateral da rosca hulk com o braço aberto na lateral do corpo, que trabalha o bíceps de um lado por vez e corrige desequilíbrios de força entre os braços.',
    initialPosition:
      'Fique em pé ao lado da polia, com o braço do lado de fora estendido para o lado segurando o puxador, palma para cima e o tronco estável.',
    executionSteps: [
      'Flexione o cotovelo levando a mão em direção ao ombro do mesmo lado, sem girar o tronco.',
      'Segure a contração no topo e sinta o bíceps trabalhar antes de iniciar a descida.',
      'Retorne o braço de forma lenta até a posição estendida, mantendo o cotovelo na mesma linha.',
      'Troque de lado somente após completar a série, mantendo a mesma amplitude nos dois braços.',
    ],
    breathingGuide: 'Expire ao subir o puxador e inspire ao descer de forma controlada.',
    commonMistakes: [
      'Girar o tronco para compensar a falta de força no final da série.',
      'Estender totalmente o cotovelo com tranco no final da descida.',
    ],
    safetyTips: [
      'Ajuste a altura da polia para a linha do quadril, mantendo o cabo alinhado com o braço.',
      'Reduza a carga se sentir dor no cotovelo ou no punho durante o movimento.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_ombros_desenvolvimento_articulado_aberto',
    name: 'Desenvolvimento articulado aberto',
    primaryMuscleGroup: 'ombros',
    secondaryMuscleGroups: ['triceps', 'trapezio'],
    compatibleEquipmentIds: ['std_shoulders_desenvolvimento_maquina'],
    equipmentAlternatives: [['std_shoulders_desenvolvimento_maquina']],
    shortDescription:
      'Desenvolvimento na máquina articulada com pegada aberta, que trabalha o deltoide com trajetória guiada e reduz a sobrecarga na articulação do ombro.',
    initialPosition:
      'Sente-se na máquina de desenvolvimento com as costas apoiadas no encosto, segurando as alavancas com pegada aberta na altura dos ombros.',
    executionSteps: [
      'Empurre as alavancas para cima até quase estender os cotovelos, sem travar a articulação.',
      'Mantenha os cotovelos levemente à frente da linha do corpo durante toda a subida.',
      'Desça as alavancas de forma controlada até a altura dos ombros, sentindo o deltoide alongar.',
      'Repita o movimento sem deixar as alavancas baterem no batente entre as repetições.',
    ],
    breathingGuide: 'Expire ao empurrar as alavancas para cima e inspire durante a descida controlada.',
    commonMistakes: [
      'Arquear a lombar para empurrar mais carga.',
      'Descer as alavancas rápido demais, perdendo o controle da fase excêntrica.',
    ],
    safetyTips: [
      'Ajuste a altura do banco para que as alavancas fiquem na linha dos ombros na posição inicial.',
      'Evite travar os cotovelos no topo para proteger a articulação.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_costas_remada_hammer_neutra_unilateral',
    name: 'Remada hammer neutra unilateral',
    primaryMuscleGroup: 'costas',
    secondaryMuscleGroups: ['biceps', 'trapezio'],
    compatibleEquipmentIds: ['std_back_remada_articulada'],
    equipmentAlternatives: [['std_back_remada_articulada']],
    shortDescription:
      'Remada unilateral na máquina articulada com pegada neutra (martelo), que isola o dorsal de um lado por vez e permite maior amplitude com o tronco estável.',
    initialPosition:
      'Sente-se na máquina de remada articulada com o peito apoiado, segurando a alavanca de um lado com pegada neutra, braço estendido à frente.',
    executionSteps: [
      'Puxe a alavanca em direção ao quadril do mesmo lado, levando o cotovelo para trás do tronco.',
      'Aperte as escápulas no final da puxada e segure a contração por um instante.',
      'Retorne a alavanca de forma controlada até estender o braço, sentindo o dorsal alongar.',
      'Complete a série de um lado antes de trocar, mantendo o peito apoiado e sem girar o tronco.',
    ],
    breathingGuide: 'Expire ao puxar a alavanca e inspire durante o retorno controlado.',
    commonMistakes: [
      'Girar o tronco para ajudar na puxada.',
      'Encolher os ombros em direção às orelhas no final do movimento.',
    ],
    safetyTips: [
      'Mantenha o peito apoiado no suporte para não sobrecarregar a lombar.',
      'Use carga que permita completar a amplitude sem perder o controle da descida.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_ombros_elevacao_frontal_unilateral_polia',
    name: 'Elevação frontal unilateral na polia',
    primaryMuscleGroup: 'ombros',
    secondaryMuscleGroups: ['trapezio'],
    compatibleEquipmentIds: ['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia'],
    equipmentAlternatives: [['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia']],
    shortDescription:
      'Elevação frontal de um braço por vez na polia baixa, com tensão constante no deltoide anterior durante todo o movimento.',
    initialPosition:
      'Fique em pé de costas para a polia baixa, segurando o puxador com uma mão atrás do corpo, palma voltada para baixo e braço estendido.',
    executionSteps: [
      'Eleve o braço à frente até a altura do ombro, mantendo o cotovelo quase estendido.',
      'Segure o braço no topo por um instante, sentindo o deltoide anterior contraído.',
      'Desça o braço de forma controlada até a posição inicial, sem deixar o cabo puxar o ombro.',
      'Complete a série de um lado antes de trocar, mantendo o tronco firme e o abdômen contraído.',
    ],
    breathingGuide: 'Expire ao elevar o braço e inspire ao descer de forma controlada.',
    commonMistakes: [
      'Balançar o tronco para impulsionar o braço para cima.',
      'Elevar o braço acima da altura do ombro, sobrecarregando a articulação.',
    ],
    safetyTips: [
      'Mantenha uma leve flexão no cotovelo para proteger a articulação durante o movimento.',
      'Evite encolher o ombro em direção à orelha durante a elevação.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_ombros_elevacao_lateral_neutra_halter',
    name: 'Elevação lateral neutra com halter',
    primaryMuscleGroup: 'ombros',
    secondaryMuscleGroups: ['trapezio'],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Elevação lateral com halteres em pegada neutra (palmas voltadas para dentro), que trabalha o deltoide lateral com menor rotação interna do ombro.',
    initialPosition:
      'Fique em pé com os pés afastados na largura do quadril, segurando um halter em cada mão ao lado do corpo com as palmas voltadas para dentro.',
    executionSteps: [
      'Eleve os halteres para os lados até a altura dos ombros, mantendo as palmas voltadas para dentro.',
      'Segure no topo por um instante, com os cotovelos levemente acima das mãos.',
      'Desça os halteres de forma controlada até a posição inicial, sem deixar os braços balançarem.',
      'Repita o movimento mantendo o tronco ereto e sem impulso dos joelhos.',
    ],
    breathingGuide: 'Expire ao elevar os halteres e inspire ao descer de forma controlada.',
    commonMistakes: [
      'Usar impulso do tronco e dos joelhos para subir os halteres.',
      'Elevar os ombros em direção às orelhas durante o movimento.',
    ],
    safetyTips: [
      'Use carga leve a moderada: o deltoide lateral é um músculo pequeno e responde melhor ao controle.',
      'Mantenha uma leve flexão nos cotovelos para proteger a articulação.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_quadriceps_leg_press_articulado',
    name: 'Leg press articulado',
    primaryMuscleGroup: 'quadriceps',
    secondaryMuscleGroups: ['gluteos', 'posterior_coxa'],
    compatibleEquipmentIds: ['std_legs_leg_press_45'],
    equipmentAlternatives: [['std_legs_leg_press_45']],
    shortDescription:
      'Leg press na máquina articulada, com trajetória guiada da plataforma, que trabalha quadríceps, glúteos e posterior de coxa com os pés apoiados na plataforma.',
    initialPosition:
      'Sente-se na máquina de leg press com as costas e o quadril apoiados, pés na plataforma na largura dos ombros e joelhos flexionados.',
    executionSteps: [
      'Empurre a plataforma estendendo os joelhos até quase estendê-los por completo, sem travar a articulação.',
      'Mantenha os calcanhares apoiados na plataforma durante toda a extensão.',
      'Desça a plataforma de forma controlada até os joelhos ficarem próximos de 90 graus.',
      'Repita o movimento sem deixar o quadril desencostar do banco na descida.',
    ],
    breathingGuide: 'Expire ao empurrar a plataforma e inspire durante a descida controlada.',
    commonMistakes: [
      'Travar os joelhos no final da extensão.',
      'Deixar o quadril subir do banco na descida, arredondando a lombar.',
    ],
    safetyTips: [
      'Ajuste a posição dos pés na plataforma conforme o conforto dos joelhos e do quadril.',
      'Interrompa a descida se sentir dor nos joelhos ou na lombar.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_alongamento_quadriceps',
    name: 'Alongamento quadríceps',
    primaryMuscleGroup: 'alongamento_mobilidade',
    secondaryMuscleGroups: ['quadriceps'],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Alongamento do quadríceps em pé, puxando o pé em direção ao glúteo, que aumenta a flexibilidade da frente da coxa e alivia a tensão após o treino de pernas.',
    initialPosition:
      'Fique em pé com apoio em uma parede ou banco, flexione um joelho e segure o pé da mesma perna com a mão, trazendo o calcanhar em direção ao glúteo.',
    executionSteps: [
      'Puxe o pé suavemente em direção ao glúteo até sentir o alongamento na frente da coxa.',
      'Mantenha os joelhos alinhados e o quadril neutro, sem arquear a lombar.',
      'Segure a posição de 20 a 30 segundos respirando de forma tranquila.',
      'Solte devagar e repita com a outra perna, mantendo o apoio para não perder o equilíbrio.',
    ],
    breathingGuide: 'Respire de forma lenta e profunda durante todo o alongamento, sem prender a respiração.',
    commonMistakes: [
      'Arquear a lombar para puxar o pé mais para trás.',
      'Deixar os joelhos se afastarem durante o alongamento.',
    ],
    safetyTips: [
      'Alongue até sentir tensão confortável, nunca dor aguda no joelho.',
      'Apoie-se em algo firme se o equilíbrio estiver comprometido.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_alongamento_posterior_coxa',
    name: 'Alongamento posterior de coxa',
    primaryMuscleGroup: 'alongamento_mobilidade',
    secondaryMuscleGroups: ['posterior_coxa'],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Alongamento do posterior de coxa com a perna estendida, que aumenta a flexibilidade dos isquiotibiais e alivia a tensão da parte de trás da perna.',
    initialPosition:
      'Fique em pé com uma perna estendida à frente, calcanhar apoiado no chão e ponta do pé para cima, tronco ereto.',
    executionSteps: [
      'Incline o tronco para frente a partir do quadril, mantendo as costas retas.',
      'Deslize as mãos em direção à perna estendida até sentir o alongamento atrás da coxa.',
      'Segure a posição de 20 a 30 segundos respirando de forma tranquila.',
      'Volte devagar à posição inicial e repita com a outra perna.',
    ],
    breathingGuide: 'Respire de forma lenta e profunda, soltando o ar enquanto aprofunda levemente o alongamento.',
    commonMistakes: [
      'Arredondar as costas para tentar alcançar o pé.',
      'Flexionar o joelho da perna alongada.',
    ],
    safetyTips: [
      'Mantenha a coluna neutra e alongue até a tensão confortável, sem dor.',
      'Não force a amplitude além do limite confortável do quadril.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_alongamento_peitoral',
    name: 'Alongamento peitoral',
    primaryMuscleGroup: 'alongamento_mobilidade',
    secondaryMuscleGroups: ['peito'],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Alongamento do peitoral na parede ou no portal, com o braço estendido, que abre o peito e alivia a tensão dos ombros após o treino de peito.',
    initialPosition:
      'Fique de lado para uma parede ou portal, com o braço estendido para trás na altura do ombro e a palma apoiada na parede.',
    executionSteps: [
      'Gire o tronco lentamente para o lado oposto ao braço apoiado, até sentir o alongamento no peito.',
      'Mantenha o braço estendido e o ombro relaxado, sem encolher em direção à orelha.',
      'Segure a posição de 20 a 30 segundos respirando de forma tranquila.',
      'Volte devagar e repita com o outro lado, mantendo a mesma amplitude.',
    ],
    breathingGuide: 'Respire de forma lenta e profunda durante todo o alongamento, sem prender a respiração.',
    commonMistakes: [
      'Girar o tronco de forma brusca, forçando o ombro.',
      'Deixar o braço acima da linha do ombro, sobrecarregando a articulação.',
    ],
    safetyTips: [
      'Mantenha o braço na altura do ombro ou levemente abaixo para proteger a articulação.',
      'Interrompa se sentir dor aguda no ombro ou no peito.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_alongamento_costas',
    name: 'Alongamento costas',
    primaryMuscleGroup: 'alongamento_mobilidade',
    secondaryMuscleGroups: ['costas', 'lombar'],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Alongamento das costas em pé com apoio, inclinando o tronco para alongar a lombar e a dorsal e aliviar a tensão acumulada da região.',
    initialPosition:
      'Fique em pé de frente para um banco ou mesa, com as mãos apoiadas à frente, pés afastados na largura do quadril e joelhos levemente flexionados.',
    executionSteps: [
      'Empurre o quadril para trás e desça o tronco até ficar quase paralelo ao chão, com os braços estendidos.',
      'Deixe a cabeça alinhada com a coluna e sinta o alongamento da lombar até a dorsal.',
      'Segure a posição de 20 a 30 segundos respirando de forma tranquila.',
      'Suba devagar, enrolando a coluna vértebra por vértebra até ficar em pé.',
    ],
    breathingGuide: 'Respire de forma lenta e profunda, soltando o ar enquanto aprofunda levemente o alongamento.',
    commonMistakes: [
      'Arredondar demais as costas no início do movimento.',
      'Travar a respiração durante o alongamento.',
    ],
    safetyTips: [
      'Mantenha os joelhos levemente flexionados para não sobrecarregar a lombar.',
      'Suba devagar para evitar tontura ao voltar à posição em pé.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_alongamento_gluteo',
    name: 'Alongamento glúteo',
    primaryMuscleGroup: 'alongamento_mobilidade',
    secondaryMuscleGroups: ['gluteos'],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Alongamento do glúteo deitado, com a perna cruzada sobre o joelho, que alivia a tensão do quadril e melhora a mobilidade da região.',
    initialPosition:
      'Deite-se de costas com os joelhos flexionados e os pés apoiados no chão, depois cruze o tornozelo de uma perna sobre o joelho da outra.',
    executionSteps: [
      'Segure a coxa da perna de apoio com as duas mãos e puxe-a suavemente em direção ao peito.',
      'Mantenha a perna cruzada relaxada e sinta o alongamento profundo do glúteo.',
      'Segure a posição de 20 a 30 segundos respirando de forma tranquila.',
      'Solte devagar e repita com a outra perna, mantendo a lombar apoiada no chão.',
    ],
    breathingGuide: 'Respire de forma lenta e profunda durante todo o alongamento, sem prender a respiração.',
    commonMistakes: [
      'Levantar a lombar do chão ao puxar a perna.',
      'Forçar o joelho da perna cruzada para baixo.',
    ],
    safetyTips: [
      'Puxe a perna até a tensão confortável, sem dor no joelho ou no quadril.',
      'Se não alcançar a coxa, use uma faixa ou toalha como apoio.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_mobilidade_quadril_agachamento_profundo',
    name: 'Mobilidade de quadril (agachamento profundo)',
    primaryMuscleGroup: 'alongamento_mobilidade',
    secondaryMuscleGroups: ['quadriceps', 'gluteos'],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Mobilidade de quadril no agachamento profundo, com os cotovelos empurrando os joelhos para fora, que melhora a amplitude do agachamento e a mobilidade do quadril e dos tornozelos.',
    initialPosition:
      'Fique em pé com os pés afastados além da largura dos ombros e as pontas voltadas para fora, depois desça até o agachamento profundo.',
    executionSteps: [
      'Desça até o agachamento profundo mantendo os calcanhares no chão e o peito aberto.',
      'Junte as palmas das mãos na frente do peito e use os cotovelos para empurrar os joelhos para fora.',
      'Segure a posição de 20 a 30 segundos, respirando de forma tranquila e mantendo a coluna alongada.',
      'Suba devagar estendendo as pernas e repita se desejar, sem perder o alinhamento dos joelhos.',
    ],
    breathingGuide: 'Respire de forma lenta e profunda, soltando o ar enquanto aprofunda levemente o agachamento.',
    commonMistakes: [
      'Deixar os calcanhares subirem do chão no agachamento profundo.',
      'Arredondar as costas para descer mais fundo.',
    ],
    safetyTips: [
      'Se não conseguir manter os calcanhares no chão, apoie-os em uma pequena elevação.',
      'Interrompa se sentir dor nos joelhos ou nos tornozelos.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_mobilidade_toracica_deitado',
    name: 'Mobilidade torácica deitado',
    primaryMuscleGroup: 'alongamento_mobilidade',
    secondaryMuscleGroups: ['costas'],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Mobilidade torácica deitado de lado, com rotação do tronco e a perna cruzada, que melhora a rotação da coluna torácica e alivia a rigidez das costas.',
    initialPosition:
      'Deite-se de lado com os joelhos flexionados a 90 graus, a perna de cima cruzada por cima do corpo e os braços estendidos à frente do peito.',
    executionSteps: [
      'Leve o braço de cima em um arco amplo para o lado oposto, girando o tronco e abrindo o peito.',
      'Mantenha os joelhos juntos e a perna cruzada parada, deixando só o tronco girar.',
      'Segure a rotação por alguns segundos respirando de forma tranquila.',
      'Volte devagar à posição inicial e repita do outro lado, mantendo o movimento lento e controlado.',
    ],
    breathingGuide: 'Expire ao girar o tronco e inspire ao voltar, sem pressa.',
    commonMistakes: [
      'Deixar os joelhos se separarem durante a rotação.',
      'Girar o tronco de forma brusca, sem controle.',
    ],
    safetyTips: [
      'Gire apenas até onde o movimento é confortável, sem forçar a coluna.',
      'Mantenha o quadril estável para isolar a rotação na região torácica.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_corpo_inteiro_wall_ball',
    name: 'Wall ball',
    primaryMuscleGroup: 'corpo_inteiro',
    secondaryMuscleGroups: ['quadriceps', 'ombros'],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: false,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Agachamento com arremesso da medicine ball na parede: exercício de corpo inteiro que combina pernas, core e ombros. Exige uma bola medicinal e uma parede livre; não há bola medicinal no catálogo de equipamentos da academia.',
    initialPosition:
      'Fique em pé de frente para uma parede, segurando a medicine ball com as duas mãos na altura do peito, pés afastados na largura dos ombros.',
    executionSteps: [
      'Agache até os quadris ficarem abaixo da linha dos joelhos, mantendo a bola junto ao peito.',
      'Estenda as pernas com força e aproveite o impulso para arremessar a bola para cima na parede.',
      'Receba a bola com as duas mãos na altura do peito, amortecendo com os braços flexionados.',
      'Desça direto para o próximo agachamento, mantendo o ritmo sem pausas entre as repetições.',
    ],
    breathingGuide: 'Expire ao arremessar a bola para cima e inspire ao receber e descer para o agachamento.',
    commonMistakes: [
      'Arremessar a bola só com os braços, sem usar o impulso das pernas.',
      'Receber a bola com os braços estendidos, sobrecarregando os ombros.',
    ],
    safetyTips: [
      'Escolha um peso de bola que permita manter a técnica do arremesso até o final da série.',
      'Certifique-se de que a parede e o espaço ao redor estão livres antes de começar.',
    ],
    externalVideoVerified: false,
  },
  {
    id: 'ex_costas_puxada_articulada_unilateral',
    name: 'Puxada Articulada unilateral',
    primaryMuscleGroup: 'costas',
    secondaryMuscleGroups: ['biceps'],
    compatibleEquipmentIds: ['std_back_remada_articulada'],
    equipmentAlternatives: [['std_back_remada_articulada']],
    shortDescription:
      'Puxada unilateral na máquina articulada, um braço por vez com pegada na alavanca, que isola o dorsal com trajetória guiada e corrige desequilíbrios entre os lados.',
    initialPosition:
      'Sente-se na máquina de puxada articulada com as pernas presas no apoio, segurando a alavanca de um lado com o braço estendido acima da cabeça.',
    executionSteps: [
      'Puxe a alavanca para baixo até a altura do peito, levando o cotovelo em direção ao quadril do mesmo lado.',
      'Aperte o dorsal no final da puxada e segure a contração por um instante.',
      'Retorne a alavanca de forma controlada até estender o braço, sentindo o dorsal alongar.',
      'Complete a série de um lado antes de trocar, mantendo o tronco firme e sem inclinar para o lado.',
    ],
    breathingGuide: 'Expire ao puxar a alavanca para baixo e inspire durante o retorno controlado.',
    commonMistakes: [
      'Inclinar o tronco para o lado para ajudar na puxada.',
      'Deixar o ombro subir em direção à orelha no início do movimento.',
    ],
    safetyTips: [
      'Ajuste o apoio das pernas para manter o quadril firme durante a puxada.',
      'Use carga que permita completar a amplitude sem perder o controle da subida da alavanca.',
    ],
    externalVideoVerified: false,
  },
];
