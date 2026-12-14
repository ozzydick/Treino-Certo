/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ExerciseItem } from '../types';

/**
 * Exercícios das fichas do instrutor do Rodrigo (CP10 — fichas A e B).
 *
 * Das 15 prescrições das fichas, 13 já estavam cobertas por registros
 * existentes da biblioteca. As 2 abaixo faltavam como variações distintas
 * e foram incluídas aqui, sem duplicar nenhum registro existente:
 * - Puxada Alta com Pegada Fechada (Treino B, 1º exercício): a base tinha
 *   puxada frontal/aberta, neutra, supinada e unilateral, mas não fechada.
 * - Abdominal na Máquina (Treino A, 8º exercício): não existia nem o
 *   exercício nem o equipamento; o equipamento "Máquina de Abdominal"
 *   (std_general_maquina_abdominal) foi adicionado ao catálogo padrão
 *   (54 → 55 equipamentos) para viabilizá-lo.
 *
 * Demonstração no padrão já implementado: posição inicial, 4 passos de
 * execução, respiração, erros comuns e dicas de segurança em português,
 * ilustração pelo padrão do sistema (placeholder nominal honesto quando não
 * há SVG específico 1-para-1 — mesmo padrão das expansões A e B — sem
 * reaproveitar o desenho de outro movimento) e vídeo externo no padrão
 * ExRx.net já usado no catálogo, com `externalVideoVerified: false`
 * (link estrutural, não verificado remotamente, como a maioria das
 * entradas existentes).
 */
export const EXERCISES_INSTRUCTOR_FICHAS: readonly ExerciseItem[] = [
  {
    id: 'ex_costas_puxada_alta_pegada_fechada',
    name: 'Puxada alta com pegada fechada',
    primaryMuscleGroup: 'costas',
    secondaryMuscleGroups: ['biceps'],
    compatibleEquipmentIds: ['std_back_puxada_alta', 'std_arms_barras_puxadores_polia'],
    equipmentAlternatives: [['std_back_puxada_alta', 'std_arms_barras_puxadores_polia']],
    shortDescription:
      'Puxada alta frente supinada na polia, com barra reta e pegada supinada fechada (palmas voltadas para o rosto), variação que enfatiza a porção inferior do grande dorsal e o trabalho dos bíceps com amplitude controlada.',
    initialPosition:
      'Sente-se no aparelho de puxada alta com as coxas presas no apoio, segure a barra reta com pegada supinada fechada (palmas voltadas para o rosto, mãos próximas) e mantenha o tronco ereto com o peito aberto.',
    executionSteps: [
      'Deprima as escápulas e puxe a barra reta para baixo, em direção à parte superior do peitoral, mantendo a pegada supinada e guiando os cotovelos rente ao tronco.',
      'Contraia firmemente as dorsais no ponto inferior, sem inclinar o tronco para trás.',
      'Sustente brevemente a contração com os cotovelos próximos às laterais do corpo.',
      'Retorne a barra de forma lenta e controlada até estender os braços, sem soltar a carga de uma só vez.',
    ],
    breathingGuide:
      'Expire ao puxar a barra para baixo e inspire ao retornar controlando o movimento.',
    commonMistakes: [
      'Abrir demais os cotovelos e transformar a puxada fechada em uma puxada aberta.',
      'Inclinar o tronco para trás e usar o peso do corpo como alavanca para vencer a carga.',
      'Puxar a barra atrás da nuca, impondo rotação externa extrema ao ombro.',
    ],
    safetyTips: [
      'Ajuste o trava-coxas antes de iniciar a série para não ser suspenso pela carga.',
      'Use carga que permita completar as repetições sem balançar o tronco nem elevar os ombros.',
    ],
    externalVideoUrl: 'https://exrx.net/WeightExercises/LatissimusDorsi/CBCloseGripPulldown',
    externalVideoSource: 'ExRx.net — Cable Close Grip Pulldown',
    externalVideoVerified: false,
  },
  {
    id: 'ex_abdomen_abdominal_maquina',
    name: 'Abdominal na máquina',
    primaryMuscleGroup: 'abdomen_core',
    secondaryMuscleGroups: [],
    compatibleEquipmentIds: ['std_general_maquina_abdominal'],
    equipmentAlternatives: [['std_general_maquina_abdominal']],
    shortDescription:
      'Flexão guiada do tronco na máquina de abdominal, para fortalecer o reto abdominal com resistência constante e apoio total para a lombar.',
    initialPosition:
      'Sente-se na máquina de abdominal com as costas apoiadas no encosto, os pés presos nos apoios e as mãos segurando as manoplas acima dos ombros ou cruzadas no peito.',
    executionSteps: [
      'Ative o abdômen e flexione o tronco para a frente, enrolando a coluna vértebra por vértebra em direção aos joelhos.',
      'Contraia firmemente o abdômen no ponto final do movimento, sem puxar o pescoço com as mãos.',
      'Sustente brevemente a contração no ponto de maior encurtamento do reto abdominal.',
      'Retorne o tronco de forma lenta e controlada até a posição inicial, sem deixar as placas de peso baterem.',
    ],
    breathingGuide:
      'Expire ao flexionar o tronco para a frente e inspire ao retornar controlando o movimento.',
    commonMistakes: [
      'Puxar a cabeça com as mãos e tensionar o pescoço em vez de contrair o abdômen.',
      'Usar impulso do quadril e balançar o tronco para vencer a carga.',
      'Retornar rápido demais e deixar as placas de peso baterem no fim da repetição.',
    ],
    safetyTips: [
      'Ajuste o assento e a carga antes de iniciar para que o eixo da máquina fique alinhado ao quadril.',
      'Mantenha a lombar apoiada e interrompa o exercício se sentir dor lombar ou cervical.',
    ],
    externalVideoUrl: 'https://exrx.net/WeightExercises/RectusAbdominis/LVSeatedCrunch',
    externalVideoSource: 'ExRx.net — Lever Seated Crunch',
    externalVideoVerified: false,
  },
];
