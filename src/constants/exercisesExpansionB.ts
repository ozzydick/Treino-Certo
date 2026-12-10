/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ExerciseItem } from '../types';

export const EXERCISES_EXPANSION_B: readonly ExerciseItem[] = [
  {
    id: 'ex_ombros_desenvolvimento_arnold_unilateral_halteres',
    name: 'Desenvolvimento Arnold unilateral com halteres',
    primaryMuscleGroup: 'ombros',
    secondaryMuscleGroups: ['triceps', 'trapezio'],
    compatibleEquipmentIds: ['std_general_halteres', 'std_general_bancos_regulaveis'],
    equipmentAlternatives: [['std_general_halteres', 'std_general_bancos_regulaveis']],
    shortDescription:
      'Desenvolvimento com rotação do halter executado com um braço por vez, que trabalha o deltoide anterior, lateral e posterior em uma única repetição controlada.',
    initialPosition:
      'Sente-se no banco regulável quase vertical, com um halter na frente do peito, palma voltada para o rosto e cotovelo próximo ao tronco.',
    executionSteps: [
      'Gire o halter para fora enquanto empurra para cima com um braço, terminando com a palma voltada para a frente.',
      'Estenda o cotovelo acima da cabeça sem travar a articulação de forma brusca.',
      'Desça girando o halter de volta até a posição inicial em frente ao peito.',
      'Complete todas as repetições de um lado antes de trocar de braço, mantendo o tronco apoiado no encosto e o abdômen contraído.',
    ],
    breathingGuide: 'Expire ao empurrar os halteres para cima e inspire durante a descida controlada.',
    commonMistakes: [
      'Arquear a lombar para compensar a falta de força no final da série.',
      'Girar os halteres de forma brusca, perdendo o controle da descida.',
    ],
    safetyTips: [
      'Use carga moderada no início, pois a rotação exige mais controle articular do que o desenvolvimento tradicional.',
    
      'Evite elevar a carga além da amplitude confortável do ombro e reduza o peso se sentir pinçamento.',
],
  },
  {
    id: 'ex_ombros_elevacao_frontal_simultanea_halteres',
    name: 'Elevação frontal simultânea com halteres',
    primaryMuscleGroup: 'ombros',
    secondaryMuscleGroups: ['peito', 'abdomen_core'],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Elevação simultânea dos dois braços à frente do corpo com halteres, com foco no deltoide anterior e na estabilidade do tronco.',
    initialPosition:
      'Fique em pé com os pés afastados na largura do quadril, segurando um halter em cada mão à frente das coxas, com as palmas voltadas para baixo.',
    executionSteps: [
      'Eleve os dois halteres à frente até a altura dos ombros, mantendo os cotovelos quase estendidos.',
      'Desça os halteres de forma controlada até a posição inicial sem balançar o tronco.',
      'Repita o movimento mantendo os dois braços sincronizados.',
      'Mantenha os ombros longe das orelhas e o abdômen contraído durante toda a execução.',
    ],
    breathingGuide: 'Expire ao elevar os halteres e inspire ao descer de forma controlada.',
    commonMistakes: [
      'Balançar o tronco para impulsionar o halter para cima.',
      'Elevar o halter acima da altura dos ombros, sobrecarregando a articulação.',
    ],
    safetyTips: [
      'Evite travar o cotovelo; mantenha uma leve flexão para proteger a articulação durante o movimento.',
    
      'Evite elevar a carga além da amplitude confortável do ombro e reduza o peso se sentir pinçamento.',
],
  },
  {
    id: 'ex_ombros_elevacao_lateral_polia_unilateral',
    name: 'Elevação lateral na polia baixa unilateral',
    primaryMuscleGroup: 'ombros',
    secondaryMuscleGroups: ['trapezio'],
    compatibleEquipmentIds: ['std_general_polias_ajustaveis'],
    equipmentAlternatives: [['std_general_polias_ajustaveis']],
    shortDescription:
      'Elevação lateral unilateral na polia baixa, com tensão constante no deltoide lateral durante todo o arco do movimento.',
    initialPosition:
      'Fique em pé ao lado da polia baixa, segurando a manopla com a mão mais distante, com o braço cruzado à frente do corpo.',
    executionSteps: [
      'Eleve o braço lateralmente até a altura do ombro, mantendo o cotovelo levemente flexionado.',
      'Faça uma breve pausa no topo, sentindo a contração do deltoide lateral.',
      'Desça o braço de forma lenta e controlada até cruzar novamente à frente do corpo.',
      'Complete todas as repetições de um lado antes de trocar para o outro braço.',
    ],
    breathingGuide: 'Expire ao elevar o braço e inspire ao retornar controladamente.',
    commonMistakes: [
      'Inclinar o tronco para o lado oposto para ajudar a levantar a carga.',
      'Elevar o braço acima da linha dos ombros, transferindo o esforço para o trapézio.',
    ],
    safetyTips: [
      'Escolha uma carga que permita completar as repetições sem balançar o corpo ou encolher os ombros.',
    
      'Evite elevar a carga além da amplitude confortável do ombro e reduza o peso se sentir pinçamento.',
],
  },
  {
    id: 'ex_ombros_remada_alta_barra',
    name: 'Remada alta com barra',
    primaryMuscleGroup: 'ombros',
    secondaryMuscleGroups: ['trapezio', 'biceps'],
    compatibleEquipmentIds: ['std_general_barras_retas'],
    equipmentAlternatives: [['std_general_barras_retas']],
    shortDescription:
      'Puxada vertical da barra junto ao tronco que trabalha o deltoide lateral, o trapézio superior e os bíceps como auxiliares.',
    initialPosition:
      'Fique em pé segurando a barra com pegada pronada na largura dos ombros, com os braços estendidos à frente das coxas.',
    executionSteps: [
      'Puxe a barra verticalmente junto ao corpo, guiando os cotovelos para cima e para os lados.',
      'Eleve a barra até a altura do peito, com os cotovelos acima da linha das mãos.',
      'Faça uma breve pausa no topo sem encolher os ombros em direção às orelhas.',
      'Desça a barra de forma controlada até estender os braços novamente.',
    ],
    breathingGuide: 'Expire ao puxar a barra para cima e inspire ao descer controladamente.',
    commonMistakes: [
      'Usar pegada muito fechada, o que aumenta o desconforto nos ombros e punhos.',
      'Balançar o tronco para impulsionar a barra no início de cada repetição.',
    ],
    safetyTips: [
      'Interrompa o movimento se sentir dor ou pinçamento no ombro e reduza a carga ou a amplitude.',
    
      'Evite elevar a carga além da amplitude confortável do ombro e reduza o peso se sentir pinçamento.',
],
  },
  {
    id: 'ex_ombros_desenvolvimento_smith_em_pe',
    name: 'Desenvolvimento em pé no Smith',
    primaryMuscleGroup: 'ombros',
    secondaryMuscleGroups: ['triceps', 'abdomen_core'],
    compatibleEquipmentIds: ['std_legs_smith_machine'],
    equipmentAlternatives: [['std_legs_smith_machine']],
    shortDescription:
      'Desenvolvimento de ombros com barra guiada no Smith em pé, com trajetória estável e foco no deltoide.',
    initialPosition:
      'Posicione-se sob a barra do Smith na altura do peito, com pegada pronada um pouco mais aberta que os ombros e os cotovelos levemente à frente do tronco.',
    executionSteps: [
      'Contraia o abdômen e os glúteos para manter o tronco firme e sem arquear a lombar.',
      'Empurre a barra verticalmente acima da cabeça até estender os cotovelos.',
      'Leve a cabeça levemente para trás na subida e retorne à posição neutra no topo.',
      'Desça a barra de forma controlada até a altura do peito antes da próxima repetição.',
    ],
    breathingGuide: 'Expire ao empurrar a barra para cima e inspire ao descer controladamente.',
    commonMistakes: [
      'Arquear excessivamente a lombar para completar as últimas repetições.',
      'Afastar a barra do corpo na subida, perdendo a linha vertical do movimento.',
    ],
    safetyTips: [
      'Trave a barra nos ganchos do Smith ao final de cada série e ajuste as travas de segurança antes de começar.',
    
      'Evite elevar a carga além da amplitude confortável do ombro e reduza o peso se sentir pinçamento.',
],
  },
  {
    id: 'ex_ombros_face_pull_polia',
    name: 'Face pull na polia',
    primaryMuscleGroup: 'ombros',
    secondaryMuscleGroups: ['costas', 'trapezio'],
    compatibleEquipmentIds: ['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia'],
    equipmentAlternatives: [['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia']],
    shortDescription:
      'Puxada da corda em direção ao rosto que fortalece o deltoide posterior, os rotadores externos e a musculatura entre as escápulas.',
    initialPosition:
      'Fique em pé de frente para a polia alta, segurando a corda com as duas mãos, com os braços estendidos à frente e os cotovelos na altura dos ombros.',
    executionSteps: [
      'Puxe a corda em direção à testa, abrindo os cotovelos para os lados.',
      'Aperte as escápulas no final do movimento, com as mãos ao lado das orelhas.',
      'Retorne os braços de forma controlada até a extensão inicial, sem perder a postura.',
      'Mantenha o tronco ereto e evite inclinar o corpo para trás durante a puxada.',
    ],
    breathingGuide: 'Expire ao puxar a corda em direção ao rosto e inspire ao retornar controladamente.',
    commonMistakes: [
      'Puxar a corda em direção ao peito, transformando o exercício em uma remada comum.',
      'Usar carga excessiva e balançar o tronco para completar o movimento.',
    ],
    safetyTips: [
      'Priorize a qualidade da rotação externa e da retração escapular em vez de cargas altas.',
    
      'Evite elevar a carga além da amplitude confortável do ombro e reduza o peso se sentir pinçamento.',
],
  },
  {
    id: 'ex_ombros_elevacao_lateral_elastico',
    name: 'Elevação lateral com elástico',
    primaryMuscleGroup: 'ombros',
    secondaryMuscleGroups: ['trapezio'],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Elevação lateral com faixa elástica que mantém tensão crescente no deltoide lateral e permite treinar ombros com baixo impacto articular.',
    initialPosition:
      'Fique em pé sobre o centro do elástico, segurando uma alça em cada mão ao lado do corpo, com os cotovelos levemente flexionados.',
    executionSteps: [
      'Eleve os dois braços lateralmente até a altura dos ombros, mantendo os cotovelos levemente flexionados.',
      'Faça uma breve pausa no topo, sentindo a tensão máxima do elástico no deltoide.',
      'Desça os braços lentamente, resistindo à tração do elástico até a posição inicial.',
      'Mantenha o tronco ereto e os ombros relaxados durante toda a série.',
    ],
    breathingGuide: 'Expire ao elevar os braços e inspire ao descer controladamente.',
    commonMistakes: [
      'Encolher os ombros em direção às orelhas durante a elevação.',
      'Deixar o elástico puxar os braços rapidamente na descida, sem controle.',
    ],
    safetyTips: [
      'Verifique se o elástico está íntegro e bem posicionado sob os pés antes de iniciar a série.',
    
      'Evite elevar a carga além da amplitude confortável do ombro e reduza o peso se sentir pinçamento.',
],
  },
  {
    id: 'ex_ombros_elevacao_posterior_inclinada_halteres',
    name: 'Elevação posterior inclinada com halteres',
    primaryMuscleGroup: 'ombros',
    secondaryMuscleGroups: ['costas', 'trapezio'],
    compatibleEquipmentIds: ['std_general_halteres', 'std_general_bancos_regulaveis'],
    equipmentAlternatives: [['std_general_halteres', 'std_general_bancos_regulaveis']],
    shortDescription:
      'Elevação dos braços para trás com o tronco inclinado, com foco no deltoide posterior e na musculatura superior das costas.',
    initialPosition:
      'Deite-se de bruços no banco inclinado a cerca de 30 graus, segurando um halter em cada mão com os braços pendurados em direção ao chão.',
    executionSteps: [
      'Eleve os halteres lateralmente e para trás, mantendo os cotovelos levemente flexionados.',
      'Aperte as escápulas no topo do movimento, sem arquear a lombar.',
      'Desça os halteres de forma controlada até a posição inicial.',
      'Mantenha o peito apoiado no banco durante toda a execução.',
    ],
    breathingGuide: 'Expire ao elevar os halteres e inspire ao descer controladamente.',
    commonMistakes: [
      'Balançar o tronco para impulsionar os halteres para cima.',
      'Flexionar demais os cotovelos, transformando o movimento em uma remada.',
    ],
    safetyTips: [
      'Use cargas leves, pois o deltoide posterior é um músculo pequeno e responde melhor ao controle do que à carga.',
    
      'Evite elevar a carga além da amplitude confortável do ombro e reduza o peso se sentir pinçamento.',
],
  },
  {
    id: 'ex_biceps_rosca_direta_polia_baixa',
    name: 'Rosca direta na polia baixa',
    primaryMuscleGroup: 'biceps',
    secondaryMuscleGroups: ['antebracos'],
    compatibleEquipmentIds: ['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia'],
    equipmentAlternatives: [['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia']],
    shortDescription:
      'Rosca direta na polia baixa com tensão constante no bíceps durante toda a amplitude, do início ao fim da repetição.',
    initialPosition:
      'Fique em pé de frente para a polia baixa, segurando a barra com pegada supinada na largura dos ombros e os cotovelos junto ao tronco.',
    executionSteps: [
      'Flexione os cotovelos e leve a barra em direção ao peito, sem mover os ombros.',
      'Contraia o bíceps no topo do movimento por um instante.',
      'Estenda os cotovelos de forma controlada até quase a extensão completa.',
      'Mantenha os cotovelos fixos ao lado do corpo durante toda a série.',
    ],
    breathingGuide: 'Expire ao flexionar os cotovelos e inspire ao estender controladamente.',
    commonMistakes: [
      'Balançar o tronco para impulsionar a barra no início da repetição.',
      'Afastar os cotovelos do corpo, reduzindo o trabalho do bíceps.',
    ],
    safetyTips: [
      'Evite estender os cotovelos com tranco no final da descida para proteger a articulação.',
    
      'Mantenha os punhos neutros e os cotovelos fixos para proteger os tendões do cotovelo.',
],
  },
  {
    id: 'ex_biceps_rosca_21_barra',
    name: 'Rosca 21 com barra',
    primaryMuscleGroup: 'biceps',
    secondaryMuscleGroups: ['antebracos'],
    compatibleEquipmentIds: ['std_general_barras_retas'],
    equipmentAlternatives: [['std_general_barras_retas']],
    shortDescription:
      'Método 21 de rosca direta com barra: sete repetições parciais baixas, sete parciais altas e sete completas em uma única série intensa.',
    initialPosition:
      'Fique em pé segurando a barra com pegada supinada na largura dos ombros, com os braços estendidos e os cotovelos junto ao tronco.',
    executionSteps: [
      'Faça sete repetições da metade inferior do movimento, do braço estendido até o cotovelo a 90 graus.',
      'Faça sete repetições da metade superior, do cotovelo a 90 graus até a barra próxima ao peito.',
      'Complete sete repetições com amplitude total, controlando a descida em cada uma.',
      'Mantenha os cotovelos fixos e o tronco estável durante as 21 repetições.',
    ],
    breathingGuide: 'Expire ao flexionar os cotovelos e inspire ao estender, mantendo o ritmo constante.',
    commonMistakes: [
      'Usar carga pesada demais e perder a técnica nas repetições parciais.',
      'Balançar o tronco para compensar a fadiga no final da série.',
    ],
    safetyTips: [
      'Escolha uma carga bem mais leve que a da rosca direta tradicional, pois o volume acumulado é alto.',
    
      'Mantenha os punhos neutros e os cotovelos fixos para proteger os tendões do cotovelo.',
],
  },
  {
    id: 'ex_biceps_rosca_inclinada_simultanea_halteres',
    name: 'Rosca inclinada simultânea com halteres',
    primaryMuscleGroup: 'biceps',
    secondaryMuscleGroups: ['antebracos'],
    compatibleEquipmentIds: ['std_general_halteres', 'std_general_bancos_regulaveis'],
    equipmentAlternatives: [['std_general_halteres', 'std_general_bancos_regulaveis']],
    shortDescription:
      'Rosca com os dois halteres ao mesmo tempo no banco inclinado, que alonga o bíceps na posição inicial e aumenta a amplitude do movimento.',
    initialPosition:
      'Sente-se no banco inclinado a cerca de 45 graus, com um halter em cada mão, braços estendidos ao lado do corpo e palmas voltadas para a frente.',
    executionSteps: [
      'Flexione os dois cotovelos ao mesmo tempo e leve os halteres em direção aos ombros.',
      'Desça os halteres de forma controlada até a extensão completa dos cotovelos.',
      'Repita o movimento mantendo os dois braços sincronizados.',
      'Mantenha as costas apoiadas no banco e os cotovelos levemente atrás da linha do tronco.',
    ],
    breathingGuide: 'Expire ao flexionar o cotovelo e inspire ao estender controladamente.',
    commonMistakes: [
      'Mover os cotovelos para a frente no início da flexão, reduzindo o alongamento do bíceps.',
      'Arquear a lombar para tirar o halter da posição inicial.',
    ],
    safetyTips: [
      'Não force a extensão do cotovelo além do confortável com o braço atrás do tronco.',
    
      'Mantenha os punhos neutros e os cotovelos fixos para proteger os tendões do cotovelo.',
],
  },
  {
    id: 'ex_biceps_rosca_martelo_cruzada_polia_corda',
    name: 'Rosca martelo cruzada na polia com corda',
    primaryMuscleGroup: 'biceps',
    secondaryMuscleGroups: ['antebracos'],
    compatibleEquipmentIds: ['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia'],
    equipmentAlternatives: [['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia']],
    shortDescription:
      'Rosca martelo na polia baixa com corda e trajetória cruzada à frente do corpo, com pegada neutra que trabalha o braquial, o braquiorradial e o bíceps.',
    initialPosition:
      'Fique em pé de frente para a polia baixa, segurando as pontas da corda com pegada neutra, com os cotovelos junto ao tronco.',
    executionSteps: [
      'Flexione o cotovelo levando a mão em direção ao ombro oposto, cruzando à frente do corpo, mantendo o punho neutro.',
      'Contraia o braço no topo do movimento sem afastar os cotovelos do corpo.',
      'Estenda os cotovelos de forma controlada até quase a extensão completa.',
      'Mantenha o tronco estável e evite balançar o corpo durante a série.',
    ],
    breathingGuide: 'Expire ao flexionar os cotovelos e inspire ao estender controladamente.',
    commonMistakes: [
      'Girar os punhos durante o movimento, perdendo a pegada neutra.',
      'Usar o impulso do tronco para levantar a carga.',
    ],
    safetyTips: [
      'Mantenha os punhos firmes e alinhados com os antebraços para evitar sobrecarga nos tendões.',
    
      'Mantenha os punhos neutros e os cotovelos fixos para proteger os tendões do cotovelo.',
],
  },
  {
    id: 'ex_biceps_rosca_spider_halteres',
    name: 'Rosca spider com halteres',
    primaryMuscleGroup: 'biceps',
    secondaryMuscleGroups: ['antebracos'],
    compatibleEquipmentIds: ['std_general_halteres', 'std_general_bancos_regulaveis'],
    equipmentAlternatives: [['std_general_halteres', 'std_general_bancos_regulaveis']],
    shortDescription:
      'Rosca spider com o peito apoiado no banco inclinado, que isola o bíceps ao impedir o balanço do tronco e o impulso dos ombros.',
    initialPosition:
      'Deite-se de bruços no banco inclinado, com o peito apoiado e os braços pendurados em direção ao chão, segurando um halter em cada mão.',
    executionSteps: [
      'Flexione os cotovelos e leve os halteres em direção aos ombros, sem mover os ombros.',
      'Contraia o bíceps no topo do movimento por um instante.',
      'Desça os halteres de forma controlada até quase estender os cotovelos.',
      'Mantenha o peito apoiado no banco durante toda a execução.',
    ],
    breathingGuide: 'Expire ao flexionar os cotovelos e inspire ao estender controladamente.',
    commonMistakes: [
      'Levantar o tronco do banco para ajudar a subir os halteres.',
      'Fazer repetições curtas sem estender os cotovelos na descida.',
    ],
    safetyTips: [
      'Use carga moderada, pois o isolamento torna o exercício mais exigente mesmo com pesos leves.',
    
      'Mantenha os punhos neutros e os cotovelos fixos para proteger os tendões do cotovelo.',
],
  },
  {
    id: 'ex_biceps_rosca_scott_maquina',
    name: 'Rosca Scott na máquina',
    primaryMuscleGroup: 'biceps',
    secondaryMuscleGroups: ['antebracos'],
    compatibleEquipmentIds: ['std_arms_maquina_biceps'],
    equipmentAlternatives: [['std_arms_maquina_biceps']],
    shortDescription:
      'Rosca no aparelho Scott com trajetória guiada, que isola o bíceps e permite treinar com segurança até a falha muscular.',
    initialPosition:
      'Ajuste o assento da máquina para que os cotovelos fiquem apoiados no suporte e as mãos alcancem as manoplas com os braços estendidos.',
    executionSteps: [
      'Segure as manoplas com pegada supinada e os cotovelos firmes no apoio.',
      'Flexione os cotovelos até contrair o bíceps no topo do movimento.',
      'Estenda os cotovelos de forma controlada até quase a extensão completa.',
      'Mantenha os cotovelos apoiados e o tronco estável durante toda a série.',
    ],
    breathingGuide: 'Expire ao flexionar os cotovelos e inspire ao estender controladamente.',
    commonMistakes: [
      'Tirar os cotovelos do apoio para completar as últimas repetições.',
      'Estender os cotovelos com tranco na descida, sobrecarregando a articulação.',
    ],
    safetyTips: [
      'Confira o ajuste do assento antes de iniciar para que o apoio fique na altura correta dos cotovelos.',
    
      'Mantenha os punhos neutros e os cotovelos fixos para proteger os tendões do cotovelo.',
],
  },
  {
    id: 'ex_biceps_rosca_direta_halteres',
    name: 'Rosca direta com halteres em pé',
    primaryMuscleGroup: 'biceps',
    secondaryMuscleGroups: ['antebracos'],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Rosca direta simultânea com halteres em pé, que trabalha os dois bíceps ao mesmo tempo com liberdade de movimento dos punhos.',
    initialPosition:
      'Fique em pé com os pés afastados na largura do quadril, segurando um halter em cada mão ao lado do corpo, com as palmas voltadas para a frente.',
    executionSteps: [
      'Flexione os dois cotovelos ao mesmo tempo, levando os halteres em direção aos ombros.',
      'Contraia o bíceps no topo do movimento sem mover os cotovelos para a frente.',
      'Desça os halteres de forma controlada até estender os cotovelos.',
      'Mantenha os cotovelos junto ao tronco e o abdômen contraído durante toda a série.',
    ],
    breathingGuide: 'Expire ao flexionar os cotovelos e inspire ao estender controladamente.',
    commonMistakes: [
      'Balançar o tronco para impulsionar os halteres no início de cada repetição.',
      'Flexionar os punhos para trás, reduzindo a tensão no bíceps.',
    ],
    safetyTips: [
      'Mantenha os punhos firmes e neutros para proteger os tendões do antebraço.',
    
      'Mantenha os punhos neutros e os cotovelos fixos para proteger os tendões do cotovelo.',
],
  },
  {
    id: 'ex_biceps_rosca_invertida_barra',
    name: 'Rosca invertida com barra',
    primaryMuscleGroup: 'biceps',
    secondaryMuscleGroups: ['antebracos'],
    compatibleEquipmentIds: ['std_general_barras_retas'],
    equipmentAlternatives: [['std_general_barras_retas']],
    shortDescription:
      'Rosca com pegada pronada que enfatiza o braquiorradial e os extensores do antebraço, complementando o trabalho do bíceps.',
    initialPosition:
      'Fique em pé segurando a barra com pegada pronada na largura dos ombros, com os braços estendidos e os cotovelos junto ao tronco.',
    executionSteps: [
      'Flexione os cotovelos levando a barra em direção ao peito, mantendo os punhos firmes.',
      'Contraia o antebraço no topo do movimento por um instante.',
      'Desça a barra de forma controlada até quase estender os cotovelos.',
      'Mantenha os cotovelos fixos ao lado do corpo durante toda a série.',
    ],
    breathingGuide: 'Expire ao flexionar os cotovelos e inspire ao estender controladamente.',
    commonMistakes: [
      'Usar carga excessiva, o que força os punhos e reduz a amplitude do movimento.',
      'Balançar o tronco para compensar a fraqueza do antebraço.',
    ],
    safetyTips: [
      'Use carga leve a moderada, pois a pegada pronada é naturalmente mais fraca e exige mais dos punhos.',
    
      'Mantenha os punhos neutros e os cotovelos fixos para proteger os tendões do cotovelo.',
],
  },
  {
    id: 'ex_triceps_frances_halter',
    name: 'Tríceps francês com halter',
    primaryMuscleGroup: 'triceps',
    secondaryMuscleGroups: ['ombros', 'abdomen_core'],
    compatibleEquipmentIds: ['std_general_halteres', 'std_general_bancos_regulaveis'],
    equipmentAlternatives: [['std_general_halteres', 'std_general_bancos_regulaveis']],
    shortDescription:
      'Extensão de tríceps acima da cabeça com halter, que alonga a cabeça longa do tríceps e trabalha o músculo em grande amplitude.',
    initialPosition:
      'Sente-se no banco com as costas apoiadas, segurando um halter com as duas mãos acima da cabeça, com os cotovelos apontados para a frente.',
    executionSteps: [
      'Flexione os cotovelos e desça o halter atrás da cabeça de forma controlada.',
      'Mantenha os cotovelos próximos à cabeça, sem abri-los para os lados.',
      'Estenda os cotovelos e leve o halter de volta para cima, sem travar bruscamente.',
      'Mantenha o tronco estável e o abdômen contraído durante toda a série.',
    ],
    breathingGuide: 'Expire ao estender os cotovelos e inspire ao descer o halter atrás da cabeça.',
    commonMistakes: [
      'Abrir os cotovelos para os lados, reduzindo o trabalho do tríceps.',
      'Arquear a lombar para compensar a falta de mobilidade dos ombros.',
    ],
    safetyTips: [
      'Peça ajuda para posicionar o halter com cargas altas e evite soltar o peso atrás da cabeça.',
    
      'Mantenha os cotovelos firmes e evite travar bruscamente a articulação no final da extensão.',
],
  },
  {
    id: 'ex_triceps_mergulho_banco_pes_elevados',
    name: 'Mergulho no banco com pés elevados',
    primaryMuscleGroup: 'triceps',
    secondaryMuscleGroups: ['ombros', 'peito'],
    compatibleEquipmentIds: ['std_general_bancos_retos'],
    equipmentAlternatives: [['std_general_bancos_retos']],
    shortDescription:
      'Mergulho com as mãos apoiadas no banco e os pés elevados em outro apoio, versão mais intensa do mergulho para tríceps.',
    initialPosition:
      'Sente-se na beira do banco com as mãos apoiadas ao lado do quadril, dedos para a frente, e as pernas estendidas com os calcanhares apoiados em outro banco à frente.',
    executionSteps: [
      'Deslize o quadril para fora do banco, sustentando o peso do corpo com as mãos.',
      'Flexione os cotovelos e desça o corpo até os ombros ficarem próximos da altura dos cotovelos.',
      'Empurre o banco com as mãos e estenda os cotovelos para voltar à posição inicial.',
      'Mantenha os cotovelos apontados para trás e o tronco próximo ao banco.',
    ],
    breathingGuide: 'Expire ao empurrar o corpo para cima e inspire ao descer controladamente.',
    commonMistakes: [
      'Descer demais, forçando a articulação do ombro além do confortável.',
      'Afastar o quadril do banco, transferindo o esforço para os ombros.',
    ],
    safetyTips: [
      'Interrompa o movimento se sentir dor na frente do ombro e reduza a amplitude da descida.',
    
      'Mantenha os cotovelos firmes e evite travar bruscamente a articulação no final da extensão.',
],
  },
  {
    id: 'ex_triceps_testa_halteres',
    name: 'Tríceps testa com halteres',
    primaryMuscleGroup: 'triceps',
    secondaryMuscleGroups: ['ombros'],
    compatibleEquipmentIds: ['std_general_halteres', 'std_general_bancos_retos'],
    equipmentAlternatives: [['std_general_halteres', 'std_general_bancos_retos']],
    shortDescription:
      'Tríceps testa deitado no banco com halteres, que permite trabalhar cada braço de forma independente com boa amplitude.',
    initialPosition:
      'Deite-se no banco reto segurando um halter em cada mão, com os braços estendidos acima do peito e as palmas voltadas uma para a outra.',
    executionSteps: [
      'Flexione os cotovelos e desça os halteres em direção às laterais da testa, mantendo os ombros fixos.',
      'Faça uma breve pausa no ponto de maior alongamento do tríceps.',
      'Estenda os cotovelos e leve os halteres de volta para cima, sem mover os ombros.',
      'Mantenha os cotovelos apontados para o teto durante toda a execução.',
    ],
    breathingGuide: 'Expire ao estender os cotovelos e inspire ao descer os halteres em direção à testa.',
    commonMistakes: [
      'Mover os ombros para frente e para trás, transformando o exercício em um supino.',
      'Deixar os halteres caírem rapidamente em direção à testa sem controle.',
    ],
    safetyTips: [
      'Use carga moderada e controle total da descida para proteger a testa e os cotovelos.',
    
      'Mantenha os cotovelos firmes e evite travar bruscamente a articulação no final da extensão.',
],
  },
  {
    id: 'ex_triceps_extensao_unilateral_polia_supinada',
    name: 'Extensão unilateral de tríceps na polia com pegada supinada',
    primaryMuscleGroup: 'triceps',
    secondaryMuscleGroups: ['abdomen_core'],
    compatibleEquipmentIds: ['std_general_polias_ajustaveis'],
    equipmentAlternatives: [['std_general_polias_ajustaveis']],
    shortDescription:
      'Extensão de tríceps com um braço por vez na polia alta em pegada supinada, ideal para corrigir desequilíbrios de força entre os dois lados.',
    initialPosition:
      'Fique em pé de frente para a polia alta, segurando a manopla com uma mão em pegada supinada (palma para cima), com o cotovelo flexionado e junto ao tronco.',
    executionSteps: [
      'Estenda o cotovelo empurrando a manopla para baixo até o braço ficar quase estendido.',
      'Contraia o tríceps no final do movimento por um instante.',
      'Flexione o cotovelo de forma controlada até retornar à posição inicial.',
      'Complete todas as repetições de um lado antes de trocar para o outro braço.',
    ],
    breathingGuide: 'Expire ao estender o cotovelo e inspire ao retornar controladamente.',
    commonMistakes: [
      'Mover o cotovelo para frente e para trás durante a extensão.',
      'Inclinar o tronco para o lado para ajudar a empurrar a carga.',
    ],
    safetyTips: [
      'Mantenha o cotovelo fixo junto ao corpo; se ele se mover, reduza a carga.',
    
      'Mantenha os cotovelos firmes e evite travar bruscamente a articulação no final da extensão.',
],
  },
  {
    id: 'ex_triceps_coice_polia_corda',
    name: 'Tríceps coice na polia com corda',
    primaryMuscleGroup: 'triceps',
    secondaryMuscleGroups: ['ombros'],
    compatibleEquipmentIds: ['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia'],
    equipmentAlternatives: [['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia']],
    shortDescription:
      'Tríceps coice na polia baixa com corda e tronco inclinado, que mantém tensão constante no tríceps ao longo de toda a extensão do cotovelo.',
    initialPosition:
      'Fique em pé ao lado da polia baixa, com o tronco inclinado à frente, segurando a corda com o braço do mesmo lado e o cotovelo junto ao corpo.',
    executionSteps: [
      'Leve o cotovelo para trás até o braço ficar paralelo ao chão.',
      'Estenda o cotovelo empurrando a corda para trás até o braço ficar quase estendido.',
      'Contraia o tríceps no final do movimento por um instante.',
      'Flexione o cotovelo de forma controlada até retornar à posição inicial.',
    ],
    breathingGuide: 'Expire ao estender o cotovelo para trás e inspire ao retornar controladamente.',
    commonMistakes: [
      'Balançar o braço como um pêndulo, sem fixar o cotovelo junto ao corpo.',
      'Girar o tronco para ajudar a estender o cotovelo.',
    ],
    safetyTips: [
      'Use carga leve, pois o coice exige controle e o tríceps trabalha em posição de desvantagem mecânica.',
    
      'Mantenha os cotovelos firmes e evite travar bruscamente a articulação no final da extensão.',
],
  },
  {
    id: 'ex_triceps_supino_fechado_smith',
    name: 'Supino fechado no Smith',
    primaryMuscleGroup: 'triceps',
    secondaryMuscleGroups: ['peito', 'ombros'],
    compatibleEquipmentIds: ['std_legs_smith_machine', 'std_general_bancos_retos'],
    equipmentAlternatives: [['std_legs_smith_machine', 'std_general_bancos_retos']],
    shortDescription:
      'Supino com pegada fechada na barra guiada do Smith, que transfere o foco do peitoral para o tríceps ao manter os cotovelos próximos ao corpo.',
    initialPosition:
      'Deite-se no banco reto sob a barra do Smith e segure-a com pegada pronada na largura dos ombros, com os braços estendidos acima do peito.',
    executionSteps: [
      'Desça a barra de forma controlada em direção à parte inferior do peito, mantendo os cotovelos junto ao corpo.',
      'Faça uma breve pausa com a barra próxima ao peito, sem encostar e sem relaxar.',
      'Empurre a barra para cima até estender os cotovelos, sem travar bruscamente.',
      'Mantenha os punhos firmes e alinhados com os antebraços durante toda a série.',
    ],
    breathingGuide: 'Expire ao empurrar a barra para cima e inspire ao descer controladamente.',
    commonMistakes: [
      'Abrir os cotovelos para os lados, transformando o movimento em um supino comum.',
      'Usar pegada estreita demais, sobrecarregando os punhos.',
    ],
    safetyTips: [
      'Peça ajuda de um parceiro com cargas altas e não solte a barra bruscamente no peito.',
    
      'Mantenha os cotovelos firmes e evite travar bruscamente a articulação no final da extensão.',
],
  },
  {
    id: 'ex_triceps_extensao_acima_cabeca_polia_corda',
    name: 'Extensão de tríceps acima da cabeça na polia',
    primaryMuscleGroup: 'triceps',
    secondaryMuscleGroups: ['ombros', 'abdomen_core'],
    compatibleEquipmentIds: ['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia'],
    equipmentAlternatives: [['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia']],
    shortDescription:
      'Extensão de tríceps acima da cabeça com corda na polia, que alonga a cabeça longa do tríceps com tensão constante.',
    initialPosition:
      'Fique de costas para a polia alta, segurando a corda com as duas mãos acima da cabeça, com os cotovelos flexionados e próximos às orelhas.',
    executionSteps: [
      'Afaste-se um passo da polia para manter a tensão no cabo durante todo o movimento.',
      'Estenda os cotovelos para a frente e para cima até os braços ficarem quase estendidos.',
      'Flexione os cotovelos de forma controlada, deixando a corda descer atrás da cabeça.',
      'Mantenha os cotovelos fixos e o tronco estável durante toda a série.',
    ],
    breathingGuide: 'Expire ao estender os cotovelos e inspire ao flexionar controladamente.',
    commonMistakes: [
      'Abrir os cotovelos para os lados, perdendo o alongamento do tríceps.',
      'Arquear a lombar para compensar a falta de mobilidade dos ombros.',
    ],
    safetyTips: [
      'Escolha uma carga que permita manter os cotovelos fixos; se eles se abrirem, reduza o peso.',
    
      'Mantenha os cotovelos firmes e evite travar bruscamente a articulação no final da extensão.',
],
  },
  {
    id: 'ex_triceps_frances_polia',
    name: 'Tríceps francês na polia',
    primaryMuscleGroup: 'triceps',
    secondaryMuscleGroups: ['ombros'],
    compatibleEquipmentIds: ['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia'],
    equipmentAlternatives: [['std_general_polias_ajustaveis', 'std_arms_barras_puxadores_polia']],
    shortDescription:
      'Tríceps francês deitado na polia baixa, com o cabo mantendo tensão constante no tríceps durante a extensão dos cotovelos.',
    initialPosition:
      'Deite-se no banco reto de frente para a polia baixa, segurando a barra com as duas mãos acima do peito e os cotovelos apontados para cima.',
    executionSteps: [
      'Flexione os cotovelos e desça as mãos em direção à testa, mantendo os ombros fixos.',
      'Faça uma breve pausa no ponto de maior alongamento do tríceps.',
      'Estenda os cotovelos e leve as mãos de volta para cima, sem mover os ombros.',
      'Mantenha os cotovelos apontados para o teto durante toda a execução.',
    ],
    breathingGuide: 'Expire ao estender os cotovelos e inspire ao descer controladamente.',
    commonMistakes: [
      'Mover os ombros para frente, transformando o movimento em um supino.',
      'Deixar o cabo puxar os braços rapidamente na descida, sem controle.',
    ],
    safetyTips: [
      'Ajuste a posição do banco para que o cabo fique alinhado com o movimento dos cotovelos.',
    
      'Mantenha os cotovelos firmes e evite travar bruscamente a articulação no final da extensão.',
],
  },
  {
    id: 'ex_quadriceps_agachamento_pausa_barra',
    name: 'Agachamento com pausa no fundo',
    primaryMuscleGroup: 'quadriceps',
    secondaryMuscleGroups: ['gluteos', 'abdomen_core'],
    compatibleEquipmentIds: ['std_general_barras_retas', 'std_general_rack_agachamento'],
    equipmentAlternatives: [['std_general_barras_retas', 'std_general_rack_agachamento']],
    shortDescription:
      'Agachamento com barra e pausa de dois segundos no ponto mais baixo, que elimina o impulso e aumenta o trabalho do quadríceps.',
    initialPosition:
      'Posicione a barra no trapézio, retire-a do rack, afaste-se dois passos e fique com os pés na largura dos ombros e os dedos levemente para fora.',
    executionSteps: [
      'Desça controladamente empurrando o quadril para trás e flexionando os joelhos.',
      'Faça uma pausa de dois segundos no ponto mais baixo, mantendo o tronco firme.',
      'Empurre o chão com os pés e suba sem balançar o tronco para a frente.',
      'Estenda os joelhos e o quadril no topo antes de iniciar a próxima repetição.',
    ],
    breathingGuide: 'Inspire ao descer, segure o ar na pausa e expire ao subir.',
    commonMistakes: [
      'Relaxar o tronco durante a pausa, perdendo a postura no fundo do agachamento.',
      'Deixar os joelhos caírem para dentro ao subir da pausa.',
    ],
    safetyTips: [
      'Use carga menor que a do agachamento tradicional, pois a pausa aumenta muito a dificuldade.',
    
      'Mantenha os joelhos alinhados com a ponta dos pés e os calcanhares firmes no chão.',
],
  },
  {
    id: 'ex_quadriceps_leg_press_horizontal',
    name: 'Leg press horizontal',
    primaryMuscleGroup: 'quadriceps',
    secondaryMuscleGroups: ['gluteos', 'panturrilhas'],
    compatibleEquipmentIds: ['std_legs_leg_press_horizontal'],
    equipmentAlternatives: [['std_legs_leg_press_horizontal']],
    shortDescription:
      'Leg press horizontal sentado, que trabalha o quadríceps com as costas totalmente apoiadas e menor carga sobre a coluna.',
    initialPosition:
      'Sente-se no aparelho com as costas apoiadas no encosto e os pés na plataforma na largura dos ombros, com os joelhos flexionados.',
    executionSteps: [
      'Empurre a plataforma estendendo os joelhos até quase a extensão completa, sem travar bruscamente.',
      'Desça a plataforma de forma controlada até os joelhos formarem cerca de 90 graus.',
      'Mantenha os calcanhares apoiados na plataforma durante todo o movimento.',
      'Evite tirar o quadril e a lombar do encosto durante a execução.',
    ],
    breathingGuide: 'Expire ao empurrar a plataforma e inspire ao retornar controladamente.',
    commonMistakes: [
      'Travar os joelhos com impacto no final da extensão.',
      'Descer a plataforma além do ponto em que a lombar sai do encosto.',
    ],
    safetyTips: [
      'Confira as travas de segurança do aparelho antes de iniciar a série.',
    
      'Mantenha os joelhos alinhados com a ponta dos pés e os calcanhares firmes no chão.',
],
  },
  {
    id: 'ex_quadriceps_cadeira_extensora_pausa_isometrica',
    name: 'Cadeira extensora com pausa isométrica',
    primaryMuscleGroup: 'quadriceps',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_legs_cadeira_extensora'],
    equipmentAlternatives: [['std_legs_cadeira_extensora']],
    shortDescription:
      'Cadeira extensora com pausa de dois segundos no topo, que aumenta o tempo sob tensão e a contração do quadríceps.',
    initialPosition:
      'Sente-se na cadeira extensora com as costas apoiadas, os joelhos alinhados ao eixo do aparelho e os tornozelos atrás do rolete.',
    executionSteps: [
      'Estenda os joelhos levantando o rolete até as pernas ficarem quase estendidas.',
      'Segure a contração no topo por dois segundos, apertando o quadríceps.',
      'Desça o rolete de forma lenta e controlada até a posição inicial.',
      'Evite balançar o tronco ou levantar o quadril do assento.',
    ],
    breathingGuide: 'Expire ao estender os joelhos e inspire ao descer controladamente.',
    commonMistakes: [
      'Usar impulso do tronco para levantar o rolete.',
      'Deixar o peso cair rapidamente na descida, sem resistir ao movimento.',
    ],
    safetyTips: [
      'Ajuste o encosto e o rolete para que o joelho fique alinhado ao eixo de rotação do aparelho.',
    
      'Mantenha os joelhos alinhados com a ponta dos pés e os calcanhares firmes no chão.',
],
  },
  {
    id: 'ex_quadriceps_afundo_lateral_halteres',
    name: 'Afundo lateral com halteres',
    primaryMuscleGroup: 'quadriceps',
    secondaryMuscleGroups: ['gluteos', 'adutores_abdutores'],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Afundo lateral com halteres que trabalha o quadríceps, os glúteos e os adutores, além de melhorar o equilíbrio e a mobilidade do quadril.',
    initialPosition:
      'Fique em pé segurando um halter em cada mão ao lado do corpo, com os pés juntos e o tronco ereto.',
    executionSteps: [
      'Dê um passo largo para o lado e flexione o joelho dessa perna, empurrando o quadril para trás.',
      'Mantenha a outra perna estendida e o pé apoiado no chão durante o afundo.',
      'Empurre o chão com o pé da perna flexionada e retorne à posição inicial.',
      'Alterne os lados a cada repetição, mantendo o tronco ereto.',
    ],
    breathingGuide: 'Inspire ao descer no afundo e expire ao empurrar o chão para voltar.',
    commonMistakes: [
      'Deixar o joelho da perna de apoio cair para dentro durante o afundo.',
      'Inclinar o tronco excessivamente para a frente ao descer.',
    ],
    safetyTips: [
      'Comece com passos curtos e cargas leves até dominar o equilíbrio do movimento lateral.',
    
      'Mantenha os joelhos alinhados com a ponta dos pés e os calcanhares firmes no chão.',
],
  },
  {
    id: 'ex_quadriceps_agachamento_zercher_barra',
    name: 'Agachamento Zercher com barra',
    primaryMuscleGroup: 'quadriceps',
    secondaryMuscleGroups: ['gluteos', 'abdomen_core'],
    compatibleEquipmentIds: ['std_general_barras_retas', 'std_general_rack_agachamento'],
    equipmentAlternatives: [['std_general_barras_retas', 'std_general_rack_agachamento']],
    shortDescription:
      'Agachamento com a barra apoiada na dobra dos cotovelos, que exige muito do tronco e trabalha intensamente o quadríceps.',
    initialPosition:
      'Retire a barra do rack apoiada na dobra dos cotovelos, com os braços cruzados à frente do peito e os pés na largura dos ombros.',
    executionSteps: [
      'Mantenha os cotovelos altos e o tronco ereto durante todo o movimento.',
      'Desça controladamente até as coxas ficarem paralelas ao chão.',
      'Empurre o chão com os pés e suba mantendo a barra firme nos cotovelos.',
      'Estenda os joelhos e o quadril no topo antes da próxima repetição.',
    ],
    breathingGuide: 'Inspire ao descer e expire ao subir, mantendo o abdômen contraído.',
    commonMistakes: [
      'Deixar os cotovelos caírem, o que arredonda a parte superior das costas.',
      'Usar carga excessiva antes de adaptar os cotovelos ao apoio da barra.',
    ],
    safetyTips: [
      'Use proteção nos cotovelos e carga moderada nas primeiras sessões para adaptar a articulação.',
    
      'Mantenha os joelhos alinhados com a ponta dos pés e os calcanhares firmes no chão.',
],
  },
  {
    id: 'ex_quadriceps_agachamento_kettlebell_peito',
    name: 'Agachamento com kettlebell no peito',
    primaryMuscleGroup: 'quadriceps',
    secondaryMuscleGroups: ['gluteos', 'abdomen_core'],
    compatibleEquipmentIds: ['std_general_kettlebells'],
    equipmentAlternatives: [['std_general_kettlebells']],
    shortDescription:
      'Agachamento segurando o kettlebell junto ao peito, variação acessível que reforça a postura ereta e o trabalho do quadríceps.',
    initialPosition:
      'Segure o kettlebell com as duas mãos junto ao peito, com os cotovelos próximos ao corpo e os pés na largura dos ombros.',
    executionSteps: [
      'Desça controladamente até as coxas ficarem paralelas ao chão, mantendo os calcanhares no chão.',
      'Mantenha os cotovelos para dentro e o tronco ereto durante a descida.',
      'Empurre o chão com os pés e suba até estender os joelhos e o quadril.',
      'Evite deixar os joelhos caírem para dentro ao subir.',
    ],
    breathingGuide: 'Inspire ao descer e expire ao subir, mantendo o abdômen contraído.',
    commonMistakes: [
      'Arredondar a parte superior das costas ao segurar o kettlebell.',
      'Levantar os calcanhares do chão no ponto mais baixo do agachamento.',
    ],
    safetyTips: [
      'Se os calcanhares levantarem, reduza a profundidade até melhorar a mobilidade do tornozelo.',
    
      'Mantenha os joelhos alinhados com a ponta dos pés e os calcanhares firmes no chão.',
],
  },
  {
    id: 'ex_quadriceps_agachamento_calcanhar_elevado_barra',
    name: 'Agachamento com calcanhar elevado e barra',
    primaryMuscleGroup: 'quadriceps',
    secondaryMuscleGroups: ['gluteos', 'panturrilhas'],
    compatibleEquipmentIds: ['std_general_barras_retas', 'std_general_rack_agachamento', 'std_general_anilhas'],
    equipmentAlternatives: [['std_general_barras_retas', 'std_general_rack_agachamento', 'std_general_anilhas']],
    shortDescription:
      'Agachamento com barra e calcanhares elevados sobre anilhas, que aumenta a flexão do joelho e o foco no quadríceps.',
    initialPosition:
      'Posicione a barra no trapézio e coloque os calcanhares sobre anilhas no chão, com os pés na largura dos ombros.',
    executionSteps: [
      'Desça controladamente mantendo o tronco ereto e os joelhos alinhados com os pés.',
      'Aproveite a maior flexão do joelho para descer até as coxas ficarem paralelas ao chão.',
      'Empurre o chão com a parte da frente dos pés e suba de forma controlada.',
      'Estenda os joelhos e o quadril no topo antes da próxima repetição.',
    ],
    breathingGuide: 'Inspire ao descer e expire ao subir, mantendo o abdômen contraído.',
    commonMistakes: [
      'Usar anilhas altas demais, o que desequilibra o movimento.',
      'Deixar os joelhos caírem para dentro ao subir.',
    ],
    safetyTips: [
      'Use anilhas baixas e estáveis e reduza a carga até se adaptar à nova posição dos pés.',
    
      'Mantenha os joelhos alinhados com a ponta dos pés e os calcanhares firmes no chão.',
],
  },
  {
    id: 'ex_quadriceps_leg_press_pes_juntos',
    name: 'Leg press 45° com pés juntos',
    primaryMuscleGroup: 'quadriceps',
    secondaryMuscleGroups: ['gluteos'],
    compatibleEquipmentIds: ['std_legs_leg_press_45'],
    equipmentAlternatives: [['std_legs_leg_press_45']],
    shortDescription:
      'Leg press 45° com os pés juntos e no centro da plataforma, variação que aumenta a flexão do joelho e o trabalho do quadríceps.',
    initialPosition:
      'Sente-se no leg press 45° com as costas apoiadas e os pés juntos no centro da plataforma, com os joelhos flexionados.',
    executionSteps: [
      'Empurre a plataforma estendendo os joelhos até quase a extensão completa.',
      'Desça a plataforma de forma controlada até os joelhos formarem cerca de 90 graus.',
      'Mantenha os calcanhares apoiados e os joelhos alinhados com os pés.',
      'Evite tirar o quadril e a lombar do encosto durante a execução.',
    ],
    breathingGuide: 'Expire ao empurrar a plataforma e inspire ao retornar controladamente.',
    commonMistakes: [
      'Afastar os pés durante a série, perdendo o posicionamento planejado.',
      'Travar os joelhos com impacto no final da extensão.',
    ],
    safetyTips: [
      'Confira as travas de segurança do aparelho antes de iniciar a série.',
    
      'Mantenha os joelhos alinhados com a ponta dos pés e os calcanhares firmes no chão.',
],
  },
  {
    id: 'ex_posterior_mesa_flexora_unilateral',
    name: 'Mesa flexora unilateral',
    primaryMuscleGroup: 'posterior_coxa',
    secondaryMuscleGroups: ['gluteos', 'panturrilhas'],
    compatibleEquipmentIds: ['std_legs_mesa_flexora'],
    equipmentAlternatives: [['std_legs_mesa_flexora']],
    shortDescription:
      'Flexão de joelho deitado com uma perna por vez na mesa flexora, ideal para corrigir desequilíbrios entre as pernas.',
    initialPosition:
      'Deite-se de bruços na mesa flexora com uma perna posicionada sob o rolete e a outra perna fora do aparelho, apoiada ao lado.',
    executionSteps: [
      'Flexione o joelho da perna de trabalho levando o calcanhar em direção ao glúteo.',
      'Contraia o posterior da coxa no topo do movimento por um instante.',
      'Estenda o joelho de forma controlada até quase a extensão completa.',
      'Complete todas as repetições de um lado antes de trocar para a outra perna.',
    ],
    breathingGuide: 'Expire ao flexionar o joelho e inspire ao estender controladamente.',
    commonMistakes: [
      'Levantar o quadril do aparelho para ajudar a flexionar o joelho.',
      'Usar impulso no início da flexão em vez de contrair o posterior da coxa.',
    ],
    safetyTips: [
      'Ajuste o rolete para ficar logo acima do calcanhar e não sobre a panturrilha.',
    
      'Evite estender o joelho bruscamente com carga e preserve a coluna neutra.',
],
  },
  {
    id: 'ex_posterior_terra_romeno_smith',
    name: 'Terra romeno no Smith',
    primaryMuscleGroup: 'posterior_coxa',
    secondaryMuscleGroups: ['gluteos', 'lombar'],
    compatibleEquipmentIds: ['std_legs_smith_machine'],
    equipmentAlternatives: [['std_legs_smith_machine']],
    shortDescription:
      'Terra romeno na máquina Smith, com trajetória guiada que facilita o aprendizado da dobradiça do quadril com segurança.',
    initialPosition:
      'Fique em pé dentro do Smith com os pés na largura do quadril, segurando a barra à frente das coxas com pegada pronada.',
    executionSteps: [
      'Empurre o quadril para trás e desça a barra junto às pernas, mantendo os joelhos levemente flexionados.',
      'Desça até sentir o alongamento do posterior da coxa, sem arredondar a lombar.',
      'Empurre o quadril para a frente e retorne à posição ereta, contraindo os glúteos.',
      'Mantenha a barra próxima ao corpo durante todo o movimento.',
    ],
    breathingGuide: 'Inspire ao descer a barra e expire ao empurrar o quadril para a frente.',
    commonMistakes: [
      'Flexionar demais os joelhos, transformando o movimento em um agachamento.',
      'Arredondar a lombar no ponto mais baixo do movimento.',
    ],
    safetyTips: [
      'Trave a barra nos ganchos de segurança ao final da série antes de soltar a pegada.',
    
      'Evite estender o joelho bruscamente com carga e preserve a coluna neutra.',
],
  },
  {
    id: 'ex_posterior_flexora_elastico_deitado',
    name: 'Flexão de joelhos com elástico deitado',
    primaryMuscleGroup: 'posterior_coxa',
    secondaryMuscleGroups: ['gluteos'],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia', 'std_general_colchonetes'],
    equipmentAlternatives: [['std_general_elasticos_resistencia', 'std_general_colchonetes']],
    shortDescription:
      'Flexão de joelhos deitado no colchonete com elástico preso aos tornozelos, opção de baixo impacto para o posterior da coxa.',
    initialPosition:
      'Deite-se de bruços no colchonete com o elástico preso aos tornozelos e fixado em um ponto baixo e estável atrás de você.',
    executionSteps: [
      'Flexione os joelhos levando os calcanhares em direção aos glúteos, contra o elástico.',
      'Contraia o posterior da coxa no topo do movimento por um instante.',
      'Estenda os joelhos de forma lenta, resistindo à tração do elástico.',
      'Mantenha o quadril apoiado no colchonete durante toda a execução.',
    ],
    breathingGuide: 'Expire ao flexionar os joelhos e inspire ao estender controladamente.',
    commonMistakes: [
      'Levantar o quadril do colchonete para ajudar na flexão.',
      'Deixar o elástico puxar as pernas rapidamente na descida, sem controle.',
    ],
    safetyTips: [
      'Verifique se o elástico está íntegro e bem fixado antes de iniciar a série.',
    
      'Evite estender o joelho bruscamente com carga e preserve a coluna neutra.',
],
  },
  {
    id: 'ex_posterior_terra_sumo_barra',
    name: 'Levantamento terra sumô com barra',
    primaryMuscleGroup: 'posterior_coxa',
    secondaryMuscleGroups: ['gluteos', 'quadriceps', 'costas'],
    compatibleEquipmentIds: ['std_general_barras_retas'],
    equipmentAlternatives: [['std_general_barras_retas']],
    shortDescription:
      'Levantamento terra com pegada sumô e pernas afastadas, que trabalha posterior da coxa, glúteos e costas com tronco mais ereto.',
    initialPosition:
      'Fique em pé com os pés bem afastados e os dedos para fora, com a barra no chão entre as pernas e as mãos segurando a barra por dentro dos joelhos.',
    executionSteps: [
      'Empurre o chão com os pés e estenda os joelhos e o quadril ao mesmo tempo.',
      'Mantenha a barra próxima ao corpo e a coluna neutra durante toda a subida.',
      'Trave o quadril no topo, contraindo os glúteos sem arquear a lombar.',
      'Desça a barra de forma controlada até o chão antes da próxima repetição.',
    ],
    breathingGuide: 'Inspire antes de puxar, segure o ar na subida e expire ao travar o quadril.',
    commonMistakes: [
      'Deixar os joelhos caírem para dentro ao iniciar a puxada.',
      'Puxar a barra com as costas arredondadas em vez de empurrar o chão com as pernas.',
    ],
    safetyTips: [
      'Aprenda o movimento com carga leve e só aumente o peso quando a coluna permanecer neutra em todas as repetições.',
    
      'Evite estender o joelho bruscamente com carga e preserve a coluna neutra.',
],
  },
  {
    id: 'ex_posterior_stiff_unilateral_halter',
    name: 'Stiff unilateral com halter',
    primaryMuscleGroup: 'posterior_coxa',
    secondaryMuscleGroups: ['gluteos', 'abdomen_core'],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Stiff com uma perna por vez segurando um halter, que alonga o posterior da coxa e desafia o equilíbrio e a estabilidade do quadril.',
    initialPosition:
      'Fique em pé apoiado em uma perna, segurando um halter com a mão do mesmo lado, com o joelho de apoio levemente flexionado.',
    executionSteps: [
      'Empurre o quadril para trás e incline o tronco à frente, elevando a perna livre para trás.',
      'Desça o halter em direção ao chão, mantendo a coluna neutra e o quadril nivelado.',
      'Retorne à posição ereta empurrando o quadril para a frente e contraindo o glúteo.',
      'Complete todas as repetições de um lado antes de trocar para a outra perna.',
    ],
    breathingGuide: 'Inspire ao descer o tronco e expire ao retornar à posição ereta.',
    commonMistakes: [
      'Girar o quadril e abrir a perna livre para o lado durante o movimento.',
      'Arredondar a lombar para alcançar maior amplitude na descida.',
    ],
    safetyTips: [
      'Apoie a mão livre em um suporte nas primeiras sessões até dominar o equilíbrio.',
    
      'Evite estender o joelho bruscamente com carga e preserve a coluna neutra.',
],
  },
  {
    id: 'ex_posterior_good_morning_smith',
    name: 'Good morning no Smith',
    primaryMuscleGroup: 'posterior_coxa',
    secondaryMuscleGroups: ['gluteos', 'lombar'],
    compatibleEquipmentIds: ['std_legs_smith_machine'],
    equipmentAlternatives: [['std_legs_smith_machine']],
    shortDescription:
      'Good morning na máquina Smith, com a barra nos ombros e trajetória guiada para fortalecer o posterior da coxa e a lombar.',
    initialPosition:
      'Posicione a barra do Smith no trapézio, com os pés na largura do quadril e os joelhos levemente flexionados.',
    executionSteps: [
      'Empurre o quadril para trás e incline o tronco à frente de forma controlada.',
      'Desça até o tronco ficar próximo da horizontal, sem arredondar a lombar.',
      'Empurre o quadril para a frente e retorne à posição ereta.',
      'Mantenha a barra firme nos ombros e o abdômen contraído durante toda a série.',
    ],
    breathingGuide: 'Inspire ao inclinar o tronco e expire ao retornar à posição ereta.',
    commonMistakes: [
      'Flexionar demais os joelhos, transformando o movimento em um agachamento.',
      'Descer com a lombar arredondada, perdendo a posição neutra da coluna.',
    ],
    safetyTips: [
      'Use carga leve e amplitude moderada, pois o exercício exige muito da lombar.',
    
      'Evite estender o joelho bruscamente com carga e preserve a coluna neutra.',
],
  },
  {
    id: 'ex_gluteos_ponte_gluteos_barra',
    name: 'Ponte de glúteos com barra',
    primaryMuscleGroup: 'gluteos',
    secondaryMuscleGroups: ['posterior_coxa', 'abdomen_core'],
    compatibleEquipmentIds: ['std_general_barras_retas', 'std_general_colchonetes'],
    equipmentAlternatives: [['std_general_barras_retas', 'std_general_colchonetes']],
    shortDescription:
      'Ponte de glúteos deitado com barra sobre o quadril, que permite usar carga maior que a ponte com peso corporal.',
    initialPosition:
      'Deite-se de costas no colchonete com os joelhos flexionados e os pés no chão, com a barra apoiada sobre o quadril.',
    executionSteps: [
      'Empurre os calcanhares no chão e eleve o quadril até alinhar joelhos, quadril e ombros.',
      'Contraia os glúteos no topo do movimento por um instante.',
      'Desça o quadril de forma controlada até quase tocar o chão.',
      'Mantenha as costelas baixas e evite arquear a lombar no topo.',
    ],
    breathingGuide: 'Expire ao elevar o quadril e inspire ao descer controladamente.',
    commonMistakes: [
      'Arquear a lombar no topo em vez de contrair os glúteos.',
      'Empurrar com a ponta dos pés, transferindo o esforço para a panturrilha.',
    ],
    safetyTips: [
      'Use uma proteção acolchoada sobre a barra para não machucar o quadril.',
    
      'Contraia os glúteos no topo do movimento sem hiperestender a lombar.',
],
  },
  {
    id: 'ex_gluteos_extensao_quadril_quatro_apoios',
    name: 'Extensão de quadril em quatro apoios',
    primaryMuscleGroup: 'gluteos',
    secondaryMuscleGroups: ['abdomen_core', 'posterior_coxa'],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    shortDescription:
      'Extensão de quadril em quatro apoios com peso corporal, exercício simples e seguro para ativar e fortalecer os glúteos.',
    initialPosition:
      'Fique em quatro apoios no chão, com as mãos sob os ombros, os joelhos sob o quadril e a coluna neutra.',
    executionSteps: [
      'Estenda uma perna para trás e para cima, mantendo o joelho flexionado a 90 graus.',
      'Contraia o glúteo no topo do movimento sem arquear a lombar.',
      'Desça a perna de forma controlada até o joelho quase tocar o chão.',
      'Complete todas as repetições de um lado antes de trocar para a outra perna.',
    ],
    breathingGuide: 'Expire ao estender a perna para trás e inspire ao retornar controladamente.',
    commonMistakes: [
      'Arquear a lombar no topo do movimento, transferindo o esforço para as costas.',
      'Girar o quadril para o lado ao elevar a perna.',
    ],
    safetyTips: [
      'Mantenha o abdômen contraído e o quadril nivelado durante toda a execução.',
    
      'Contraia os glúteos no topo do movimento sem hiperestender a lombar.',
],
  },
  {
    id: 'ex_gluteos_elevacao_pelvica_unilateral_maquina',
    name: 'Elevação pélvica unilateral na máquina',
    primaryMuscleGroup: 'gluteos',
    secondaryMuscleGroups: ['posterior_coxa', 'abdomen_core'],
    compatibleEquipmentIds: ['std_legs_glute_drive'],
    equipmentAlternatives: [['std_legs_glute_drive']],
    shortDescription:
      'Elevação pélvica com uma perna por vez no glute drive, que isola cada glúteo e corrige desequilíbrios de força entre os lados.',
    initialPosition:
      'Posicione-se no glute drive com as costas apoiadas, um pé na plataforma e a outra perna suspensa, com o cinto sobre o quadril.',
    executionSteps: [
      'Empurre a plataforma com o pé apoiado e eleve o quadril até alinhar joelho, quadril e ombros.',
      'Contraia o glúteo no topo do movimento por um instante.',
      'Desça o quadril de forma controlada até a posição inicial.',
      'Complete todas as repetições de um lado antes de trocar para a outra perna.',
    ],
    breathingGuide: 'Expire ao elevar o quadril e inspire ao descer controladamente.',
    commonMistakes: [
      'Arquear a lombar no topo em vez de contrair o glúteo.',
      'Empurrar a plataforma com a ponta do pé, transferindo o esforço para a panturrilha.',
    ],
    safetyTips: [
      'Ajuste o cinto e a plataforma antes de iniciar para que o quadril fique na posição correta.',
    
      'Contraia os glúteos no topo do movimento sem hiperestender a lombar.',
],
  },
  {
    id: 'ex_gluteos_agachamento_bulgaro_foco_gluteos',
    name: 'Agachamento búlgaro com foco em glúteos',
    primaryMuscleGroup: 'gluteos',
    secondaryMuscleGroups: ['quadriceps', 'abdomen_core'],
    compatibleEquipmentIds: ['std_general_halteres', 'std_general_bancos_retos'],
    equipmentAlternatives: [['std_general_halteres', 'std_general_bancos_retos']],
    shortDescription:
      'Agachamento búlgaro com passo longo e tronco inclinado, variação que desloca o foco do quadríceps para os glúteos.',
    initialPosition:
      'Fique de costas para o banco com um pé apoiado atrás sobre ele e o pé da frente bem afastado, segurando um halter em cada mão.',
    executionSteps: [
      'Incline levemente o tronco à frente e desça flexionando o joelho da frente.',
      'Desça até a coxa da frente ficar próxima da paralela ao chão.',
      'Empurre o chão com o pé da frente e suba, contraindo o glúteo.',
      'Complete todas as repetições de um lado antes de trocar para a outra perna.',
    ],
    breathingGuide: 'Inspire ao descer e expire ao subir, mantendo o abdômen contraído.',
    commonMistakes: [
      'Deixar o joelho da frente cair para dentro durante a descida.',
      'Usar passo curto demais, o que devolve o foco para o quadríceps.',
    ],
    safetyTips: [
      'Apoie-se em um suporte nas primeiras repetições até encontrar o equilíbrio com o passo longo.',
    
      'Contraia os glúteos no topo do movimento sem hiperestender a lombar.',
],
  },
  {
    id: 'ex_gluteos_coice_maquina',
    name: 'Coice de glúteo na máquina',
    primaryMuscleGroup: 'gluteos',
    secondaryMuscleGroups: ['posterior_coxa'],
    compatibleEquipmentIds: ['std_legs_maquina_gluteo'],
    equipmentAlternatives: [['std_legs_maquina_gluteo']],
    shortDescription:
      'Coice de glúteo na máquina com a perna apoiada no rolete, exercício guiado que isola o glúteo com boa estabilidade.',
    initialPosition:
      'Fique em pé na máquina com o tronco inclinado e apoiado, com uma perna no apoio e a outra perna atrás do rolete.',
    executionSteps: [
      'Empurre o rolete para trás e para cima, estendendo o quadril da perna de trabalho.',
      'Contraia o glúteo no final do movimento por um instante.',
      'Retorne a perna de forma controlada até a posição inicial.',
      'Complete todas as repetições de um lado antes de trocar para a outra perna.',
    ],
    breathingGuide: 'Expire ao empurrar o rolete para trás e inspire ao retornar controladamente.',
    commonMistakes: [
      'Arquear a lombar para empurrar o rolete mais para trás.',
      'Girar o quadril durante a extensão, perdendo o isolamento do glúteo.',
    ],
    safetyTips: [
      'Ajuste a altura do rolete para que a perna trabalhe em um arco confortável, sem dor no quadril.',
    
      'Contraia os glúteos no topo do movimento sem hiperestender a lombar.',
],
  },
  {
    id: 'ex_gluteos_hip_thrust_halter',
    name: 'Hip thrust com halter no solo',
    primaryMuscleGroup: 'gluteos',
    secondaryMuscleGroups: ['posterior_coxa', 'abdomen_core'],
    compatibleEquipmentIds: ['std_general_halteres', 'std_general_colchonetes'],
    equipmentAlternatives: [['std_general_halteres', 'std_general_colchonetes']],
    shortDescription:
      'Hip thrust com halter sobre o quadril, com as costas apoiadas no chão, variação acessível para fortalecer os glúteos com carga.',
    initialPosition:
      'Deite-se de costas no colchonete com os joelhos flexionados, os pés no chão e um halter apoiado sobre o quadril.',
    executionSteps: [
      'Empurre os calcanhares no chão e eleve o quadril até alinhar joelhos, quadril e ombros.',
      'Contraia os glúteos no topo do movimento por um instante.',
      'Desça o quadril de forma controlada até quase tocar o chão.',
      'Mantenha o halter firme sobre o quadril com as duas mãos durante toda a série.',
    ],
    breathingGuide: 'Expire ao elevar o quadril e inspire ao descer controladamente.',
    commonMistakes: [
      'Arquear a lombar no topo em vez de contrair os glúteos.',
      'Apoiar o peso nos dedos dos pés, transferindo o esforço para a panturrilha.',
    ],
    safetyTips: [
      'Segure o halter com firmeza para que ele não role do quadril durante o movimento.',
    
      'Contraia os glúteos no topo do movimento sem hiperestender a lombar.',
],
  },
  {
    id: 'ex_panturrilhas_sentado_unilateral_maquina',
    name: 'Elevação de panturrilhas sentado unilateral na máquina',
    primaryMuscleGroup: 'panturrilhas',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_legs_panturrilha_sentada'],
    equipmentAlternatives: [['std_legs_panturrilha_sentada']],
    shortDescription:
      'Elevação de panturrilha sentado com uma perna por vez na máquina, com foco no sóleo e correção de desequilíbrios entre as pernas.',
    initialPosition:
      'Sente-se na máquina com um pé sobre a plataforma e o joelho flexionado a 90 graus, com o apoio sobre a coxa da perna de trabalho.',
    executionSteps: [
      'Eleve o calcanhar o máximo possível, contraindo a panturrilha no topo.',
      'Faça uma breve pausa no ponto de maior contração.',
      'Desça o calcanhar de forma controlada até alongar a panturrilha.',
      'Complete todas as repetições de um lado antes de trocar para a outra perna.',
    ],
    breathingGuide: 'Expire ao elevar o calcanhar e inspire ao descer controladamente.',
    commonMistakes: [
      'Fazer repetições curtas sem alongar a panturrilha na descida.',
      'Balançar o joelho para ajudar a levantar a carga.',
    ],
    safetyTips: [
      'Ajuste o apoio da coxa para que a perna fique firme sem comprimir o joelho.',
    
      'Execute a elevação com amplitude completa e sem quicar no degrau.',
],
  },
  {
    id: 'ex_panturrilhas_smith_unilateral',
    name: 'Elevação de panturrilhas no Smith unilateral',
    primaryMuscleGroup: 'panturrilhas',
    secondaryMuscleGroups: ['abdomen_core'],
    compatibleEquipmentIds: ['std_legs_smith_machine'],
    equipmentAlternatives: [['std_legs_smith_machine']],
    shortDescription:
      'Elevação de panturrilha em pé com uma perna por vez no Smith, que permite usar carga maior com estabilidade e boa amplitude.',
    initialPosition:
      'Fique em pé dentro do Smith com a barra nos ombros, um pé sobre uma anilha no chão e a outra perna suspensa atrás do corpo.',
    executionSteps: [
      'Eleve o calcanhar o máximo possível, ficando na ponta do pé.',
      'Faça uma breve pausa no topo, contraindo a panturrilha.',
      'Desça o calcanhar de forma controlada até alongar a panturrilha.',
      'Complete todas as repetições de um lado antes de trocar para a outra perna.',
    ],
    breathingGuide: 'Expire ao elevar o calcanhar e inspire ao descer controladamente.',
    commonMistakes: [
      'Flexionar o joelho para ajudar a levantar a carga.',
      'Fazer repetições rápidas sem pausa no topo do movimento.',
    ],
    safetyTips: [
      'Use carga moderada e trave a barra nos ganchos de segurança ao final da série.',
    
      'Execute a elevação com amplitude completa e sem quicar no degrau.',
],
  },
  {
    id: 'ex_panturrilhas_elastico_sentado',
    name: 'Elevação de panturrilhas com elástico sentado',
    primaryMuscleGroup: 'panturrilhas',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Elevação de panturrilha sentado com elástico ao redor da ponta do pé, opção leve e de baixo impacto para o sóleo.',
    initialPosition:
      'Sente-se no chão com as pernas estendidas, com o elástico ao redor da ponta de um pé e as pontas seguradas com as mãos.',
    executionSteps: [
      'Empurre a ponta do pé para longe do corpo, estendendo o tornozelo contra o elástico.',
      'Contraia a panturrilha no final do movimento por um instante.',
      'Retorne o pé de forma controlada até a posição inicial, resistindo ao elástico.',
      'Complete todas as repetições de um lado antes de trocar para o outro pé.',
    ],
    breathingGuide: 'Expire ao empurrar a ponta do pé e inspire ao retornar controladamente.',
    commonMistakes: [
      'Mover o joelho em vez de articular apenas o tornozelo.',
      'Deixar o elástico puxar o pé rapidamente no retorno, sem controle.',
    ],
    safetyTips: [
      'Verifique se o elástico está íntegro e bem posicionado ao redor do pé antes de iniciar.',
    
      'Execute a elevação com amplitude completa e sem quicar no degrau.',
],
  },
  {
    id: 'ex_panturrilhas_em_pe_barra_costas',
    name: 'Elevação de panturrilhas em pé com barra nas costas',
    primaryMuscleGroup: 'panturrilhas',
    secondaryMuscleGroups: ['abdomen_core'],
    compatibleEquipmentIds: ['std_general_barras_retas', 'std_general_rack_agachamento'],
    equipmentAlternatives: [['std_general_barras_retas', 'std_general_rack_agachamento']],
    shortDescription:
      'Elevação de panturrilha em pé com barra nas costas, exercício clássico de gastrocnêmio com carga livre e grande amplitude.',
    initialPosition:
      'Retire a barra do rack e posicione-a no trapézio, com os pés na largura do quadril sobre uma anilha, com os calcanhares para fora.',
    executionSteps: [
      'Eleve os calcanhares o máximo possível, ficando na ponta dos pés.',
      'Faça uma breve pausa no topo, contraindo as panturrilhas.',
      'Desça os calcanhares de forma controlada até alongar as panturrilhas.',
      'Mantenha os joelhos quase estendidos e o tronco ereto durante toda a série.',
    ],
    breathingGuide: 'Expire ao elevar os calcanhares e inspire ao descer controladamente.',
    commonMistakes: [
      'Flexionar os joelhos para ajudar a levantar a carga.',
      'Fazer repetições curtas sem descer os calcanhares até o alongamento completo.',
    ],
    safetyTips: [
      'Use anilhas estáveis sob os pés e carga moderada para não perder o equilíbrio.',
    
      'Execute a elevação com amplitude completa e sem quicar no degrau.',
],
  },
  {
    id: 'ex_panturrilhas_leg_press_unilateral',
    name: 'Elevação de panturrilhas no leg press unilateral',
    primaryMuscleGroup: 'panturrilhas',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_legs_leg_press_45'],
    equipmentAlternatives: [['std_legs_leg_press_45']],
    shortDescription:
      'Elevação de panturrilha com uma perna por vez no leg press 45°, com boa estabilidade e amplitude para o gastrocnêmio.',
    initialPosition:
      'Sente-se no leg press 45° com um pé na parte inferior da plataforma, com a perna quase estendida e a outra perna fora da plataforma.',
    executionSteps: [
      'Empurre a plataforma com a ponta do pé, elevando o calcanhar o máximo possível.',
      'Faça uma breve pausa no topo, contraindo a panturrilha.',
      'Desça o calcanhar de forma controlada até alongar a panturrilha.',
      'Complete todas as repetições de um lado antes de trocar para a outra perna.',
    ],
    breathingGuide: 'Expire ao elevar o calcanhar e inspire ao descer controladamente.',
    commonMistakes: [
      'Flexionar o joelho durante o movimento, reduzindo o trabalho da panturrilha.',
      'Deixar a plataforma descer rapidamente sem controle na fase excêntrica.',
    ],
    safetyTips: [
      'Confira as travas de segurança do aparelho antes de iniciar a série.',
    
      'Execute a elevação com amplitude completa e sem quicar no degrau.',
],
  },
  {
    id: 'ex_panturrilhas_em_pe_elastico',
    name: 'Elevação de panturrilhas em pé com elástico',
    primaryMuscleGroup: 'panturrilhas',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_elasticos_resistencia'],
    equipmentAlternatives: [['std_general_elasticos_resistencia']],
    shortDescription:
      'Elevação de panturrilhas em pé com elástico sob os pés, opção leve e de baixo impacto para o gastrocnêmio com tensão progressiva.',
    initialPosition:
      'Fique em pé sobre o centro do elástico, com as pontas dos pés sobre ele e as alças seguradas com as mãos ao lado do corpo.',
    executionSteps: [
      'Eleve os calcanhares o máximo possível, ficando na ponta dos pés.',
      'Faça uma breve pausa no topo, contraindo as panturrilhas.',
      'Desça os calcanhares de forma controlada até alongar as panturrilhas.',
      'Mantenha os joelhos quase estendidos e o tronco ereto durante toda a série.',
    ],
    breathingGuide: 'Expire ao elevar os calcanhares e inspire ao descer controladamente.',
    commonMistakes: [
      'Flexionar os joelhos para ajudar a levantar os calcanhares.',
      'Fazer repetições curtas sem descer os calcanhares até o alongamento completo.',
    ],
    safetyTips: [
      'Verifique se o elástico está íntegro e bem posicionado sob os pés antes de iniciar a série.',
    
      'Execute a elevação com amplitude completa e sem quicar no degrau.',
],
  },
  {
    id: 'ex_abdomen_crunch_halter_peito',
    name: 'Abdominal crunch com halter no peito',
    primaryMuscleGroup: 'abdomen_core',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_halteres', 'std_general_colchonetes'],
    equipmentAlternatives: [['std_general_halteres', 'std_general_colchonetes']],
    shortDescription:
      'Abdominal crunch no solo segurando um halter junto ao peito, que aumenta a resistência do reto abdominal sem sobrecarregar a lombar.',
    initialPosition:
      'Deite-se de costas no colchonete com os joelhos flexionados, os pés no chão e um halter segurado com as duas mãos junto ao peito.',
    executionSteps: [
      'Contraia o abdômen e eleve os ombros do chão, enrolando o tronco para a frente.',
      'Faça uma breve pausa no topo, apertando o abdômen.',
      'Desça o tronco de forma controlada até quase encostar os ombros no chão.',
      'Mantenha a lombar apoiada no colchonete e o queixo afastado do peito.',
    ],
    breathingGuide: 'Expire ao subir o tronco e inspire ao descer controladamente.',
    commonMistakes: [
      'Puxar o pescoço com as mãos, sobrecarregando a cervical.',
      'Usar impulso do tronco para subir, sem contrair o abdômen.',
    ],
    safetyTips: [
      'Mantenha o olhar para cima e o queixo afastado do peito para proteger o pescoço.',
    
      'Mantenha a lombar neutra e a respiração contínua durante o esforço do core.',
],
  },
  {
    id: 'ex_core_russian_twist_halter',
    name: 'Russian twist com halter',
    primaryMuscleGroup: 'abdomen_core',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_halteres', 'std_general_colchonetes'],
    equipmentAlternatives: [['std_general_halteres', 'std_general_colchonetes']],
    shortDescription:
      'Rotação do tronco sentado com halter, exercício clássico para os oblíquos e a estabilidade rotacional do core.',
    initialPosition:
      'Sente-se no colchonete com os joelhos flexionados e os pés no chão, segurando um halter com as duas mãos à frente do peito.',
    executionSteps: [
      'Incline o tronco levemente para trás, mantendo a coluna alongada.',
      'Gire o tronco para um lado, levando o halter até próximo ao chão.',
      'Gire para o outro lado de forma controlada, sem mover os quadris.',
      'Mantenha o abdômen contraído e a respiração fluindo durante toda a série.',
    ],
    breathingGuide: 'Expire a cada giro do tronco e inspire ao retornar ao centro.',
    commonMistakes: [
      'Mover os quadris junto com o tronco, perdendo o trabalho dos oblíquos.',
      'Arredondar as costas ao inclinar o tronco para trás.',
    ],
    safetyTips: [
      'Mantenha os pés no chão nas primeiras sessões e só os eleve quando dominar o movimento.',
    
      'Mantenha a lombar neutra e a respiração contínua durante o esforço do core.',
],
  },
  {
    id: 'ex_core_prancha_lateral_abducao_quadril',
    name: 'Prancha lateral com abdução de quadril',
    primaryMuscleGroup: 'abdomen_core',
    secondaryMuscleGroups: ['gluteos', 'ombros'],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    shortDescription:
      'Prancha lateral com elevação da perna de cima, que combina o trabalho dos oblíquos com o fortalecimento do glúteo médio.',
    initialPosition:
      'Deite-se de lado com o antebraço apoiado no chão, o cotovelo sob o ombro e as pernas estendidas e empilhadas.',
    executionSteps: [
      'Eleve o quadril até alinhar ombros, quadril e tornozelos em uma linha reta.',
      'Eleve a perna de cima de forma controlada, sem girar o quadril.',
      'Desça a perna lentamente até quase encostar na perna de baixo.',
      'Mantenha a posição e repita as elevações antes de trocar de lado.',
    ],
    breathingGuide: 'Respire de forma constante, expirando ao elevar a perna de cima.',
    commonMistakes: [
      'Deixar o quadril cair durante a prancha, perdendo o alinhamento do corpo.',
      'Girar o tronco para a frente ao elevar a perna.',
    ],
    safetyTips: [
      'Se o ombro doer, apoie o joelho da perna de baixo no chão para reduzir a carga.',
    
      'Mantenha a lombar neutra e a respiração contínua durante o esforço do core.',
],
  },
  {
    id: 'ex_abdomen_infra_solo_pernas_estendidas',
    name: 'Elevação de pernas no solo com pernas estendidas',
    primaryMuscleGroup: 'abdomen_core',
    secondaryMuscleGroups: ['quadriceps'],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    shortDescription:
      'Elevação de pernas deitado no solo com as pernas estendidas, que trabalha o abdômen inferior e os flexores do quadril.',
    initialPosition:
      'Deite-se de costas no chão com as pernas estendidas, os braços ao lado do corpo e a lombar pressionada contra o solo.',
    executionSteps: [
      'Eleve as pernas estendidas até ficarem perpendiculares ao chão, sem tirar a lombar do solo.',
      'Faça uma breve pausa no topo do movimento.',
      'Desça as pernas lentamente até quase tocar o chão, sem encostar os calcanhares.',
      'Mantenha a lombar pressionada contra o chão durante toda a execução.',
    ],
    breathingGuide: 'Expire ao elevar as pernas e inspire ao descer controladamente.',
    commonMistakes: [
      'Arquear a lombar ao descer as pernas, transferindo o esforço para as costas.',
      'Flexionar os joelhos em excesso, reduzindo o trabalho do abdômen.',
    ],
    safetyTips: [
      'Reduza a amplitude da descida se a lombar sair do chão em qualquer ponto do movimento.',
    
      'Mantenha a lombar neutra e a respiração contínua durante o esforço do core.',
],
  },
  {
    id: 'ex_core_pallof_press_polia',
    name: 'Pallof press na polia',
    primaryMuscleGroup: 'abdomen_core',
    secondaryMuscleGroups: ['ombros'],
    compatibleEquipmentIds: ['std_general_polias_ajustaveis'],
    equipmentAlternatives: [['std_general_polias_ajustaveis']],
    shortDescription:
      'Pallof press na polia, exercício anti-rotação que fortalece o core ao resistir à tração lateral do cabo.',
    initialPosition:
      'Fique em pé de lado para a polia na altura do peito, segurando a manopla com as duas mãos junto ao peito.',
    executionSteps: [
      'Empurre a manopla para a frente até estender os braços, resistindo à rotação do tronco.',
      'Segure a posição estendida por dois segundos, mantendo o quadril e os ombros alinhados.',
      'Retorne as mãos de forma controlada até junto ao peito.',
      'Complete todas as repetições de um lado antes de virar para o outro lado.',
    ],
    breathingGuide: 'Expire ao empurrar a manopla para a frente e inspire ao retornar controladamente.',
    commonMistakes: [
      'Deixar o tronco girar em direção à polia ao estender os braços.',
      'Inclinar o corpo para o lado oposto para compensar a tração do cabo.',
    ],
    safetyTips: [
      'Use carga moderada; o objetivo é resistir à rotação, não empurrar o máximo de peso.',
    
      'Mantenha a lombar neutra e a respiração contínua durante o esforço do core.',
],
  },
  {
    id: 'ex_core_prancha_deslocamento_lateral',
    name: 'Prancha com deslocamento lateral',
    primaryMuscleGroup: 'abdomen_core',
    secondaryMuscleGroups: ['ombros', 'triceps'],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    shortDescription:
      'Prancha alta com passos laterais das mãos e dos pés, que desafia a estabilidade do core e a força dos ombros.',
    initialPosition:
      'Fique na prancha alta com as mãos sob os ombros, os braços estendidos e o corpo em linha reta da cabeça aos calcanhares.',
    executionSteps: [
      'Dê um passo lateral com a mão e o pé do mesmo lado, mantendo o quadril estável.',
      'Dê um passo lateral com a mão e o pé do outro lado, completando o deslocamento.',
      'Continue deslocando-se para o lado por alguns passos, sem deixar o quadril balançar.',
      'Retorne deslocando-se para o lado oposto e repita o percurso.',
    ],
    breathingGuide: 'Respire de forma constante, mantendo o abdômen contraído durante o deslocamento.',
    commonMistakes: [
      'Balançar o quadril de um lado para o outro a cada passo.',
      'Deixar os cotovelos flexionarem, perdendo a posição de prancha alta.',
    ],
    safetyTips: [
      'Reduza a distância dos passos se o quadril começar a balançar ou a lombar arquear.',
    
      'Mantenha a lombar neutra e a respiração contínua durante o esforço do core.',
],
  },
  {
    id: 'ex_corpo_thruster_unilateral_halter',
    name: 'Thruster unilateral com halter',
    primaryMuscleGroup: 'corpo_inteiro',
    secondaryMuscleGroups: ['quadriceps', 'ombros', 'gluteos'],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Thruster com um halter só, que combina agachamento e desenvolvimento em um movimento explosivo de corpo inteiro.',
    initialPosition:
      'Fique em pé segurando um halter na altura do ombro com uma mão, com o cotovelo próximo ao corpo e os pés na largura dos ombros.',
    executionSteps: [
      'Agache até as coxas ficarem paralelas ao chão, mantendo o tronco ereto.',
      'Empurre o chão com os pés e suba com força, usando o impulso das pernas.',
      'Aproveite o impulso para empurrar o halter acima da cabeça até estender o cotovelo.',
      'Desça o halter de volta ao ombro de forma controlada e inicie o próximo agachamento.',
    ],
    breathingGuide: 'Inspire ao agachar e expire com força ao empurrar o halter para cima.',
    commonMistakes: [
      'Empurrar o halter apenas com o ombro, sem usar o impulso das pernas.',
      'Arquear a lombar ao receber o halter de volta no ombro.',
    ],
    safetyTips: [
      'Aprenda o movimento com carga leve e só aumente o peso quando a transição entre agachamento e empurrão ficar fluida.',
    
      'Aqueça o corpo inteiro antes de movimentos balísticos e preserve a técnica antes de aumentar a carga.',
],
  },
  {
    id: 'ex_corpo_terra_convencional_barra',
    name: 'Levantamento terra convencional com barra',
    primaryMuscleGroup: 'corpo_inteiro',
    secondaryMuscleGroups: ['costas', 'posterior_coxa', 'gluteos', 'quadriceps'],
    compatibleEquipmentIds: ['std_general_barras_retas'],
    equipmentAlternatives: [['std_general_barras_retas']],
    shortDescription:
      'Levantamento terra convencional com barra, o exercício de puxada mais completo, que trabalha pernas, costas, glúteos e core.',
    initialPosition:
      'Fique em pé com os pés na largura do quadril e a barra sobre o meio dos pés, agache e segure a barra com pegada pronada ou mista.',
    executionSteps: [
      'Empurre o chão com os pés e estenda os joelhos e o quadril ao mesmo tempo.',
      'Mantenha a barra próxima às pernas e a coluna neutra durante toda a subida.',
      'Trave o quadril no topo, contraindo os glúteos sem arquear a lombar.',
      'Desça a barra de forma controlada até o chão, empurrando o quadril para trás.',
    ],
    breathingGuide: 'Inspire antes de puxar, segure o ar na subida e expire ao travar o quadril.',
    commonMistakes: [
      'Arredondar a lombar no início da puxada, quando a barra sai do chão.',
      'Puxar a barra com os braços em vez de empurrar o chão com as pernas.',
    ],
    safetyTips: [
      'Aprenda o movimento com carga leve e peça a um instrutor para avaliar sua postura antes de progredir.',
    
      'Aqueça o corpo inteiro antes de movimentos balísticos e preserve a técnica antes de aumentar a carga.',
],
  },
  {
    id: 'ex_corpo_arranco_halter_unilateral',
    name: 'Arranco unilateral com halter',
    primaryMuscleGroup: 'corpo_inteiro',
    secondaryMuscleGroups: ['ombros', 'quadriceps', 'gluteos', 'costas'],
    compatibleEquipmentIds: ['std_general_halteres'],
    equipmentAlternatives: [['std_general_halteres']],
    shortDescription:
      'Arranco com halter, movimento explosivo de corpo inteiro que leva o peso do chão até acima da cabeça em um só gesto.',
    initialPosition:
      'Fique em pé com os pés na largura do quadril e um halter no chão entre os pés, agachado com a coluna neutra.',
    executionSteps: [
      'Puxe o halter do chão com força, estendendo quadril e joelhos em um movimento explosivo.',
      'Encolha o ombro e puxe o cotovelo para cima, guiando o halter junto ao corpo.',
      'Gire o punho e receba o halter acima da cabeça com o cotovelo estendido.',
      'Desça o halter de forma controlada até o chão antes da próxima repetição.',
    ],
    breathingGuide: 'Inspire antes da puxada e expire com força ao levar o halter para cima.',
    commonMistakes: [
      'Puxar o halter com o braço em vez de gerar força com as pernas e o quadril.',
      'Receber o halter com o cotovelo flexionado, sobrecarregando o ombro.',
    ],
    safetyTips: [
      'Aprenda o movimento com carga leve e espaço livre ao redor, pois o halter percorre um arco amplo.',
    
      'Aqueça o corpo inteiro antes de movimentos balísticos e preserve a técnica antes de aumentar a carga.',
],
  },
  {
    id: 'ex_corpo_salto_caixote',
    name: 'Salto no caixote',
    primaryMuscleGroup: 'corpo_inteiro',
    secondaryMuscleGroups: ['quadriceps', 'gluteos', 'panturrilhas'],
    isBodyweight: true,
    canExecuteWithoutEquipment: true,
    compatibleEquipmentIds: [],
    equipmentAlternatives: [],
    shortDescription:
      'Salto no caixote com peso corporal, exercício pliométrico que desenvolve potência de pernas, coordenação e aterrissagem segura.',
    initialPosition:
      'Fique em pé de frente para um caixote estável, com os pés na largura do quadril e os joelhos levemente flexionados.',
    executionSteps: [
      'Balance os braços para trás e agache levemente para gerar impulso.',
      'Salte com força, estendendo quadril e joelhos e balançando os braços para cima.',
      'Aterrisse sobre o caixote com os dois pés ao mesmo tempo, flexionando os joelhos para absorver o impacto.',
      'Desça do caixote com cuidado, passo a passo, antes do próximo salto.',
    ],
    breathingGuide: 'Inspire ao preparar o salto e expire com força no momento da impulsão.',
    commonMistakes: [
      'Aterrissar com os joelhos estendidos, sem absorver o impacto.',
      'Usar um caixote alto demais, o que aumenta o risco de tropeçar na subida.',
    ],
    safetyTips: [
      'Use um caixote baixo e estável nas primeiras sessões e nunca salte de costas do caixote para o chão.',
    
      'Aqueça o corpo inteiro antes de movimentos balísticos e preserve a técnica antes de aumentar a carga.',
],
  },
  {
    id: 'ex_corpo_clean_kettlebell_unilateral',
    name: 'Clean unilateral com kettlebell',
    primaryMuscleGroup: 'corpo_inteiro',
    secondaryMuscleGroups: ['quadriceps', 'gluteos', 'costas', 'ombros'],
    compatibleEquipmentIds: ['std_general_kettlebells'],
    equipmentAlternatives: [['std_general_kettlebells']],
    shortDescription:
      'Clean com kettlebell, movimento explosivo que leva o peso do chão até a posição de rack no ombro, trabalhando pernas e costas.',
    initialPosition:
      'Fique em pé com os pés na largura do quadril e o kettlebell no chão à frente, agachado com a coluna neutra.',
    executionSteps: [
      'Puxe o kettlebell do chão com força, estendendo quadril e joelhos.',
      'Guie o kettlebell junto ao corpo e gire o punho para recebê-lo na posição de rack no ombro.',
      'Estabilize o tronco com o kettlebell apoiado no antebraço e no peito.',
      'Desça o kettlebell de forma controlada até o chão antes da próxima repetição.',
    ],
    breathingGuide: 'Inspire antes da puxada e expire com força ao receber o kettlebell no ombro.',
    commonMistakes: [
      'Deixar o kettlebell bater no antebraço, em vez de girar o punho ao redor da alça.',
      'Puxar o peso apenas com o braço, sem gerar força com o quadril.',
    ],
    safetyTips: [
      'Aprenda o giro do punho com carga leve para evitar hematomas no antebraço.',
    
      'Aqueça o corpo inteiro antes de movimentos balísticos e preserve a técnica antes de aumentar a carga.',
],
  },
  {
    id: 'ex_corpo_thruster_kettlebell',
    name: 'Thruster com kettlebell',
    primaryMuscleGroup: 'corpo_inteiro',
    secondaryMuscleGroups: ['quadriceps', 'ombros', 'gluteos'],
    compatibleEquipmentIds: ['std_general_kettlebells'],
    equipmentAlternatives: [['std_general_kettlebells']],
    shortDescription:
      'Thruster com kettlebell no rack, que combina agachamento e desenvolvimento em um movimento contínuo de corpo inteiro.',
    initialPosition:
      'Fique em pé com o kettlebell na posição de rack junto ao ombro, com o cotovelo próximo ao corpo e os pés na largura dos ombros.',
    executionSteps: [
      'Agache até as coxas ficarem paralelas ao chão, mantendo o tronco ereto.',
      'Empurre o chão com os pés e suba com força, usando o impulso das pernas.',
      'Aproveite o impulso para empurrar o kettlebell acima da cabeça até estender o cotovelo.',
      'Desça o kettlebell de volta ao ombro de forma controlada e inicie o próximo agachamento.',
    ],
    breathingGuide: 'Inspire ao agachar e expire com força ao empurrar o kettlebell para cima.',
    commonMistakes: [
      'Empurrar o kettlebell apenas com o ombro, sem usar o impulso das pernas.',
      'Deixar o kettlebell afastar-se do corpo ao descer para o rack.',
    ],
    safetyTips: [
      'Mantenha o punho neutro na posição de rack para não sobrecarregar o punho com o peso do kettlebell.',
    
      'Aqueça o corpo inteiro antes de movimentos balísticos e preserve a técnica antes de aumentar a carga.',
],
  },
];
