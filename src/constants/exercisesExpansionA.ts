/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ExerciseItem } from '../types';

/**
 * Expansão A da biblioteca de exercícios do TREINO CERTO.
 *
 * 68 exercícios novos distribuídos em 7 grupos:
 * - antebracos: 12
 * - trapezio: 10
 * - lombar: 10
 * - adutores_abdutores: 12
 * - pescoco: 8
 * - peito: 8
 * - costas: 8
 *
 * Os grupos antebracos, trapezio, lombar, adutores_abdutores e pescoco
 * estreiam nesta expansão; peito e costas recebem variações inéditas.
 */
export const EXERCISES_EXPANSION_A: readonly ExerciseItem[] = [
  {
    id: 'ex_antebracos_rosca_punho_halter_supinada',
    name: 'Rosca de punho com halter (pegada supinada)',
    primaryMuscleGroup: 'antebracos',
    secondaryMuscleGroups: ['biceps'],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Flexão isolada do punho com halter e palma voltada para cima, para fortalecer os flexores do antebraço e melhorar a pegada.',
    initialPosition:
      'Sente-se em um banco com um halter leve em cada mão, apoie os antebraços nas coxas com as palmas voltadas para cima e deixe os punhos livres além da linha dos joelhos.',
    executionSteps: [
      'Mantenha os antebraços imóveis e apoiados nas coxas durante todo o movimento.',
      'Flexione os punhos levantando os halteres o máximo possível sem mover os cotovelos.',
      'Sustente a contração por um segundo no topo, sentindo os flexores do antebraço.',
      'Desça os halteres de forma lenta e controlada até alongar completamente os punhos.',
    ],
    breathingGuide:
      'Expire ao flexionar os punhos para cima e inspire ao descer os halteres controlando o retorno.',
    commonMistakes: [
      'Levantar os antebraços das coxas e transformar a rosca de punho em rosca de bíceps.',
      'Usar carga excessiva e balançar os punhos com impulso em vez de controlar o movimento.',
    ],
    safetyTips: [
      'Comece com cargas leves, pois os flexores do punho são músculos pequenos e se lesionam com sobrecarga brusca.',
      'Interrompa o exercício se sentir dor aguda no punho ou formigamento nos dedos.',
    ],
  },
  {
    id: 'ex_antebracos_rosca_punho_inversa_halter',
    name: 'Rosca de punho inversa com halter',
    primaryMuscleGroup: 'antebracos',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Extensão isolada do punho com halter e palma voltada para baixo, para fortalecer os extensores do antebraço e equilibrar o punho.',
    initialPosition:
      'Sente-se em um banco com um halter leve em cada mão, apoie os antebraços nas coxas com as palmas voltadas para baixo e deixe os punhos livres além da linha dos joelhos.',
    executionSteps: [
      'Mantenha os antebraços firmes e imóveis sobre as coxas durante todo o movimento.',
      'Estenda os punhos levantando o dorso das mãos o máximo possível sem mover os cotovelos.',
      'Sustente a contração por um segundo no topo, sentindo os extensores do antebraço.',
      'Desça os halteres de forma lenta e controlada até alongar os extensores.',
    ],
    breathingGuide:
      'Expire ao estender os punhos para cima e inspire ao descer os halteres controlando o retorno.',
    commonMistakes: [
      'Usar carga maior do que os extensores suportam, encurtando a amplitude do movimento.',
      'Levantar os antebraços das coxas e compensar com os cotovelos.',
    ],
    safetyTips: [
      'Use carga bem leve, pois os extensores do punho são frágeis e o excesso de peso causa dor no cotovelo.',
      'Mantenha o movimento lento e pare ao primeiro sinal de dor no dorso do punho.',
    ],
  },
  {
    id: 'ex_antebracos_rosca_punho_barra_costas',
    name: 'Rosca de punho com barra atrás do corpo',
    primaryMuscleGroup: 'antebracos',
    secondaryMuscleGroups: ['biceps'],
    compatibleEquipmentIds: ['std_general_barras_retas', 'std_general_anilhas'],
    equipmentAlternatives: [
      ['std_general_barras_retas', 'std_general_anilhas'],
    ],
    shortDescription:
      'Flexão de punho com a barra segurada atrás das costas, em pé, para trabalhar os flexores do antebraço com amplitude completa.',
    initialPosition:
      'Fique em pé com a barra segurada atrás do corpo, palmas voltadas para trás e dedos enrolados na barra, braços estendidos e ombros relaxados.',
    executionSteps: [
      'Deixe a barra rolar até a ponta dos dedos, mantendo os braços estendidos.',
      'Enrole os dedos ao redor da barra e flexione os punhos para cima.',
      'Sustente a contração máxima por um segundo no topo do movimento.',
      'Desça a barra de forma controlada, abrindo os dedos até o limite seguro.',
    ],
    breathingGuide:
      'Expire ao flexionar os punhos para cima e inspire ao deixar a barra descer controlando o movimento.',
    commonMistakes: [
      'Flexionar os cotovelos para ajudar a levantar a barra.',
      'Deixar a barra escorregar sem controle na descida, perdendo a tensão.',
    ],
    safetyTips: [
      'Use carga leve e presilhas nas extremidades da barra para evitar que as anilhas deslizem.',
      'Mantenha a postura ereta e não incline o tronco para compensar a carga.',
    ],
  },
  {
    id: 'ex_antebracos_rosca_reversa_barra_w',
    name: 'Rosca reversa com barra W',
    primaryMuscleGroup: 'antebracos',
    secondaryMuscleGroups: ['biceps'],
    compatibleEquipmentIds: ['std_general_barras_w', 'std_general_anilhas'],
    equipmentAlternatives: [['std_general_barras_w', 'std_general_anilhas']],
    shortDescription:
      'Rosca de bíceps com pegada pronada na barra W, que transfere grande parte do esforço para o braquiorradial e os extensores do antebraço.',
    initialPosition:
      'Fique em pé segurando a barra W com pegada pronada nas curvas externas, braços estendidos ao lado do corpo e cotovelos próximos ao tronco.',
    executionSteps: [
      'Flexione os cotovelos levantando a barra em direção aos ombros sem mover os cotovelos para a frente.',
      'Mantenha os punhos firmes e neutros durante toda a subida.',
      'Sustente brevemente a contração no topo, sentindo o antebraço trabalhar.',
      'Desça a barra de forma lenta e controlada até estender quase totalmente os cotovelos.',
    ],
    breathingGuide:
      'Expire ao subir a barra e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Balançar o tronco para ganhar impulso na subida.',
      'Flexionar os punhos para trás, sobrecarregando a articulação do punho.',
    ],
    safetyTips: [
      'Use carga moderada, pois a pegada pronada reduz a força e o punho fica mais vulnerável.',
      'Mantenha os cotovelos fixos ao lado do tronco para não transferir o esforço aos ombros.',
    ],
  },
  {
    id: 'ex_antebracos_rosca_punho_polia_baixa',
    name: 'Rosca de punho na polia baixa',
    primaryMuscleGroup: 'antebracos',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: [
      'std_general_polias_ajustaveis',
      'std_arms_barras_puxadores_polia',
    ],
    equipmentAlternatives: [
      ['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia'],
    ],
    shortDescription:
      'Flexão de punho com tensão constante na polia baixa, ideal para isolar os flexores do antebraço sem sobrecarregar o punho.',
    initialPosition:
      'Ajuste a polia na posição mais baixa, segure a barra ou o puxador com as palmas para cima e apoie os antebraços em um banco ou nas coxas, com os punhos livres.',
    executionSteps: [
      'Mantenha os antebraços imóveis e apoiados durante todo o movimento.',
      'Flexione os punhos puxando o cabo para cima até a contração máxima.',
      'Sustente a contração por um segundo no topo do movimento.',
      'Retorne devagar, deixando o cabo estender os punhos até o alongamento completo.',
    ],
    breathingGuide:
      'Expire ao flexionar os punhos para cima e inspire ao retornar controlando a tensão do cabo.',
    commonMistakes: [
      'Usar carga excessiva e puxar o cabo com os cotovelos em vez dos punhos.',
      'Soltar o cabo rapidamente na descida, perdendo a fase excêntrica.',
    ],
    safetyTips: [
      'Selecione uma carga leve para manter a tensão constante sem dor no punho.',
      'Verifique se o puxador está bem encaixado no cabo antes de iniciar a série.',
    ],
  },
  {
    id: 'ex_antebracos_flexao_punho_elastico',
    name: 'Flexão de punho com elástico',
    primaryMuscleGroup: 'antebracos',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Flexão de punho com elástico de resistência preso ao solo, para fortalecer os flexores do antebraço com tensão progressiva e baixo impacto.',
    initialPosition:
      'Sente-se com o elástico preso sob o pé ou em um ponto baixo, segure a outra extremidade com a palma voltada para cima e apoie o antebraço na coxa.',
    executionSteps: [
      'Mantenha o antebraço apoiado e imóvel sobre a coxa.',
      'Flexione o punho puxando o elástico para cima até a contração máxima.',
      'Sustente a contração por um segundo no topo do movimento.',
      'Retorne devagar, resistindo à tração do elástico até alongar o punho.',
    ],
    breathingGuide:
      'Expire ao flexionar o punho contra o elástico e inspire ao retornar controlando a resistência.',
    commonMistakes: [
      'Usar um elástico muito forte e encurtar a amplitude do movimento.',
      'Levantar o antebraço da coxa e compensar com o cotovelo.',
    ],
    safetyTips: [
      'Escolha um elástico leve e verifique se ele está íntegro, sem rasgos ou desgaste.',
      'Mantenha o elástico sempre sob controle para ele não escapar e atingir o rosto.',
    ],
  },
  {
    id: 'ex_antebracos_extensao_punho_elastico',
    name: 'Extensão de punho com elástico',
    primaryMuscleGroup: 'antebracos',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Extensão de punho com elástico de resistência, para fortalecer os extensores do antebraço e prevenir dores no cotovelo e no punho.',
    initialPosition:
      'Sente-se com o elástico preso sob o pé ou em um ponto baixo, segure a outra extremidade com a palma voltada para baixo e apoie o antebraço na coxa.',
    executionSteps: [
      'Mantenha o antebraço apoiado e imóvel sobre a coxa.',
      'Estenda o punho levantando o dorso da mão contra a resistência do elástico.',
      'Sustente a contração por um segundo no topo do movimento.',
      'Retorne devagar, resistindo à tração do elástico até alongar os extensores.',
    ],
    breathingGuide:
      'Expire ao estender o punho contra o elástico e inspire ao retornar controlando a resistência.',
    commonMistakes: [
      'Usar um elástico muito forte e compensar com o movimento do cotovelo.',
      'Fazer o movimento rápido demais, sem controlar a fase de retorno.',
    ],
    safetyTips: [
      'Escolha um elástico leve e verifique se ele está íntegro, sem rasgos ou desgaste.',
      'Pare o exercício se sentir dor no dorso do punho ou na parte externa do cotovelo.',
    ],
  },
  {
    id: 'ex_antebracos_caminhada_fazendeiro_halteres',
    name: 'Caminhada do fazendeiro com halteres',
    primaryMuscleGroup: 'antebracos',
    secondaryMuscleGroups: ['trapezio'],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Caminhada segurando halteres pesados ao lado do corpo, para desenvolver força de pegada, resistência dos antebraços e estabilidade do tronco.',
    initialPosition:
      'Fique em pé com um halter pesado em cada mão ao lado do corpo, peito aberto, escápulas levemente retraídas e abdômen contraído.',
    executionSteps: [
      'Segure os halteres com firmeza e mantenha os braços estendidos ao lado do corpo.',
      'Caminhe com passos curtos e controlados, mantendo o tronco ereto e o olhar à frente.',
      'Evite balançar os halteres ou inclinar o corpo para os lados durante a caminhada.',
      'Ao final da distância, abaixe os halteres com cuidado, flexionando os joelhos.',
    ],
    breathingGuide:
      'Respire de forma ritmada e constante durante a caminhada, sem prender a respiração.',
    commonMistakes: [
      'Usar carga excessiva e perder a postura, inclinando o tronco para os lados.',
      'Caminhar com passos longos e apressados, balançando os halteres.',
    ],
    safetyTips: [
      'Escolha uma carga que permita manter a postura ereta por toda a distância planejada.',
      'Use um caminho livre de obstáculos e abaixe os halteres com os joelhos flexionados.',
    ],
  },
  {
    id: 'ex_antebracos_suspensao_barra_fixa',
    name: 'Suspensão na barra fixa (dead hang)',
    primaryMuscleGroup: 'antebracos',
    secondaryMuscleGroups: ['costas'],
    compatibleEquipmentIds: ['std_back_barra_fixa', 'std_back_graviton'],
    equipmentAlternatives: [['std_back_barra_fixa'], ['std_back_graviton']],
    isBodyweight: true,
    shortDescription:
      'Suspensão passiva na barra fixa com o corpo pendurado, para fortalecer a pegada, alongar a coluna e preparar os antebraços para a barra fixa.',
    initialPosition:
      'Segure a barra fixa com pegada pronada na largura dos ombros, braços estendidos, e deixe o corpo pendurado com os pés fora do chão.',
    executionSteps: [
      'Segure a barra com firmeza, envolvendo o polegar ao redor da barra.',
      'Relaxe os ombros para baixo, afastando-os das orelhas, sem balançar o corpo.',
      'Mantenha o abdômen levemente contraído e as pernas paradas durante a suspensão.',
      'Sustente a posição pelo tempo planejado e desça com controle, sem soltar a barra de repente.',
    ],
    breathingGuide:
      'Respire de forma calma e ritmada durante toda a suspensão, sem prender a respiração.',
    commonMistakes: [
      'Balançar o corpo para frente e para trás durante a suspensão.',
      'Encolher os ombros em direção às orelhas, perdendo a estabilidade escapular.',
    ],
    safetyTips: [
      'Comece com suspensões curtas e aumente o tempo gradualmente conforme a pegada melhora.',
      'Use um apoio para subir e descer da barra com segurança, sem saltar.',
    ],
  },
  {
    id: 'ex_antebracos_rosca_punho_kettlebell',
    name: 'Rosca de punho com kettlebell',
    primaryMuscleGroup: 'antebracos',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_kettlebells'],
    equipmentAlternatives: [['std_general_kettlebells']],
    shortDescription:
      'Flexão de punho segurando o kettlebell pela alça, com a carga deslocada, para desafiar os flexores do antebraço e a estabilidade do punho.',
    initialPosition:
      'Sente-se em um banco segurando um kettlebell leve pela alça, apoie o antebraço na coxa com a palma para cima e deixe o punho livre além do joelho.',
    executionSteps: [
      'Mantenha o antebraço apoiado e imóvel sobre a coxa.',
      'Flexione o punho levantando o kettlebell até a contração máxima dos flexores.',
      'Sustente a contração por um segundo no topo, controlando o balanço do kettlebell.',
      'Desça o kettlebell de forma lenta e controlada até alongar o punho.',
    ],
    breathingGuide:
      'Expire ao flexionar o punho para cima e inspire ao descer o kettlebell controlando o retorno.',
    commonMistakes: [
      'Deixar o kettlebell balançar livremente, perdendo o controle do movimento.',
      'Levantar o antebraço da coxa para ajudar na subida.',
    ],
    safetyTips: [
      'Use um kettlebell leve, pois a carga deslocada aumenta muito a exigência sobre o punho.',
      'Segure a alça com firmeza e pare se sentir dor ou instabilidade no punho.',
    ],
  },
  {
    id: 'ex_antebracos_pronacao_supinacao_halter',
    name: 'Pronação e supinação de antebraço com halter',
    primaryMuscleGroup: 'antebracos',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Rotação do antebraço com halter segurado pela ponta, para fortalecer pronadores e supinadores e melhorar a estabilidade do punho e do cotovelo.',
    initialPosition:
      'Sente-se em um banco segurando um halter leve por uma das extremidades, com o cotovelo flexionado a 90 graus e o antebraço apoiado na coxa.',
    executionSteps: [
      'Mantenha o cotovelo fixo e o antebraço apoiado durante todo o movimento.',
      'Gire o antebraço lentamente até a palma ficar voltada para baixo (pronação).',
      'Gire o antebraço no sentido oposto até a palma ficar voltada para cima (supinação).',
      'Controle o movimento em toda a amplitude, sem deixar o halter cair para os lados.',
    ],
    breathingGuide:
      'Respire de forma calma e ritmada, expirando ao girar o antebraço em cada sentido.',
    commonMistakes: [
      'Usar um halter pesado demais e compensar girando o ombro junto.',
      'Fazer o movimento rápido demais, sem controlar a rotação.',
    ],
    safetyTips: [
      'Use um halter bem leve, pois a alavanca longa multiplica a carga sobre o punho.',
      'Pare o exercício se sentir dor no punho, no cotovelo ou formigamento na mão.',
    ],
  },
  {
    id: 'ex_antebracos_pinca_anilhas',
    name: 'Pinça de anilhas (plate pinch)',
    primaryMuscleGroup: 'antebracos',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_anilhas'],
    equipmentAlternatives: [['std_general_anilhas']],
    shortDescription:
      'Segurar duas anilhas lisas entre o polegar e os dedos, em pinça, para desenvolver força de preensão dos dedos e resistência dos antebraços.',
    initialPosition:
      'Fique em pé ao lado de um suporte, segure duas anilhas lisas juntas entre o polegar de um lado e os dedos do outro, com o braço estendido ao lado do corpo.',
    executionSteps: [
      'Aperte as anilhas com firmeza entre o polegar e os dedos, sem deixar escorregar.',
      'Levante as anilhas do suporte mantendo o braço estendido ao lado do corpo.',
      'Sustente a pinça pelo tempo planejado, mantendo a postura ereta.',
      'Abaixe as anilhas com controle de volta ao suporte, sem soltá-las de repente.',
    ],
    breathingGuide:
      'Respire de forma calma e ritmada durante a sustentação, sem prender a respiração.',
    commonMistakes: [
      'Usar anilhas com bordas ou revestimento que facilitam a pegada, reduzindo o estímulo.',
      'Apertar com o pulso flexionado, transferindo o esforço para a articulação.',
    ],
    safetyTips: [
      'Faça o exercício sobre uma superfície segura e com os pés afastados das anilhas.',
      'Comece com anilhas leves e aumente a carga somente quando sustentar o tempo alvo com controle.',
    ],
  },
  {
    id: 'ex_trapezio_encolhimento_halteres',
    name: 'Encolhimento com halteres',
    primaryMuscleGroup: 'trapezio',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Elevação isolada dos ombros com halteres ao lado do corpo, para fortalecer a porção superior do trapézio e melhorar a postura.',
    initialPosition:
      'Fique em pé com um halter em cada mão ao lado do corpo, palmas voltadas para as coxas, braços estendidos e coluna ereta.',
    executionSteps: [
      'Eleve os ombros em direção às orelhas, contraindo o trapézio superior.',
      'Sustente a contração máxima por um segundo no topo do movimento.',
      'Desça os ombros de forma lenta e controlada até a posição inicial.',
      'Mantenha os braços estendidos e não flexione os cotovelos durante a série.',
    ],
    breathingGuide:
      'Expire ao elevar os ombros e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Girar os ombros em círculos, o que não aumenta o estímulo e sobrecarrega a articulação.',
      'Flexionar os cotovelos e puxar os halteres com os braços.',
    ],
    safetyTips: [
      'Mantenha a coluna neutra e não incline o tronco para a frente ou para trás.',
      'Use uma carga que permita a amplitude completa sem balançar o corpo.',
    ],
  },
  {
    id: 'ex_trapezio_encolhimento_barra',
    name: 'Encolhimento com barra',
    primaryMuscleGroup: 'trapezio',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_barras_retas', 'std_general_anilhas'],
    equipmentAlternatives: [
      ['std_general_barras_retas', 'std_general_anilhas'],
    ],
    shortDescription:
      'Elevação dos ombros com barra segurada à frente do corpo, para trabalhar o trapézio superior com cargas maiores e progressão segura.',
    initialPosition:
      'Fique em pé segurando a barra com pegada pronada na largura dos ombros, à frente das coxas, braços estendidos e coluna ereta.',
    executionSteps: [
      'Eleve os ombros em direção às orelhas, contraindo o trapézio superior.',
      'Sustente a contração máxima por um segundo no topo do movimento.',
      'Desça a barra de forma lenta e controlada até a posição inicial.',
      'Mantenha os braços estendidos e o tronco imóvel durante toda a série.',
    ],
    breathingGuide:
      'Expire ao elevar os ombros e inspire ao descer a barra controlando o movimento.',
    commonMistakes: [
      'Inclinar o tronco para a frente para ajudar a levantar a barra.',
      'Usar impulso com os joelhos para iniciar a elevação dos ombros.',
    ],
    safetyTips: [
      'Use presilhas nas extremidades da barra para evitar o deslizamento das anilhas.',
      'Mantenha a lombar neutra e não hiperextenda a coluna no topo do movimento.',
    ],
  },
  {
    id: 'ex_trapezio_encolhimento_smith',
    name: 'Encolhimento no Smith',
    primaryMuscleGroup: 'trapezio',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_legs_smith_machine'],
    equipmentAlternatives: [['std_legs_smith_machine']],
    shortDescription:
      'Encolhimento guiado na máquina Smith, que estabiliza a trajetória da barra e permite focar totalmente na contração do trapézio superior.',
    initialPosition:
      'Posicione-se sob a barra do Smith com pegada pronada na largura dos ombros, destrave a barra e deixe os braços estendidos ao lado do corpo.',
    executionSteps: [
      'Eleve os ombros em direção às orelhas, contraindo o trapézio superior.',
      'Sustente a contração máxima por um segundo no topo do movimento.',
      'Desça a barra de forma lenta e controlada até a posição inicial.',
      'Mantenha o tronco ereto e os braços estendidos durante toda a série.',
    ],
    breathingGuide:
      'Expire ao elevar os ombros e inspire ao descer a barra controlando o movimento.',
    commonMistakes: [
      'Flexionar os cotovelos para ajudar a levantar a barra.',
      'Encolher os ombros de forma parcial, sem completar a amplitude.',
    ],
    safetyTips: [
      'Ajuste as travas de segurança do Smith na altura adequada antes de iniciar.',
      'Trave a barra com segurança ao final da série antes de soltar a pegada.',
    ],
  },
  {
    id: 'ex_trapezio_encolhimento_kettlebell_unilateral',
    name: 'Encolhimento unilateral com kettlebell',
    primaryMuscleGroup: 'trapezio',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_kettlebells'],
    equipmentAlternatives: [['std_general_kettlebells']],
    shortDescription:
      'Encolhimento de um ombro por vez com kettlebell, para corrigir desequilíbrios entre os lados e fortalecer o trapézio superior com estabilidade.',
    initialPosition:
      'Fique em pé segurando um kettlebell em uma das mãos ao lado do corpo, braço estendido, coluna ereta e o outro braço relaxado.',
    executionSteps: [
      'Eleve o ombro do lado do kettlebell em direção à orelha, contraindo o trapézio.',
      'Sustente a contração máxima por um segundo no topo do movimento.',
      'Desça o kettlebell de forma lenta e controlada até a posição inicial.',
      'Complete as repetições de um lado antes de trocar para o outro lado.',
    ],
    breathingGuide:
      'Expire ao elevar o ombro e inspire ao descer o kettlebell controlando o movimento.',
    commonMistakes: [
      'Inclinar o tronco para o lado oposto ao kettlebell durante a elevação.',
      'Girar o ombro em círculos em vez de elevar em linha reta.',
    ],
    safetyTips: [
      'Mantenha o tronco ereto e não deixe o corpo inclinar para compensar a carga unilateral.',
      'Use carga moderada para manter a amplitude completa dos dois lados.',
    ],
  },
  {
    id: 'ex_trapezio_encolhimento_elastico',
    name: 'Encolhimento com elástico',
    primaryMuscleGroup: 'trapezio',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Encolhimento com elástico de resistência pisado pelos pés, para trabalhar o trapézio superior com tensão crescente e baixo impacto articular.',
    initialPosition:
      'Fique em pé sobre o centro do elástico, segure as extremidades com as mãos ao lado do corpo e ajuste a tensão com os braços estendidos.',
    executionSteps: [
      'Eleve os ombros em direção às orelhas, contraindo o trapézio superior.',
      'Sustente a contração máxima por um segundo no topo do movimento.',
      'Desça os ombros de forma lenta e controlada, resistindo à tração do elástico.',
      'Mantenha os braços estendidos e o tronco ereto durante toda a série.',
    ],
    breathingGuide:
      'Expire ao elevar os ombros contra o elástico e inspire ao descer controlando a resistência.',
    commonMistakes: [
      'Usar um elástico muito leve, sem tensão suficiente no topo do movimento.',
      'Flexionar os cotovelos e puxar o elástico com os braços.',
    ],
    safetyTips: [
      'Verifique se o elástico está íntegro, sem rasgos, e bem preso sob os pés.',
      'Mantenha os pés firmes no elástico para ele não escapar durante o exercício.',
    ],
  },
  {
    id: 'ex_trapezio_remada_alta_barra_pegada_fechada',
    name: 'Remada alta com barra pegada fechada',
    primaryMuscleGroup: 'trapezio',
    secondaryMuscleGroups: ['ombros'],
    compatibleEquipmentIds: ['std_general_barras_retas', 'std_general_anilhas'],
    equipmentAlternatives: [
      ['std_general_barras_retas', 'std_general_anilhas'],
    ],
    shortDescription:
      'Puxada vertical da barra com pegada fechada até a altura do peito, com cotovelos altos, para trabalhar trapézio superior e deltoides laterais.',
    initialPosition:
      'Fique em pé segurando a barra com pegada pronada mais fechada que a largura dos ombros, braços estendidos à frente das coxas e coluna ereta.',
    executionSteps: [
      'Puxe a barra para cima guiando os cotovelos para os lados e para cima.',
      'Eleve a barra até a altura do peito, mantendo-a próxima ao corpo.',
      'Sustente brevemente a contração no topo, sem elevar os ombros além do necessário.',
      'Desça a barra de forma lenta e controlada até estender os braços.',
    ],
    breathingGuide:
      'Expire ao puxar a barra para cima e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Elevar a barra acima da altura do peito, comprimindo o espaço subacromial do ombro.',
      'Balançar o tronco para ganhar impulso na subida.',
    ],
    safetyTips: [
      'Limite a subida à altura do peito e pare se sentir dor ou pinçamento no ombro.',
      'Use carga moderada e mantenha os punhos neutros para proteger os ombros.',
    ],
  },
  {
    id: 'ex_trapezio_remada_alta_halteres',
    name: 'Remada alta com halteres',
    primaryMuscleGroup: 'trapezio',
    secondaryMuscleGroups: ['ombros'],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Puxada vertical dos halteres até a altura do peito, com cotovelos altos, para trabalhar trapézio e deltoides com liberdade de movimento.',
    initialPosition:
      'Fique em pé com um halter em cada mão à frente das coxas, palmas voltadas para o corpo, braços estendidos e coluna ereta.',
    executionSteps: [
      'Puxe os halteres para cima guiando os cotovelos para os lados e para cima.',
      'Eleve os halteres até a altura do peito, mantendo-os próximos ao corpo.',
      'Sustente brevemente a contração no topo do movimento.',
      'Desça os halteres de forma lenta e controlada até estender os braços.',
    ],
    breathingGuide:
      'Expire ao puxar os halteres para cima e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Elevar os halteres acima da altura do peito, sobrecarregando o ombro.',
      'Balançar o tronco para ganhar impulso na subida.',
    ],
    safetyTips: [
      'Limite a subida à altura do peito e pare se sentir dor ou pinçamento no ombro.',
      'Mantenha os punhos neutros e a lombar estável durante toda a série.',
    ],
  },
  {
    id: 'ex_trapezio_encolhimento_anilhas',
    name: 'Encolhimento com anilhas',
    primaryMuscleGroup: 'trapezio',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_anilhas'],
    equipmentAlternatives: [['std_general_anilhas']],
    shortDescription:
      'Encolhimento segurando anilhas pelas bordas ao lado do corpo, variação simples e eficaz para o trapézio superior sem necessidade de barra.',
    initialPosition:
      'Fique em pé segurando uma anilha em cada mão pelas bordas, ao lado do corpo, braços estendidos e coluna ereta.',
    executionSteps: [
      'Eleve os ombros em direção às orelhas, contraindo o trapézio superior.',
      'Sustente a contração máxima por um segundo no topo do movimento.',
      'Desça as anilhas de forma lenta e controlada até a posição inicial.',
      'Mantenha os braços estendidos e o tronco imóvel durante toda a série.',
    ],
    breathingGuide:
      'Expire ao elevar os ombros e inspire ao descer as anilhas controlando o movimento.',
    commonMistakes: [
      'Segurar as anilhas com os dedos frouxos, deixando-as escorregar.',
      'Girar os ombros em círculos em vez de elevar em linha reta.',
    ],
    safetyTips: [
      'Segure as anilhas com firmeza e faça o exercício longe dos pés, sobre piso seguro.',
      'Use anilhas de peso adequado para manter a amplitude completa do movimento.',
    ],
  },
  {
    id: 'ex_trapezio_encolhimento_polia_baixa',
    name: 'Encolhimento na polia baixa',
    primaryMuscleGroup: 'trapezio',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: [
      'std_general_polias_ajustaveis',
      'std_arms_barras_puxadores_polia',
    ],
    equipmentAlternatives: [
      ['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia'],
    ],
    shortDescription:
      'Encolhimento com tensão constante na polia baixa, para isolar o trapézio superior com controle total da fase excêntrica.',
    initialPosition:
      'Fique em pé de frente para a polia baixa, segure a barra ou o puxador com as mãos ao lado do corpo e braços estendidos.',
    executionSteps: [
      'Eleve os ombros em direção às orelhas, contraindo o trapézio superior.',
      'Sustente a contração máxima por um segundo no topo do movimento.',
      'Desça os ombros de forma lenta e controlada, resistindo à tração do cabo.',
      'Mantenha os braços estendidos e o tronco ereto durante toda a série.',
    ],
    breathingGuide:
      'Expire ao elevar os ombros e inspire ao descer controlando a tensão do cabo.',
    commonMistakes: [
      'Puxar o cabo com os cotovelos flexionados, transformando o encolhimento em remada.',
      'Inclinar o tronco para a frente para ajudar na elevação.',
    ],
    safetyTips: [
      'Verifique se o puxador está bem encaixado no cabo antes de iniciar a série.',
      'Use carga moderada para manter a amplitude completa sem balançar o corpo.',
    ],
  },
  {
    id: 'ex_trapezio_retracao_escapular_barra_fixa',
    name: 'Retração escapular na barra fixa',
    primaryMuscleGroup: 'trapezio',
    secondaryMuscleGroups: ['costas'],
    compatibleEquipmentIds: ['std_back_barra_fixa', 'std_back_graviton'],
    equipmentAlternatives: [['std_back_barra_fixa'], ['std_back_graviton']],
    isBodyweight: true,
    shortDescription:
      'Elevação do corpo na barra fixa apenas com a retração e depressão das escápulas, para fortalecer o trapézio inferior e preparar a barra fixa.',
    initialPosition:
      'Segure a barra fixa com pegada pronada na largura dos ombros, braços estendidos, e deixe o corpo pendurado com os pés fora do chão.',
    executionSteps: [
      'Sem flexionar os cotovelos, puxe as escápulas para baixo e para o centro das costas.',
      'Eleve o corpo alguns centímetros apenas com o movimento das escápulas.',
      'Sustente a posição por um ou dois segundos, sentindo o trapézio inferior trabalhar.',
      'Retorne devagar à suspensão passiva, deixando as escápulas se elevarem com controle.',
    ],
    breathingGuide:
      'Expire ao retrair as escápulas e elevar o corpo, inspire ao retornar à suspensão passiva.',
    commonMistakes: [
      'Flexionar os cotovelos e transformar a retração em uma barra fixa parcial.',
      'Balançar o corpo para ganhar impulso na elevação.',
    ],
    safetyTips: [
      'Mantenha os cotovelos estendidos durante todo o movimento para isolar as escápulas.',
      'Use um apoio para subir e descer da barra com segurança, sem saltar.',
    ],
  },
  {
    id: 'ex_lombar_hiperextensao_banco_regulavel',
    name: 'Hiperextensão lombar no banco regulável',
    primaryMuscleGroup: 'lombar',
    secondaryMuscleGroups: ['gluteos', 'posterior_coxa'],
    compatibleEquipmentIds: ['std_general_bancos_regulaveis'],
    equipmentAlternatives: [['std_general_bancos_regulaveis']],
    shortDescription:
      'Extensão controlada do tronco com o quadril apoiado no banco inclinado, para fortalecer a lombar, os glúteos e o posterior de coxa.',
    initialPosition:
      'Ajuste o banco em inclinação suave, deite-se de bruços com o quadril apoiado na borda do banco, pernas estendidas e pés firmes no chão, braços cruzados no peito.',
    executionSteps: [
      'Deixe o tronco descer de forma controlada até sentir o alongamento da lombar.',
      'Estenda a coluna elevando o tronco até alinhar o corpo, sem hiperextender além da linha neutra.',
      'Sustente brevemente a contração no topo, com glúteos e lombar firmes.',
      'Desça devagar, mantendo o abdômen contraído e a coluna sob controle.',
    ],
    breathingGuide:
      'Expire ao elevar o tronco e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Hiperextender a lombar no topo, arqueando demais a coluna.',
      'Descer o tronco sem controle, usando impulso para subir.',
    ],
    safetyTips: [
      'Mantenha a coluna neutra no topo e nunca force a extensão além do alinhamento natural.',
      'Use apenas o peso corporal no início e peça orientação do instrutor antes de adicionar carga.',
    ],
  },
  {
    id: 'ex_lombar_bom_dia_barra',
    name: 'Bom dia com barra',
    primaryMuscleGroup: 'lombar',
    secondaryMuscleGroups: ['posterior_coxa', 'gluteos'],
    compatibleEquipmentIds: ['std_general_barras_retas', 'std_general_anilhas'],
    equipmentAlternatives: [
      ['std_general_barras_retas', 'std_general_anilhas'],
    ],
    shortDescription:
      'Flexão controlada do quadril com a barra apoiada nos trapézios, para fortalecer a lombar, o posterior de coxa e os glúteos.',
    initialPosition:
      'Fique em pé com a barra apoiada sobre os trapézios, mãos na largura dos ombros, joelhos levemente flexionados e coluna neutra.',
    executionSteps: [
      'Empurre o quadril para trás flexionando o tronco à frente, mantendo a coluna neutra.',
      'Desça até sentir o alongamento do posterior de coxa, sem arredondar a lombar.',
      'Retorne estendendo o quadril e contraindo glúteos e lombar.',
      'Mantenha os joelhos levemente flexionados e o abdômen firme durante todo o movimento.',
    ],
    breathingGuide:
      'Inspire ao descer o tronco e expire ao retornar à posição ereta.',
    commonMistakes: [
      'Arredondar a lombar na descida, perdendo a coluna neutra.',
      'Usar carga excessiva e descer além da amplitude segura.',
    ],
    safetyTips: [
      'Use carga leve no início e priorize a técnica; o bom dia exige lombar forte e controlada.',
      'Peça orientação do instrutor antes de progredir a carga e pare se sentir dor na lombar.',
    ],
  },
  {
    id: 'ex_lombar_bom_dia_halter',
    name: 'Bom dia com halter',
    primaryMuscleGroup: 'lombar',
    secondaryMuscleGroups: ['posterior_coxa', 'gluteos'],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Flexão controlada do quadril segurando um halter junto ao peito, variação segura do bom dia para fortalecer a lombar e o posterior de coxa.',
    initialPosition:
      'Fique em pé segurando um halter vertical junto ao peito, com as duas mãos, joelhos levemente flexionados e coluna neutra.',
    executionSteps: [
      'Empurre o quadril para trás flexionando o tronco à frente, mantendo a coluna neutra.',
      'Desça até sentir o alongamento do posterior de coxa, sem arredondar a lombar.',
      'Retorne estendendo o quadril e contraindo glúteos e lombar.',
      'Mantenha o halter firme junto ao peito e o abdômen contraído.',
    ],
    breathingGuide:
      'Inspire ao descer o tronco e expire ao retornar à posição ereta.',
    commonMistakes: [
      'Arredondar a lombar na descida, perdendo a coluna neutra.',
      'Flexionar demais os joelhos, transformando o movimento em agachamento.',
    ],
    safetyTips: [
      'Use um halter leve no início e aumente a carga somente com a técnica consolidada.',
      'Peça orientação do instrutor se sentir qualquer desconforto na lombar.',
    ],
  },
  {
    id: 'ex_lombar_bom_dia_kettlebell',
    name: 'Bom dia com kettlebell',
    primaryMuscleGroup: 'lombar',
    secondaryMuscleGroups: ['posterior_coxa', 'gluteos'],
    compatibleEquipmentIds: ['std_general_kettlebells'],
    equipmentAlternatives: [['std_general_kettlebells']],
    shortDescription:
      'Flexão controlada do quadril segurando o kettlebell junto ao peito, para fortalecer a lombar, o posterior de coxa e os glúteos.',
    initialPosition:
      'Fique em pé segurando um kettlebell leve pela alça junto ao peito, joelhos levemente flexionados e coluna neutra.',
    executionSteps: [
      'Empurre o quadril para trás flexionando o tronco à frente, mantendo a coluna neutra.',
      'Desça até sentir o alongamento do posterior de coxa, sem arredondar a lombar.',
      'Retorne estendendo o quadril e contraindo glúteos e lombar.',
      'Mantenha o kettlebell firme junto ao peito e o abdômen contraído.',
    ],
    breathingGuide:
      'Inspire ao descer o tronco e expire ao retornar à posição ereta.',
    commonMistakes: [
      'Arredondar a lombar na descida, perdendo a coluna neutra.',
      'Deixar o kettlebell afastar do corpo e puxar os ombros para a frente.',
    ],
    safetyTips: [
      'Use um kettlebell leve no início e aumente a carga somente com a técnica consolidada.',
      'Peça orientação do instrutor se sentir qualquer desconforto na lombar.',
    ],
  },
  {
    id: 'ex_lombar_bom_dia_elastico',
    name: 'Bom dia com elástico',
    primaryMuscleGroup: 'lombar',
    secondaryMuscleGroups: ['posterior_coxa', 'gluteos'],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Flexão controlada do quadril com elástico preso sob os pés e sobre os ombros, para fortalecer a lombar com resistência progressiva e baixo impacto.',
    initialPosition:
      'Fique em pé sobre o centro do elástico, passe-o por trás do pescoço sobre os trapézios, joelhos levemente flexionados e coluna neutra.',
    executionSteps: [
      'Empurre o quadril para trás flexionando o tronco à frente, mantendo a coluna neutra.',
      'Desça até sentir o alongamento do posterior de coxa, sem arredondar a lombar.',
      'Retorne estendendo o quadril contra a resistência do elástico.',
      'Mantenha o abdômen contraído e o elástico estável sobre os ombros.',
    ],
    breathingGuide:
      'Inspire ao descer o tronco e expire ao retornar contra a resistência do elástico.',
    commonMistakes: [
      'Arredondar a lombar na descida, perdendo a coluna neutra.',
      'Deixar o elástico escorregar do pescoço durante o movimento.',
    ],
    safetyTips: [
      'Verifique se o elástico está íntegro e bem posicionado antes de iniciar.',
      'Use um elástico leve no início e peça orientação do instrutor para a técnica.',
    ],
  },
  {
    id: 'ex_lombar_superman_solo',
    name: 'Superman no solo',
    primaryMuscleGroup: 'lombar',
    secondaryMuscleGroups: ['gluteos'],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Elevação simultânea de braços e pernas deitado de bruços, para fortalecer a lombar e os glúteos apenas com o peso corporal.',
    initialPosition:
      'Deite-se de bruços no solo com braços estendidos à frente, pernas estendidas e testa apoiada no chão.',
    executionSteps: [
      'Contraia glúteos e lombar e eleve braços, peito e pernas alguns centímetros do solo.',
      'Sustente a elevação por dois segundos, respirando normalmente.',
      'Desça devagar até apoiar novamente braços e pernas no solo.',
      'Mantenha o pescoço neutro, olhando para o chão durante todo o movimento.',
    ],
    breathingGuide:
      'Expire ao elevar braços e pernas e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Hiperextender o pescoço olhando para a frente durante a elevação.',
      'Elevar as pernas com impulso, sem controlar a lombar.',
    ],
    safetyTips: [
      'Eleve apenas até onde conseguir manter a coluna confortável, sem dor na lombar.',
      'Se sentir dor lombar, reduza a amplitude ou peça orientação do instrutor.',
    ],
  },
  {
    id: 'ex_lombar_stiff_halteres_leve',
    name: 'Stiff leve com halteres',
    primaryMuscleGroup: 'lombar',
    secondaryMuscleGroups: ['posterior_coxa', 'gluteos'],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Stiff com halteres leves e pernas quase estendidas, para fortalecer a lombar e alongar o posterior de coxa com controle total.',
    initialPosition:
      'Fique em pé com um halter leve em cada mão à frente das coxas, joelhos levemente flexionados e coluna neutra.',
    executionSteps: [
      'Empurre o quadril para trás descendo os halteres junto às pernas, mantendo a coluna neutra.',
      'Desça até sentir o alongamento do posterior de coxa, sem arredondar a lombar.',
      'Retorne estendendo o quadril e contraindo glúteos e lombar.',
      'Mantenha os halteres próximos às pernas e o abdômen firme.',
    ],
    breathingGuide:
      'Inspire ao descer os halteres e expire ao retornar à posição ereta.',
    commonMistakes: [
      'Arredondar a lombar na descida, perdendo a coluna neutra.',
      'Estender totalmente os joelhos e travar as articulações.',
    ],
    safetyTips: [
      'Use halteres leves e priorize a técnica; o stiff exige lombar forte e controlada.',
      'Pare o exercício se sentir dor na lombar e peça orientação do instrutor.',
    ],
  },
  {
    id: 'ex_lombar_extensao_lombar_colchonete',
    name: 'Extensão lombar deitado no colchonete',
    primaryMuscleGroup: 'lombar',
    secondaryMuscleGroups: ['gluteos'],
    compatibleEquipmentIds: ['std_general_colchonetes'],
    equipmentAlternatives: [['std_general_colchonetes']],
    isBodyweight: true,
    shortDescription:
      'Extensão do tronco deitado de bruços no colchonete, com as mãos atrás da cabeça, para fortalecer a lombar com o peso corporal.',
    initialPosition:
      'Deite-se de bruços no colchonete com as pernas estendidas, pés apoiados e mãos atrás da cabeça, cotovelos abertos.',
    executionSteps: [
      'Contraia a lombar e eleve o peito do colchonete até a coluna ficar neutra.',
      'Sustente a elevação por dois segundos, respirando normalmente.',
      'Desça devagar até apoiar novamente o peito no colchonete.',
      'Mantenha o pescoço neutro, olhando para o colchonete durante todo o movimento.',
    ],
    breathingGuide:
      'Expire ao elevar o peito e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Hiperextender a lombar no topo, arqueando demais a coluna.',
      'Puxar a cabeça com as mãos, sobrecarregando o pescoço.',
    ],
    safetyTips: [
      'Eleve o tronco apenas até o alinhamento neutro, sem forçar a extensão.',
      'Se sentir dor lombar, reduza a amplitude ou peça orientação do instrutor.',
    ],
  },
  {
    id: 'ex_lombar_extensao_lombar_elastico',
    name: 'Extensão lombar com elástico',
    primaryMuscleGroup: 'lombar',
    secondaryMuscleGroups: ['gluteos'],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Extensão do tronco sentado com elástico preso à frente, para fortalecer a lombar com resistência leve e progressiva.',
    initialPosition:
      'Sente-se no solo com as pernas estendidas, elástico preso em um ponto baixo à frente e segurado junto ao peito com as duas mãos.',
    executionSteps: [
      'Incline o tronco à frente de forma controlada, mantendo a coluna neutra.',
      'Retorne estendendo o tronco contra a resistência do elástico.',
      'Sustente brevemente a contração da lombar no final do movimento.',
      'Mantenha o abdômen contraído e os joelhos levemente flexionados.',
    ],
    breathingGuide:
      'Expire ao estender o tronco contra o elástico e inspire ao inclinar à frente.',
    commonMistakes: [
      'Arredondar a lombar ao inclinar o tronco à frente.',
      'Usar impulso com os braços para puxar o elástico.',
    ],
    safetyTips: [
      'Use um elástico leve e verifique se ele está bem preso antes de iniciar.',
      'Mantenha a coluna neutra e pare se sentir dor na lombar.',
    ],
  },
  {
    id: 'ex_lombar_hiperextensao_unilateral_banco_regulavel',
    name: 'Hiperextensão lombar unilateral no banco regulável',
    primaryMuscleGroup: 'lombar',
    secondaryMuscleGroups: ['gluteos', 'posterior_coxa'],
    compatibleEquipmentIds: ['std_general_bancos_regulaveis'],
    equipmentAlternatives: [['std_general_bancos_regulaveis']],
    shortDescription:
      'Hiperextensão lombar com uma perna de cada vez apoiada no banco, para corrigir desequilíbrios e fortalecer a lombar com foco unilateral.',
    initialPosition:
      'Ajuste o banco em inclinação suave, deite-se de bruços com o quadril apoiado na borda, uma perna estendida com o pé no chão e a outra flexionada para trás.',
    executionSteps: [
      'Deixe o tronco descer de forma controlada até sentir o alongamento da lombar.',
      'Estenda a coluna elevando o tronco até alinhar o corpo, sem hiperextender além da linha neutra.',
      'Sustente brevemente a contração no topo, com glúteos e lombar firmes.',
      'Complete as repetições de um lado antes de trocar a posição das pernas.',
    ],
    breathingGuide:
      'Expire ao elevar o tronco e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Hiperextender a lombar no topo, arqueando demais a coluna.',
      'Girar o quadril para o lado durante a elevação do tronco.',
    ],
    safetyTips: [
      'Mantenha a coluna neutra no topo e use apenas o peso corporal no início.',
      'Peça orientação do instrutor para ajustar o banco e a posição das pernas com segurança.',
    ],
  },
  {
    id: 'ex_adutores_abdutores_aducao_cadeira_adutora',
    name: 'Adução de quadril na cadeira adutora',
    primaryMuscleGroup: 'adutores_abdutores',
    secondaryMuscleGroups: ['quadriceps'],
    compatibleEquipmentIds: ['std_legs_cadeira_adutora'],
    equipmentAlternatives: [['std_legs_cadeira_adutora']],
    shortDescription:
      'Adução guiada das pernas na cadeira adutora, para fortalecer os adutores da coxa com tensão constante e amplitude controlada.',
    initialPosition:
      'Sente-se na cadeira adutora com as costas apoiadas no encosto, joelhos flexionados e a parte interna das pernas encostada nos apoios.',
    executionSteps: [
      'Ajuste a carga e a abertura inicial dos apoios conforme sua mobilidade.',
      'Aproxime as pernas uma da outra, contraindo os adutores até fechar a amplitude.',
      'Sustente a contração por um segundo com as pernas juntas.',
      'Retorne devagar, controlando a abertura até a posição inicial sem deixar as placas baterem.',
    ],
    breathingGuide:
      'Expire ao fechar as pernas e inspire ao abrir controlando o retorno.',
    commonMistakes: [
      'Usar impulso com o tronco para fechar as pernas.',
      'Deixar as placas baterem no retorno, perdendo a tensão muscular.',
    ],
    safetyTips: [
      'Ajuste a abertura inicial para não forçar a virilha além da sua mobilidade.',
      'Use carga moderada e pare se sentir dor aguda na parte interna da coxa.',
    ],
  },
  {
    id: 'ex_adutores_abdutores_abducao_unilateral_cadeira_abdutora',
    name: 'Abdução de quadril unilateral na cadeira abdutora',
    primaryMuscleGroup: 'adutores_abdutores',
    secondaryMuscleGroups: ['gluteos'],
    compatibleEquipmentIds: ['std_legs_cadeira_abdutora'],
    equipmentAlternatives: [['std_legs_cadeira_abdutora']],
    shortDescription:
      'Abdução de uma perna por vez na cadeira abdutora, para corrigir desequilíbrios entre os lados e fortalecer glúteo médio e abdutores.',
    initialPosition:
      'Sente-se na cadeira abdutora com as costas apoiadas, uma perna encostada no apoio e a outra apoiada no chão ao lado do aparelho.',
    executionSteps: [
      'Ajuste a carga e a posição inicial do apoio conforme sua mobilidade.',
      'Empurre o apoio para fora com uma perna, contraindo o glúteo médio.',
      'Sustente a contração por um segundo no ponto de maior abertura.',
      'Retorne devagar, controlando o movimento até a posição inicial.',
    ],
    breathingGuide:
      'Expire ao abrir a perna e inspire ao retornar controlando o movimento.',
    commonMistakes: [
      'Inclinar o tronco para o lado para ajudar a abrir a perna.',
      'Fazer o movimento rápido demais, sem controlar o retorno.',
    ],
    safetyTips: [
      'Mantenha o tronco ereto e apoiado no encosto durante toda a série.',
      'Use carga moderada e complete as repetições de um lado antes de trocar.',
    ],
  },
  {
    id: 'ex_adutores_abdutores_aducao_polia_baixa',
    name: 'Adução de quadril na polia baixa',
    primaryMuscleGroup: 'adutores_abdutores',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: [
      'std_general_polias_ajustaveis',
      'std_arms_barras_puxadores_polia',
    ],
    equipmentAlternatives: [
      ['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia'],
    ],
    shortDescription:
      'Adução de quadril em pé na polia baixa com tornozeleira, para fortalecer os adutores com tensão constante e trabalho unilateral.',
    initialPosition:
      'Fique em pé ao lado da polia baixa com a tornozeleira presa ao tornozelo mais distante, segure o apoio com a mão e mantenha o tronco ereto.',
    executionSteps: [
      'Mantenha a perna de apoio levemente flexionada e o tronco estável.',
      'Puxe a perna com a tornozeleira em direção à linha média do corpo, contraindo os adutores.',
      'Sustente a contração por um segundo com as pernas cruzadas.',
      'Retorne devagar, controlando a tração do cabo até a posição inicial.',
    ],
    breathingGuide:
      'Expire ao aduzir a perna em direção ao corpo e inspire ao retornar controlando o cabo.',
    commonMistakes: [
      'Inclinar o tronco para o lado para ajudar a puxar a perna.',
      'Flexionar demais o joelho da perna que trabalha.',
    ],
    safetyTips: [
      'Verifique se a tornozeleira está bem presa antes de iniciar a série.',
      'Use carga leve para manter o equilíbrio e a técnica correta.',
    ],
  },
  {
    id: 'ex_adutores_abdutores_elevacao_lateral_perna_lado',
    name: 'Elevação lateral de perna deitado de lado',
    primaryMuscleGroup: 'adutores_abdutores',
    secondaryMuscleGroups: ['gluteos'],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Elevação lateral da perna deitado de lado no solo, para fortalecer o glúteo médio e os abdutores apenas com o peso corporal.',
    initialPosition:
      'Deite-se de lado no solo com o corpo alinhado, cabeça apoiada no braço de baixo e a perna de cima estendida.',
    executionSteps: [
      'Mantenha o tronco estável e o quadril empilhado, sem girar para a frente.',
      'Eleve a perna de cima até cerca de 45 graus, contraindo o glúteo médio.',
      'Sustente a elevação por um segundo no topo do movimento.',
      'Desça a perna devagar até quase tocar a perna de baixo, sem apoiar totalmente.',
    ],
    breathingGuide:
      'Expire ao elevar a perna e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Girar o quadril para a frente, transformando a abdução em flexão de quadril.',
      'Elevar a perna com impulso, balançando o corpo.',
    ],
    safetyTips: [
      'Mantenha o quadril empilhado e o abdômen contraído para proteger a lombar.',
      'Faça o movimento lento e pare se sentir dor no quadril ou na lombar.',
    ],
  },
  {
    id: 'ex_adutores_abdutores_aducao_elastico_pe',
    name: 'Adução de quadril com elástico em pé',
    primaryMuscleGroup: 'adutores_abdutores',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Adução de quadril em pé com elástico preso ao tornozelo, para fortalecer os adutores com resistência progressiva e trabalho de equilíbrio.',
    initialPosition:
      'Fique em pé com o elástico preso ao tornozelo de uma perna e a outra extremidade fixada em um ponto baixo ao lado, segurando um apoio com a mão.',
    executionSteps: [
      'Mantenha a perna de apoio levemente flexionada e o tronco ereto.',
      'Puxe a perna com o elástico em direção à linha média do corpo, contraindo os adutores.',
      'Sustente a contração por um segundo com as pernas cruzadas.',
      'Retorne devagar, resistindo à tração do elástico até a posição inicial.',
    ],
    breathingGuide:
      'Expire ao aduzir a perna contra o elástico e inspire ao retornar controlando a resistência.',
    commonMistakes: [
      'Inclinar o tronco para o lado para ajudar a puxar a perna.',
      'Usar um elástico muito forte e perder o equilíbrio.',
    ],
    safetyTips: [
      'Verifique se o elástico está bem preso e íntegro antes de iniciar.',
      'Segure um apoio firme com a mão para manter o equilíbrio durante a série.',
    ],
  },
  {
    id: 'ex_adutores_abdutores_abducao_quatro_apoios_elastico',
    name: 'Abdução de quadril em quatro apoios com elástico',
    primaryMuscleGroup: 'adutores_abdutores',
    secondaryMuscleGroups: ['gluteos'],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Abdução lateral da perna em quatro apoios com elástico, para fortalecer glúteo médio e abdutores com estabilidade do tronco.',
    initialPosition:
      'Fique em quatro apoios com as mãos sob os ombros e os joelhos sob o quadril, elástico preso ao redor das coxas acima dos joelhos.',
    executionSteps: [
      'Mantenha o tronco estável e o abdômen contraído durante todo o movimento.',
      'Eleve uma perna para o lado, mantendo o joelho flexionado a 90 graus.',
      'Sustente a elevação por um segundo, sentindo o glúteo médio trabalhar.',
      'Desça a perna devagar até quase tocar o solo, sem apoiar totalmente.',
    ],
    breathingGuide:
      'Expire ao elevar a perna para o lado e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Girar o quadril e o tronco para o lado ao elevar a perna.',
      'Arquear a lombar durante a elevação da perna.',
    ],
    safetyTips: [
      'Mantenha a lombar neutra e o abdômen contraído para proteger a coluna.',
      'Use um elástico leve e aumente a resistência somente com a técnica consolidada.',
    ],
  },
  {
    id: 'ex_adutores_abdutores_aducao_deitado_colchonete',
    name: 'Adução de quadril deitado no colchonete',
    primaryMuscleGroup: 'adutores_abdutores',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_colchonetes'],
    equipmentAlternatives: [['std_general_colchonetes']],
    isBodyweight: true,
    shortDescription:
      'Adução da perna de baixo deitado de lado no colchonete, para fortalecer os adutores apenas com o peso corporal.',
    initialPosition:
      'Deite-se de lado no colchonete com o corpo alinhado, cabeça apoiada no braço de baixo e a perna de cima flexionada à frente para apoio.',
    executionSteps: [
      'Mantenha o tronco estável e a perna de cima apoiada à frente do corpo.',
      'Eleve a perna de baixo alguns centímetros do colchonete, contraindo os adutores.',
      'Sustente a elevação por um segundo no topo do movimento.',
      'Desça a perna devagar até quase tocar o colchonete, sem apoiar totalmente.',
    ],
    breathingGuide:
      'Expire ao elevar a perna de baixo e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Girar o quadril para a frente durante a elevação da perna.',
      'Usar impulso com o tronco para levantar a perna.',
    ],
    safetyTips: [
      'Mantenha o quadril empilhado e o abdômen contraído para proteger a lombar.',
      'Faça o movimento lento e pare se sentir dor na virilha ou no quadril.',
    ],
  },
  {
    id: 'ex_adutores_abdutores_elevacao_lateral_perna_pe',
    name: 'Elevação lateral de perna em pé com apoio',
    primaryMuscleGroup: 'adutores_abdutores',
    secondaryMuscleGroups: ['gluteos'],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Elevação lateral da perna em pé com apoio em uma cadeira ou parede, para fortalecer glúteo médio e abdutores com trabalho de equilíbrio.',
    initialPosition:
      'Fique em pé ao lado de uma cadeira ou parede, segure o apoio com uma mão, pés juntos e tronco ereto.',
    executionSteps: [
      'Mantenha a perna de apoio levemente flexionada e o tronco ereto.',
      'Eleve a perna livre para o lado até cerca de 45 graus, sem girar o quadril.',
      'Sustente a elevação por um segundo no topo do movimento.',
      'Desça a perna devagar até quase tocar o solo, sem apoiar totalmente.',
    ],
    breathingGuide:
      'Expire ao elevar a perna para o lado e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Inclinar o tronco para o lado oposto ao elevar a perna.',
      'Girar o quadril para a frente, transformando a abdução em flexão.',
    ],
    safetyTips: [
      'Segure um apoio firme para manter o equilíbrio durante toda a série.',
      'Mantenha a lombar neutra e pare se sentir dor no quadril.',
    ],
  },
  {
    id: 'ex_adutores_abdutores_agachamento_sumo_kettlebell',
    name: 'Agachamento sumô com kettlebell',
    primaryMuscleGroup: 'adutores_abdutores',
    secondaryMuscleGroups: ['quadriceps', 'gluteos'],
    compatibleEquipmentIds: ['std_general_kettlebells'],
    equipmentAlternatives: [['std_general_kettlebells']],
    shortDescription:
      'Agachamento com pernas bem afastadas e kettlebell segurado à frente, para fortalecer adutores, quadríceps e glúteos.',
    initialPosition:
      'Fique em pé com as pernas bem afastadas e os pés apontados para fora, segurando um kettlebell com as duas mãos à frente do corpo.',
    executionSteps: [
      'Flexione os joelhos e o quadril descendo o kettlebell em direção ao solo.',
      'Mantenha o peito aberto e os joelhos alinhados com a ponta dos pés.',
      'Desça até as coxas ficarem paralelas ao solo ou até sua mobilidade permitir.',
      'Empurre o chão com os pés e retorne à posição inicial, contraindo glúteos e adutores.',
    ],
    breathingGuide:
      'Inspire ao descer no agachamento e expire ao subir empurrando o chão.',
    commonMistakes: [
      'Deixar os joelhos caírem para dentro durante a descida.',
      'Arredondar a lombar ao descer com o kettlebell.',
    ],
    safetyTips: [
      'Use um kettlebell leve no início e mantenha a coluna neutra durante todo o movimento.',
      'Mantenha os joelhos alinhados com os pés para proteger as articulações.',
    ],
  },
  {
    id: 'ex_adutores_abdutores_afundo_lateral_halteres',
    name: 'Afundo lateral com foco nos adutores',
    primaryMuscleGroup: 'adutores_abdutores',
    secondaryMuscleGroups: ['quadriceps', 'gluteos'],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Afundo para o lado com halteres, para fortalecer adutores, quadríceps e glúteos com trabalho unilateral e mobilidade de quadril.',
    initialPosition:
      'Fique em pé com um halter em cada mão ao lado do corpo, pés juntos e tronco ereto.',
    executionSteps: [
      'Dê um passo largo para o lado e flexione o joelho dessa perna, empurrando o quadril para trás.',
      'Mantenha a outra perna estendida e o peito aberto durante a descida.',
      'Desça até sentir o alongamento dos adutores da perna estendida.',
      'Empurre o chão com o pé da perna flexionada e retorne à posição inicial.',
    ],
    breathingGuide:
      'Inspire ao descer no afundo lateral e expire ao retornar à posição inicial.',
    commonMistakes: [
      'Deixar o joelho da perna de apoio cair para dentro.',
      'Arredondar a lombar ao descer no afundo.',
    ],
    safetyTips: [
      'Use halteres leves no início e dê passos controlados para não perder o equilíbrio.',
      'Mantenha a coluna neutra e pare se sentir dor no joelho ou na virilha.',
    ],
  },
  {
    id: 'ex_adutores_abdutores_prancha_copenhague',
    name: 'Prancha de Copenhague',
    primaryMuscleGroup: 'adutores_abdutores',
    secondaryMuscleGroups: ['abdomen_core'],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Prancha lateral com a perna de cima apoiada em um banco, para fortalecer os adutores e o core com alta exigência isométrica.',
    initialPosition:
      'Deite-se de lado no solo com a perna de cima apoiada em um banco baixo e o cotovelo de baixo apoiado no chão, corpo alinhado.',
    executionSteps: [
      'Apoie o cotovelo e o antebraço no solo, com o ombro alinhado ao cotovelo.',
      'Eleve o quadril do solo, formando uma linha reta dos ombros aos pés.',
      'Mantenha a perna de cima apoiada no banco e a de baixo suspensa, contraindo os adutores.',
      'Sustente a posição pelo tempo planejado e desça com controle.',
    ],
    breathingGuide:
      'Respire de forma calma e ritmada durante a sustentação, sem prender a respiração.',
    commonMistakes: [
      'Deixar o quadril cair, perdendo o alinhamento do corpo.',
      'Girar o tronco para a frente durante a sustentação.',
    ],
    safetyTips: [
      'Comece com tempos curtos e aumente gradualmente; é um exercício de alta exigência para os adutores.',
      'Pare se sentir dor aguda na virilha e peça orientação do instrutor antes de progredir.',
    ],
  },
  {
    id: 'ex_adutores_abdutores_afundo_lateral_kettlebell',
    name: 'Afundo lateral com kettlebell',
    primaryMuscleGroup: 'adutores_abdutores',
    secondaryMuscleGroups: ['quadriceps', 'gluteos'],
    compatibleEquipmentIds: ['std_general_kettlebells'],
    equipmentAlternatives: [['std_general_kettlebells']],
    shortDescription:
      'Afundo para o lado segurando um kettlebell junto ao peito, para fortalecer adutores, quadríceps e glúteos com trabalho unilateral.',
    initialPosition:
      'Fique em pé segurando um kettlebell com as duas mãos junto ao peito, pés juntos e tronco ereto.',
    executionSteps: [
      'Dê um passo largo para o lado e flexione o joelho dessa perna, empurrando o quadril para trás.',
      'Mantenha a outra perna estendida e o peito aberto durante a descida.',
      'Desça até sentir o alongamento dos adutores da perna estendida.',
      'Empurre o chão com o pé da perna flexionada e retorne à posição inicial.',
    ],
    breathingGuide:
      'Inspire ao descer no afundo lateral e expire ao retornar à posição inicial.',
    commonMistakes: [
      'Deixar o joelho da perna de apoio cair para dentro.',
      'Arredondar a lombar ao descer no afundo.',
    ],
    safetyTips: [
      'Use um kettlebell leve no início e dê passos controlados para não perder o equilíbrio.',
      'Mantenha a coluna neutra e pare se sentir dor no joelho ou na virilha.',
    ],
  },
  {
    id: 'ex_pescoco_flexao_isometrica_mao',
    name: 'Flexão de pescoço isométrica com a mão',
    primaryMuscleGroup: 'pescoco',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Flexão isométrica do pescoço contra a resistência da própria mão na testa, para fortalecer os flexores cervicais com total segurança.',
    initialPosition:
      'Sente-se ereto em uma cadeira com os pés apoiados no chão, apoie a palma de uma mão na testa e mantenha o olhar à frente.',
    executionSteps: [
      'Empurre a testa contra a palma da mão com força leve e constante.',
      'Resista com a mão para que a cabeça não se mova durante o esforço.',
      'Sustente a contração por cinco a dez segundos, respirando normalmente.',
      'Relaxe completamente por alguns segundos antes de repetir a contração.',
    ],
    breathingGuide:
      'Respire normalmente durante a contração, sem prender a respiração.',
    commonMistakes: [
      'Aplicar força excessiva e mover a cabeça durante a isometria.',
      'Prender a respiração durante a sustentação da contração.',
    ],
    safetyTips: [
      'Use apenas força leve e pare imediatamente se sentir dor, tontura ou formigamento.',
      'Faça este exercício somente com orientação do instrutor se tiver histórico de problema cervical.',
    ],
  },
  {
    id: 'ex_pescoco_extensao_isometrica_mao',
    name: 'Extensão de pescoço isométrica com a mão',
    primaryMuscleGroup: 'pescoco',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Extensão isométrica do pescoço contra a resistência da própria mão atrás da cabeça, para fortalecer os extensores cervicais.',
    initialPosition:
      'Sente-se ereto em uma cadeira com os pés apoiados no chão, apoie as palmas das mãos entrelaçadas atrás da cabeça e mantenha o olhar à frente.',
    executionSteps: [
      'Empurre a parte de trás da cabeça contra as mãos com força leve e constante.',
      'Resista com as mãos para que a cabeça não se mova durante o esforço.',
      'Sustente a contração por cinco a dez segundos, respirando normalmente.',
      'Relaxe completamente por alguns segundos antes de repetir a contração.',
    ],
    breathingGuide:
      'Respire normalmente durante a contração, sem prender a respiração.',
    commonMistakes: [
      'Aplicar força excessiva e mover a cabeça para trás durante a isometria.',
      'Prender a respiração durante a sustentação da contração.',
    ],
    safetyTips: [
      'Use apenas força leve e pare imediatamente se sentir dor, tontura ou formigamento.',
      'Faça este exercício somente com orientação do instrutor se tiver histórico de problema cervical.',
    ],
  },
  {
    id: 'ex_pescoco_flexao_lateral_isometrica_mao',
    name: 'Flexão lateral de pescoço isométrica com a mão',
    primaryMuscleGroup: 'pescoco',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Flexão lateral isométrica do pescoço contra a resistência da própria mão, para fortalecer os músculos laterais do pescoço.',
    initialPosition:
      'Sente-se ereto em uma cadeira com os pés apoiados no chão, apoie a palma de uma mão na lateral da cabeça, acima da orelha.',
    executionSteps: [
      'Empurre a lateral da cabeça contra a palma da mão com força leve e constante.',
      'Resista com a mão para que a cabeça não se mova durante o esforço.',
      'Sustente a contração por cinco a dez segundos, respirando normalmente.',
      'Relaxe e repita do outro lado, completando os dois lados da série.',
    ],
    breathingGuide:
      'Respire normalmente durante a contração, sem prender a respiração.',
    commonMistakes: [
      'Aplicar força excessiva e inclinar a cabeça durante a isometria.',
      'Elevar o ombro do lado que trabalha, compensando o esforço.',
    ],
    safetyTips: [
      'Use apenas força leve e pare imediatamente se sentir dor, tontura ou formigamento.',
      'Faça este exercício somente com orientação do instrutor se tiver histórico de problema cervical.',
    ],
  },
  {
    id: 'ex_pescoco_rotacao_isometrica_mao',
    name: 'Rotação de pescoço isométrica com a mão',
    primaryMuscleGroup: 'pescoco',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Rotação isométrica do pescoço contra a resistência da própria mão na lateral da cabeça, para fortalecer os rotadores cervicais.',
    initialPosition:
      'Sente-se ereto em uma cadeira com os pés apoiados no chão, apoie a palma de uma mão na lateral da cabeça, acima da orelha, com o cotovelo à frente.',
    executionSteps: [
      'Tente girar a cabeça para o lado da mão com força leve e constante.',
      'Resista com a mão para que a cabeça não gire durante o esforço.',
      'Sustente a contração por cinco a dez segundos, respirando normalmente.',
      'Relaxe e repita do outro lado, completando os dois lados da série.',
    ],
    breathingGuide:
      'Respire normalmente durante a contração, sem prender a respiração.',
    commonMistakes: [
      'Aplicar força excessiva e girar a cabeça durante a isometria.',
      'Girar o tronco junto para compensar a resistência da mão.',
    ],
    safetyTips: [
      'Use apenas força leve e pare imediatamente se sentir dor, tontura ou formigamento.',
      'Faça este exercício somente com orientação do instrutor se tiver histórico de problema cervical.',
    ],
  },
  {
    id: 'ex_pescoco_flexao_elastico_leve',
    name: 'Flexão de pescoço com elástico leve',
    primaryMuscleGroup: 'pescoco',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Flexão lenta do pescoço contra um elástico leve preso atrás da cabeça, para fortalecer os flexores cervicais com carga mínima.',
    initialPosition:
      'Sente-se ereto em uma cadeira, passe o elástico leve ao redor da parte de trás da cabeça e segure as extremidades com as mãos à frente.',
    executionSteps: [
      'Mantenha o tronco ereto e os ombros relaxados durante todo o movimento.',
      'Flexione o pescoço lentamente, levando o queixo em direção ao peito.',
      'Sustente a posição por dois segundos no final da flexão.',
      'Retorne devagar à posição inicial, resistindo à tração do elástico.',
    ],
    breathingGuide:
      'Expire ao flexionar o pescoço e inspire ao retornar controlando o elástico.',
    commonMistakes: [
      'Usar um elástico forte demais e forçar a flexão do pescoço.',
      'Mover o tronco junto, transformando a flexão cervical em flexão de tronco.',
    ],
    safetyTips: [
      'Use o elástico mais leve disponível e movimentos lentos; o pescoço exige cautela máxima.',
      'Pare imediatamente se sentir dor, tontura ou formigamento e peça orientação do instrutor.',
    ],
  },
  {
    id: 'ex_pescoco_extensao_elastico_leve',
    name: 'Extensão de pescoço com elástico leve',
    primaryMuscleGroup: 'pescoco',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Extensão lenta do pescoço contra um elástico leve preso na testa, para fortalecer os extensores cervicais com carga mínima.',
    initialPosition:
      'Sente-se ereto em uma cadeira, passe o elástico leve ao redor da testa e segure as extremidades com as mãos atrás da cabeça.',
    executionSteps: [
      'Mantenha o tronco ereto e os ombros relaxados durante todo o movimento.',
      'Estenda o pescoço lentamente, levando a cabeça para trás em amplitude pequena.',
      'Sustente a posição por dois segundos no final da extensão.',
      'Retorne devagar à posição inicial, resistindo à tração do elástico.',
    ],
    breathingGuide:
      'Expire ao estender o pescoço e inspire ao retornar controlando o elástico.',
    commonMistakes: [
      'Usar um elástico forte demais e forçar a extensão do pescoço.',
      'Arquear a lombar junto para compensar a extensão cervical.',
    ],
    safetyTips: [
      'Use o elástico mais leve disponível e amplitude pequena; o pescoço exige cautela máxima.',
      'Pare imediatamente se sentir dor, tontura ou formigamento e peça orientação do instrutor.',
    ],
  },
  {
    id: 'ex_pescoco_retracao_cervical_chin_tuck',
    name: 'Retração cervical (chin tuck)',
    primaryMuscleGroup: 'pescoco',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Retração suave do queixo em direção à garganta, para fortalecer os flexores profundos do pescoço e corrigir a postura da cabeça.',
    initialPosition:
      'Sente-se ereto em uma cadeira com os pés apoiados no chão, olhar à frente e ombros relaxados.',
    executionSteps: [
      'Puxe o queixo suavemente para trás, como se fizesse uma papada, sem inclinar a cabeça.',
      'Mantenha o olhar à frente e os ombros relaxados durante o movimento.',
      'Sustente a retração por cinco segundos, respirando normalmente.',
      'Relaxe completamente por alguns segundos antes de repetir a contração.',
    ],
    breathingGuide:
      'Respire normalmente durante a sustentação, sem prender a respiração.',
    commonMistakes: [
      'Inclinar a cabeça para baixo em vez de retrair o queixo para trás.',
      'Elevar os ombros e tensionar o trapézio durante a retração.',
    ],
    safetyTips: [
      'Faça o movimento suave e sem dor; a retração deve ser confortável.',
      'Peça orientação do instrutor se tiver histórico de problema cervical ou dor irradiada.',
    ],
  },
  {
    id: 'ex_pescoco_flexao_lateral_elastico_leve',
    name: 'Flexão lateral de pescoço com elástico leve',
    primaryMuscleGroup: 'pescoco',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Flexão lateral lenta do pescoço contra um elástico leve, para fortalecer os músculos laterais do pescoço com carga mínima.',
    initialPosition:
      'Sente-se ereto em uma cadeira, passe o elástico leve ao redor da lateral da cabeça e segure as extremidades com a mão do lado oposto.',
    executionSteps: [
      'Mantenha o tronco ereto e os ombros relaxados durante todo o movimento.',
      'Incline a cabeça lentamente para o lado do elástico, aproximando a orelha do ombro.',
      'Sustente a posição por dois segundos no final da inclinação.',
      'Retorne devagar à posição inicial, resistindo à tração do elástico, e repita do outro lado.',
    ],
    breathingGuide:
      'Expire ao inclinar a cabeça para o lado e inspire ao retornar controlando o elástico.',
    commonMistakes: [
      'Usar um elástico forte demais e forçar a inclinação do pescoço.',
      'Elevar o ombro do lado que trabalha, compensando o esforço.',
    ],
    safetyTips: [
      'Use o elástico mais leve disponível e amplitude pequena; o pescoço exige cautela máxima.',
      'Pare imediatamente se sentir dor, tontura ou formigamento e peça orientação do instrutor.',
    ],
  },
  {
    id: 'ex_peito_supino_declinado_halteres',
    name: 'Supino declinado com halteres',
    primaryMuscleGroup: 'peito',
    secondaryMuscleGroups: ['ombros', 'triceps'],
    compatibleEquipmentIds: ['std_general_halteres', 'std_general_bancos_regulaveis'],
    equipmentAlternatives: [
      ['std_general_halteres', 'std_general_bancos_regulaveis'],
    ],
    shortDescription:
      'Supino com halteres em banco declinado, para enfatizar a porção inferior do peitoral maior com trabalho independente de cada braço.',
    initialPosition:
      'Ajuste o banco regulável em declive suave e prenda os pés no apoio. Deite-se com os halteres apoiados nas coxas, impulsione-os com os joelhos e posicione-os na lateral do peitoral inferior.',
    executionSteps: [
      'Posicione os antebraços na vertical, mantendo os punhos firmes e neutros.',
      'Empurre os halteres para cima em trajetória levemente convergente até estender os braços.',
      'Desça os halteres de maneira cadenciada até sentir o alongamento controlado do peitoral.',
      'Retome a subida mantendo as escápulas retraídas e os pés firmes no apoio.',
    ],
    breathingGuide:
      'Inspire ao descer os halteres controlando a carga e expire ao empurrá-los para cima.',
    commonMistakes: [
      'Usar declive excessivo, aumentando a pressão na cabeça e o desconforto.',
      'Bater os halteres no topo do movimento, perdendo a tensão muscular.',
    ],
    safetyTips: [
      'Prenda bem os pés no apoio do banco para não escorregar durante a série.',
      'Ao finalizar, traga os joelhos para receber os halteres antes de descer os pesos ao chão.',
    ],
  },
  {
    id: 'ex_peito_supino_inclinado_smith',
    name: 'Supino inclinado com barra no Smith',
    primaryMuscleGroup: 'peito',
    secondaryMuscleGroups: ['ombros', 'triceps'],
    compatibleEquipmentIds: ['std_legs_smith_machine'],
    equipmentAlternatives: [['std_legs_smith_machine']],
    shortDescription:
      'Supino inclinado guiado na máquina Smith, para trabalhar a porção superior do peitoral com trajetória estável e segurança nas cargas.',
    initialPosition:
      'Ajuste o banco inclinado entre 30 e 45 graus sob a barra do Smith, deite-se com os pés firmes no chão, destrave a barra e segure-a com pegada pronada.',
    executionSteps: [
      'Destrave a barra e posicione-a acima da linha clavicular com os braços estendidos.',
      'Desça a barra de forma controlada em direção à parte superior do peito.',
      'Toque levemente a região peitoral sem perder a retração escapular.',
      'Empurre a barra de volta à posição inicial estendendo os cotovelos.',
    ],
    breathingGuide:
      'Inspire ao descer a barra e expire ao empurrá-la para cima.',
    commonMistakes: [
      'Ajustar o banco em inclinação excessiva, transferindo o foco para os ombros.',
      'Retirar os glúteos do banco ao empurrar a barra.',
    ],
    safetyTips: [
      'Ajuste as travas de segurança do Smith na altura adequada antes de iniciar.',
      'Trave a barra com segurança ao final da série antes de soltar a pegada.',
    ],
  },
  {
    id: 'ex_peito_supino_reto_smith',
    name: 'Supino reto com barra no Smith',
    primaryMuscleGroup: 'peito',
    secondaryMuscleGroups: ['ombros', 'triceps'],
    compatibleEquipmentIds: ['std_legs_smith_machine'],
    equipmentAlternatives: [['std_legs_smith_machine']],
    shortDescription:
      'Supino reto guiado na máquina Smith, para desenvolver o peitoral maior com trajetória estável e possibilidade de treinar até a falha com segurança.',
    initialPosition:
      'Posicione o banco reto sob a barra do Smith, deite-se com os pés firmes no chão, destrave a barra e segure-a com pegada pronada ligeiramente mais larga que os ombros.',
    executionSteps: [
      'Destrave a barra e posicione-a acima do peito com os braços estendidos.',
      'Desça a barra de forma controlada em direção à linha média do esterno.',
      'Toque levemente a região peitoral sem ricochetear a barra no tórax.',
      'Empurre a barra de volta à posição inicial estendendo os cotovelos.',
    ],
    breathingGuide:
      'Inspire ao descer a barra e expire ao empurrá-la para cima.',
    commonMistakes: [
      'Abduzir os cotovelos a 90 graus, sobrecarregando a articulação do ombro.',
      'Bater a barra contra o peito para ganhar impulso na subida.',
    ],
    safetyTips: [
      'Ajuste as travas de segurança do Smith na altura adequada antes de iniciar.',
      'Mantenha as escápulas retraídas e os pés firmes no chão durante toda a série.',
    ],
  },
  {
    id: 'ex_peito_crucifixo_inclinado_halteres',
    name: 'Crucifixo inclinado com halteres',
    primaryMuscleGroup: 'peito',
    secondaryMuscleGroups: ['ombros'],
    compatibleEquipmentIds: ['std_general_halteres', 'std_general_bancos_regulaveis'],
    equipmentAlternatives: [
      ['std_general_halteres', 'std_general_bancos_regulaveis'],
    ],
    shortDescription:
      'Crucifixo com halteres em banco inclinado, para isolar a porção superior do peitoral com alongamento controlado e tensão constante.',
    initialPosition:
      'Ajuste o banco regulável entre 30 e 45 graus. Sente-se com os halteres nas coxas, deite-se impulsionando os pesos e posicione-os acima do peito com os cotovelos levemente flexionados.',
    executionSteps: [
      'Mantenha uma leve e constante semiflexão nos cotovelos durante todo o movimento.',
      'Abra os braços em arco amplo até sentir o alongamento do peitoral superior.',
      'Retorne aproximando os halteres acima do peito, contraindo o peitoral.',
      'Não deixe os halteres se chocarem no topo do movimento.',
    ],
    breathingGuide:
      'Inspire ao abrir os braços e expire ao fechar os halteres acima do peito.',
    commonMistakes: [
      'Estender totalmente os cotovelos, transferindo a carga para a articulação.',
      'Descer os halteres além da linha dos ombros, sobrecarregando o ombro.',
    ],
    safetyTips: [
      'Use carga moderada, pois o crucifixo inclinado exige muito do ombro no alongamento.',
      'Ao finalizar, traga os joelhos para receber os halteres antes de descer os pesos ao chão.',
    ],
  },
  {
    id: 'ex_peito_crucifixo_declinado_halteres',
    name: 'Crucifixo declinado com halteres',
    primaryMuscleGroup: 'peito',
    secondaryMuscleGroups: ['ombros'],
    compatibleEquipmentIds: ['std_general_halteres', 'std_general_bancos_regulaveis'],
    equipmentAlternatives: [
      ['std_general_halteres', 'std_general_bancos_regulaveis'],
    ],
    shortDescription:
      'Crucifixo com halteres em banco declinado, para isolar a porção inferior do peitoral com alongamento controlado.',
    initialPosition:
      'Ajuste o banco regulável em declive suave e prenda os pés no apoio. Deite-se com os halteres nas coxas, impulsione-os com os joelhos e posicione-os acima do peito com os cotovelos levemente flexionados.',
    executionSteps: [
      'Mantenha uma leve e constante semiflexão nos cotovelos durante todo o movimento.',
      'Abra os braços em arco amplo até sentir o alongamento do peitoral inferior.',
      'Retorne aproximando os halteres acima do peito, contraindo o peitoral.',
      'Não deixe os halteres se chocarem no topo do movimento.',
    ],
    breathingGuide:
      'Inspire ao abrir os braços e expire ao fechar os halteres acima do peito.',
    commonMistakes: [
      'Estender totalmente os cotovelos, transferindo a carga para a articulação.',
      'Usar declive excessivo, aumentando o desconforto e a pressão na cabeça.',
    ],
    safetyTips: [
      'Prenda bem os pés no apoio do banco para não escorregar durante a série.',
      'Use carga moderada e ao finalizar traga os joelhos para receber os halteres.',
    ],
  },
  {
    id: 'ex_peito_flexao_pes_elevados',
    name: 'Flexão de braços com pés elevados',
    primaryMuscleGroup: 'peito',
    secondaryMuscleGroups: ['ombros', 'triceps'],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Flexão de braços com os pés apoiados em uma superfície elevada, para aumentar a carga sobre a porção superior do peitoral.',
    initialPosition:
      'Apoie os pés em uma superfície elevada e as mãos no solo na largura dos ombros, corpo em linha reta da cabeça aos calcanhares.',
    executionSteps: [
      'Mantenha o abdômen contraído e o corpo alinhado, sem deixar o quadril cair.',
      'Flexione os cotovelos descendo o peito em direção ao solo de forma controlada.',
      'Desça até o peito ficar próximo ao chão, mantendo os cotovelos em ângulo moderado.',
      'Empurre o solo com as mãos e retorne à posição inicial estendendo os braços.',
    ],
    breathingGuide:
      'Inspire ao descer o corpo e expire ao empurrar o solo para subir.',
    commonMistakes: [
      'Deixar o quadril cair, perdendo o alinhamento do corpo.',
      'Elevar os pés demais, transferindo o foco principal para os ombros.',
    ],
    safetyTips: [
      'Use uma superfície estável e antiderrapante para apoiar os pés.',
      'Mantenha o pescoço neutro e pare se sentir dor nos ombros ou nos punhos.',
    ],
  },
  {
    id: 'ex_peito_flexao_pegada_ampla',
    name: 'Flexão de braços com pegada ampla',
    primaryMuscleGroup: 'peito',
    secondaryMuscleGroups: ['ombros', 'triceps'],
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    shortDescription:
      'Flexão de braços com as mãos bem afastadas, para enfatizar o alongamento e o trabalho do peitoral maior.',
    initialPosition:
      'Apoie as mãos no solo bem mais afastadas que a largura dos ombros, corpo em linha reta da cabeça aos calcanhares e pés juntos.',
    executionSteps: [
      'Mantenha o abdômen contraído e o corpo alinhado, sem deixar o quadril cair.',
      'Flexione os cotovelos descendo o peito em direção ao solo de forma controlada.',
      'Desça até sentir o alongamento do peitoral, sem forçar os ombros.',
      'Empurre o solo com as mãos e retorne à posição inicial estendendo os braços.',
    ],
    breathingGuide:
      'Inspire ao descer o corpo e expire ao empurrar o solo para subir.',
    commonMistakes: [
      'Descer além da amplitude confortável, sobrecarregando os ombros.',
      'Deixar o quadril cair ou elevar demais durante o movimento.',
    ],
    safetyTips: [
      'Mantenha os cotovelos em ângulo moderado e não force a descida além do confortável.',
      'Pare se sentir dor nos ombros ou nos punhos e peça orientação do instrutor.',
    ],
  },
  {
    id: 'ex_peito_crucifixo_elastico',
    name: 'Crucifixo com elástico',
    primaryMuscleGroup: 'peito',
    secondaryMuscleGroups: ['ombros'],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Crucifixo em pé com elástico de resistência preso atrás do corpo, para trabalhar o peitoral com tensão crescente e baixo impacto.',
    initialPosition:
      'Fique em pé com o elástico preso em um ponto fixo atrás do corpo, segure as extremidades com as mãos na altura do peito e dê um passo à frente.',
    executionSteps: [
      'Mantenha os cotovelos levemente flexionados e o tronco estável.',
      'Feche os braços à frente do peito, contraindo o peitoral no centro.',
      'Sustente brevemente a contração máxima com as mãos próximas.',
      'Retorne devagar, resistindo à tração do elástico até alongar o peitoral.',
    ],
    breathingGuide:
      'Expire ao fechar os braços à frente do peito e inspire ao retornar controlando o elástico.',
    commonMistakes: [
      'Flexionar e estender os cotovelos, transformando o crucifixo em empurrão.',
      'Inclinar o tronco para a frente para ajudar a fechar os braços.',
    ],
    safetyTips: [
      'Verifique se o elástico está bem preso e íntegro antes de iniciar.',
      'Use um elástico de resistência adequada para manter a técnica correta.',
    ],
  },
  {
    id: 'ex_costas_remada_curvada_halteres',
    name: 'Remada curvada com halteres',
    primaryMuscleGroup: 'costas',
    secondaryMuscleGroups: ['biceps'],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Remada curvada com um halter em cada mão, para trabalhar o grande dorsal e os romboides com liberdade de movimento e equilíbrio muscular.',
    initialPosition:
      'Fique em pé com um halter em cada mão, incline o tronco à frente cerca de 45 graus com os joelhos levemente flexionados e a coluna neutra.',
    executionSteps: [
      'Puxe os halteres em direção ao quadril, guiando os cotovelos para trás.',
      'Contraia as escápulas no topo do movimento, sentindo as costas trabalharem.',
      'Sustente brevemente a contração máxima sem girar o tronco.',
      'Desça os halteres de forma lenta e controlada até estender os braços.',
    ],
    breathingGuide:
      'Expire ao puxar os halteres para cima e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Arredondar a lombar durante a remada, perdendo a coluna neutra.',
      'Balançar o tronco para ganhar impulso na subida.',
    ],
    safetyTips: [
      'Mantenha a coluna neutra e o abdômen contraído durante toda a série.',
      'Use carga moderada para não comprometer a postura do tronco.',
    ],
  },
  {
    id: 'ex_costas_remada_smith',
    name: 'Remada curvada no Smith',
    primaryMuscleGroup: 'costas',
    secondaryMuscleGroups: ['biceps'],
    compatibleEquipmentIds: ['std_legs_smith_machine'],
    equipmentAlternatives: [['std_legs_smith_machine']],
    shortDescription:
      'Remada curvada guiada na máquina Smith, para trabalhar o grande dorsal com trajetória estável e foco total na contração das costas.',
    initialPosition:
      'Fique em pé de frente para a barra do Smith, incline o tronco à frente cerca de 45 graus com os joelhos levemente flexionados e segure a barra com pegada pronada.',
    executionSteps: [
      'Puxe a barra em direção ao abdômen, guiando os cotovelos para trás.',
      'Contraia as escápulas no topo do movimento, sentindo as costas trabalharem.',
      'Sustente brevemente a contração máxima sem girar o tronco.',
      'Desça a barra de forma lenta e controlada até estender os braços.',
    ],
    breathingGuide:
      'Expire ao puxar a barra para cima e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Arredondar a lombar durante a remada, perdendo a coluna neutra.',
      'Puxar a barra com os braços em vez de guiar com os cotovelos.',
    ],
    safetyTips: [
      'Mantenha a coluna neutra e ajuste as travas de segurança do Smith antes de iniciar.',
      'Trave a barra com segurança ao final da série antes de soltar a pegada.',
    ],
  },
  {
    id: 'ex_costas_pulldown_corda_polia',
    name: 'Pulldown na polia com corda',
    primaryMuscleGroup: 'costas',
    secondaryMuscleGroups: ['biceps'],
    compatibleEquipmentIds: [
      'std_general_polias_ajustaveis',
      'std_arms_barras_puxadores_polia',
    ],
    equipmentAlternatives: [
      ['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia'],
    ],
    shortDescription:
      'Pulldown na polia alta com corda e braços estendidos, para isolar o grande dorsal com tensão constante e amplitude controlada.',
    initialPosition:
      'Fique em pé de frente para a polia alta, segure as extremidades da corda com as mãos juntas, braços estendidos acima da cabeça e joelhos levemente flexionados.',
    executionSteps: [
      'Mantenha os cotovelos quase estendidos e o tronco estável durante todo o movimento.',
      'Puxe a corda para baixo em direção às coxas, contraindo o grande dorsal.',
      'Sustente a contração por um segundo com a corda próxima às coxas.',
      'Retorne devagar, controlando a subida até alongar o grande dorsal.',
    ],
    breathingGuide:
      'Expire ao puxar a corda para baixo e inspire ao retornar controlando o cabo.',
    commonMistakes: [
      'Flexionar os cotovelos e transformar o pulldown em tríceps na polia.',
      'Balançar o tronco para ganhar impulso na puxada.',
    ],
    safetyTips: [
      'Use carga moderada para manter os cotovelos quase estendidos durante o movimento.',
      'Verifique se a corda está bem encaixada no cabo antes de iniciar a série.',
    ],
  },
  {
    id: 'ex_costas_remada_unilateral_kettlebell',
    name: 'Remada unilateral com kettlebell',
    primaryMuscleGroup: 'costas',
    secondaryMuscleGroups: ['biceps'],
    compatibleEquipmentIds: ['std_general_kettlebells'],
    equipmentAlternatives: [['std_general_kettlebells']],
    shortDescription:
      'Remada unilateral com kettlebell e apoio em um banco, para trabalhar o grande dorsal de um lado por vez com estabilidade do tronco.',
    initialPosition:
      'Apoie uma mão e o joelho do mesmo lado em um banco, segure o kettlebell com a mão livre, tronco inclinado e coluna neutra.',
    executionSteps: [
      'Puxe o kettlebell em direção ao quadril, guiando o cotovelo para trás.',
      'Contraia as escápulas no topo do movimento, sentindo as costas trabalharem.',
      'Sustente brevemente a contração máxima sem girar o tronco.',
      'Desça o kettlebell de forma lenta e controlada até estender o braço.',
    ],
    breathingGuide:
      'Expire ao puxar o kettlebell para cima e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Girar o tronco para ajudar a puxar o kettlebell.',
      'Deixar o kettlebell balançar livremente na descida.',
    ],
    safetyTips: [
      'Mantenha a coluna neutra e o abdômen contraído durante toda a série.',
      'Complete as repetições de um lado antes de trocar para o outro lado.',
    ],
  },
  {
    id: 'ex_costas_remada_elastico_sentado',
    name: 'Remada com elástico sentado',
    primaryMuscleGroup: 'costas',
    secondaryMuscleGroups: ['biceps'],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Remada sentado no solo com elástico preso aos pés, para trabalhar o grande dorsal e os romboides com resistência progressiva.',
    initialPosition:
      'Sente-se no solo com as pernas estendidas, elástico preso na sola dos pés e segurado com as duas mãos, joelhos levemente flexionados e coluna ereta.',
    executionSteps: [
      'Puxe o elástico em direção ao abdômen, guiando os cotovelos para trás.',
      'Contraia as escápulas no topo do movimento, sentindo as costas trabalharem.',
      'Sustente brevemente a contração máxima sem inclinar o tronco para trás.',
      'Retorne devagar, resistindo à tração do elástico até estender os braços.',
    ],
    breathingGuide:
      'Expire ao puxar o elástico e inspire ao retornar controlando a resistência.',
    commonMistakes: [
      'Inclinar o tronco para trás para ajudar na puxada.',
      'Arredondar a lombar durante a remada.',
    ],
    safetyTips: [
      'Verifique se o elástico está bem preso e íntegro antes de iniciar.',
      'Mantenha a coluna neutra e use um elástico de resistência adequada.',
    ],
  },
  {
    id: 'ex_costas_puxada_alta_unilateral_polia',
    name: 'Puxada alta unilateral na polia',
    primaryMuscleGroup: 'costas',
    secondaryMuscleGroups: ['biceps'],
    compatibleEquipmentIds: [
      'std_general_polias_ajustaveis',
      'std_arms_barras_puxadores_polia',
    ],
    equipmentAlternatives: [
      ['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia'],
    ],
    shortDescription:
      'Puxada alta com um braço por vez na polia, para corrigir desequilíbrios entre os lados e trabalhar o grande dorsal com amplitude completa.',
    initialPosition:
      'Sente-se no aparelho de puxada alta com as coxas presas no apoio, segure o puxador com uma mão e mantenha o tronco ereto.',
    executionSteps: [
      'Puxe o cabo para baixo em direção ao peito, guiando o cotovelo para trás e para baixo.',
      'Contraia o grande dorsal no final do movimento, sem inclinar o tronco.',
      'Sustente brevemente a contração máxima no ponto mais baixo.',
      'Retorne devagar, controlando a subida até estender o braço.',
    ],
    breathingGuide:
      'Expire ao puxar o cabo para baixo e inspire ao retornar controlando o movimento.',
    commonMistakes: [
      'Inclinar o tronco para o lado para ajudar na puxada.',
      'Puxar o cabo atrás da nuca, sobrecarregando o ombro.',
    ],
    safetyTips: [
      'Mantenha o tronco ereto e puxe o cabo sempre à frente do peito.',
      'Use carga moderada e complete as repetições de um lado antes de trocar.',
    ],
  },
  {
    id: 'ex_costas_remada_barra_canto',
    name: 'Remada com barra no canto (landmine)',
    primaryMuscleGroup: 'costas',
    secondaryMuscleGroups: ['biceps'],
    compatibleEquipmentIds: ['std_general_barras_retas', 'std_general_anilhas'],
    equipmentAlternatives: [
      ['std_general_barras_retas', 'std_general_anilhas'],
    ],
    shortDescription:
      'Remada com a extremidade da barra presa em um canto, para trabalhar o grande dorsal com trajetória em arco e menor sobrecarga lombar.',
    initialPosition:
      'Posicione a extremidade da barra em um canto ou suporte, segure a outra extremidade com as duas mãos, incline o tronco à frente e mantenha a coluna neutra.',
    executionSteps: [
      'Puxe a extremidade da barra em direção ao peito, guiando os cotovelos para trás.',
      'Contraia as escápulas no topo do movimento, sentindo as costas trabalharem.',
      'Sustente brevemente a contração máxima sem girar o tronco.',
      'Desça a barra de forma lenta e controlada até estender os braços.',
    ],
    breathingGuide:
      'Expire ao puxar a barra para cima e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Arredondar a lombar durante a remada, perdendo a coluna neutra.',
      'Puxar a barra com os braços em vez de guiar com os cotovelos.',
    ],
    safetyTips: [
      'Fixe bem a extremidade da barra no canto para ela não escorregar durante a série.',
      'Mantenha a coluna neutra e use carga moderada para proteger a lombar.',
    ],
  },
  {
    id: 'ex_costas_barra_fixa_pegada_neutra',
    name: 'Barra fixa com pegada neutra',
    primaryMuscleGroup: 'costas',
    secondaryMuscleGroups: ['biceps'],
    compatibleEquipmentIds: ['std_back_barra_fixa', 'std_back_graviton'],
    equipmentAlternatives: [['std_back_barra_fixa'], ['std_back_graviton']],
    isBodyweight: true,
    shortDescription:
      'Barra fixa com as palmas voltadas uma para a outra, variação mais confortável para os ombros que trabalha grande dorsal e bíceps.',
    initialPosition:
      'Segure as barras paralelas com pegada neutra, palmas voltadas uma para a outra, braços estendidos e corpo pendurado com os pés fora do chão.',
    executionSteps: [
      'Retraia as escápulas e puxe o corpo para cima, guiando os cotovelos para baixo.',
      'Suba até o queixo ultrapassar a linha das mãos, sem balançar o corpo.',
      'Sustente brevemente a contração no topo do movimento.',
      'Desça de forma lenta e controlada até estender totalmente os braços.',
    ],
    breathingGuide:
      'Expire ao subir na barra e inspire ao descer controlando o movimento.',
    commonMistakes: [
      'Balançar o corpo para ganhar impulso na subida.',
      'Descer rápido demais, sem controlar a fase excêntrica.',
    ],
    safetyTips: [
      'Use o Graviton para assistência se ainda não conseguir completar as repetições.',
      'Use um apoio para subir e descer da barra com segurança, sem saltar.',
    ],
  },
];
