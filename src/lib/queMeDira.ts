export const RAS_CURRENCY_NAME = 'RAS';

export const AGE_RANGE_OPTIONS: ReadonlyArray<{ id: string; label: string }> = [
  { id: '18_indiferente', label: '18 años en adelante o indiferente' },
  { id: '18_28', label: '18 años a 28 años máximo' },
  { id: '28_38', label: '28 años a 38 años máximo' },
  { id: '38_48', label: '38 años a 48 años máximo' },
  { id: '48_58', label: '48 años a 58 años máximo' },
  { id: '58_68', label: '58 años a 68 años máximo' },
  { id: '68_78', label: '68 años a 78 años máximo' },
  { id: '78_88', label: '78 años a 88 años máximo' },
  { id: '88_98', label: '88 años a 98 años máximo' },
];

export type QueMeDiraQuestionKind = 'binary_prediction' | 'age_range';

export interface QueMeDiraQuestion {
  id: string;
  category: string;
  text: string;
  kind: QueMeDiraQuestionKind;
  defaultStake: number;
  isCustom?: boolean;
  createdBy?: string;
  createdAt?: string;
}

export const DEFAULT_QUE_ME_DIRA_QUESTIONS: ReadonlyArray<QueMeDiraQuestion> = [
  {
    id: 'qmd_responde_si',
    category: 'Respuesta',
    text: 'El propietario SÍ me responde.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_responde_no',
    category: 'Respuesta',
    text: 'El propietario NO me responde.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_visitar_particular_si',
    category: 'Visita y tipo',
    text: 'SÍ se puede visitar y SÍ es particular.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_visitar_particular_no',
    category: 'Visita y tipo',
    text: 'NO se puede visitar ya y NO es particular.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_pregunta_quien_eres',
    category: 'Preguntas del propietario',
    text: 'Responde algo parecido a «¿Quién eres?».',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_pregunta_particular_o_agencia',
    category: 'Preguntas del propietario',
    text: 'Responde algo parecido a «¿Eres particular tú también o eres agencia inmobiliaria?».',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_fotos_mirar_anuncio',
    category: 'Fotos',
    text: 'Si le pido fotos me responde algo parecido a «¡Míralas en el anuncio!».',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_fotos_te_las_paso',
    category: 'Fotos',
    text: 'Si le pido fotos me responde algo parecido a «¡Vale, te las paso!» o directamente me las pasa.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_fianza_1_mes',
    category: 'Fianza y contrato',
    text: 'El propietario solicita 1 mes de fianza.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_fianza_2_meses',
    category: 'Fianza y contrato',
    text: 'El propietario solicita 2 meses de fianza.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_empadronamiento_si',
    category: 'Fianza y contrato',
    text: 'SÍ me deja empadronarme el propietario.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_contrato_corta_duracion',
    category: 'Fianza y contrato',
    text: 'El contrato de alquiler es de corta duración (días, semanas o meses).',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_contrato_min_1_ano',
    category: 'Fianza y contrato',
    text: 'El contrato solicita una duración mínima de 1 año.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_cobro_adelantado',
    category: 'Fianza y contrato',
    text: 'El propietario solicita cobrar el nº de meses a contratar de alquiler por adelantado.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_parejas_no',
    category: 'Perfil admitido',
    text: 'El propietario NO admite parejas (la habitación solo es para 1 persona).',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_parejas_si',
    category: 'Perfil admitido',
    text: 'El propietario SÍ admite parejas.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_solo_chicos',
    category: 'Perfil admitido',
    text: 'El propietario SÍ solo admite chicos (no admite chicas).',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_solo_chicas',
    category: 'Perfil admitido',
    text: 'El propietario NO admite chicos (solo admite chicas).',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_solo_estudiantes',
    category: 'Perfil admitido',
    text: 'El propietario SÍ solo admite estudiantes (no trabajadores, autónomos ni pensionistas).',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_no_estudiantes',
    category: 'Perfil admitido',
    text: 'El propietario NO admite estudiantes (solo trabajadores, autónomos ni pensionistas).',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_doc_antes_visita_si',
    category: 'Documentación',
    text: 'SÍ pide documentación (últimas nóminas y/o contrato de trabajo o renta si es autónomo) antes de hacer la visita.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_doc_antes_contrato_si',
    category: 'Documentación',
    text: 'SÍ pide documentación antes de hacer el contrato.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_doc_antes_visita_no',
    category: 'Documentación',
    text: 'NO pide documentación antes de hacer la visita.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_edad_admitida',
    category: 'Edad admitida',
    text: 'La edad que admite el propietario es de:',
    kind: 'age_range',
    defaultStake: 1,
  },
  {
    id: 'qmd_hijos_no',
    category: 'Convivencia',
    text: 'El propietario NO admite hijos.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_hijos_si',
    category: 'Convivencia',
    text: 'El propietario SÍ admite hijos.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_fumadores_no',
    category: 'Convivencia',
    text: 'El propietario NO admite fumadores.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_fumadores_si',
    category: 'Convivencia',
    text: 'El propietario SÍ admite fumadores.',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_mascotas_si',
    category: 'Convivencia',
    text: 'El propietario SÍ admite mascotas (perrito y gatito).',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
  {
    id: 'qmd_mascotas_no',
    category: 'Convivencia',
    text: 'El propietario NO admite mascotas (perrito y gatito).',
    kind: 'binary_prediction',
    defaultStake: 1,
  },
];

export type BinaryChoice = 'si' | 'no';

export interface QuestionBetSelection {
  enabled: boolean;
  stake: number; // Integer >= 1 RAS when enabled
  prediction?: BinaryChoice; // For binary_prediction
  ageRanges?: string[]; // For age_range multi-check
}

export interface SavedBetTemplate {
  id: string;
  name: string;
  selections: Record<string, QuestionBetSelection>;
  createdAt: string;
}

export interface ResolvedQuestionResult {
  questionId: string;
  staked: number;
  actualBinary?: BinaryChoice;
  actualAgeRange?: string;
  won: boolean;
  payout: number; // 2 * staked on win, 0 on loss
  net: number; // +staked on win, -staked on loss
}

export interface ListingBetRecord {
  listingId: string;
  listingRef: string;
  listingTitle: string;
  listingCity: string;
  placedAt: string;
  locked: true; // Bets cannot be modified once placed
  selections: Record<string, QuestionBetSelection>;
  totalStaked: number;
  resolvedAt?: string;
  results?: Record<string, ResolvedQuestionResult>;
  totalPayout?: number;
  netDelta?: number;
  hitsCount?: number;
  totalBetsCount?: number;
}

export interface QueMeDiraUserState {
  enabled: boolean | null; // null = not yet asked; true = active on all rooms; false = disabled
  defaultTemplate: Record<string, QuestionBetSelection>;
  savedTemplates: SavedBetTemplate[];
  betsByListingId: Record<string, ListingBetRecord>;
}

export interface RasPoolSummary {
  planLabel: string;
  rasPerListing: number;
  roomListingsCount: number;
  assignedTotal: number;
  totalStakedPending: number;
  totalStakedResolved: number;
  totalPayoutResolved: number;
  netFromResolved: number;
  availableRas: number;
}

const MASTER_QUESTIONS_KEY = 'rastreapisos_qmd_master_questions_v1';

export function getUserQueMeDiraStorageKey(userId: string): string {
  return `rastreapisos_qmd_state_v1_${userId || 'guest'}`;
}

export function loadMasterCustomQuestions(): QueMeDiraQuestion[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(MASTER_QUESTIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (q): q is QueMeDiraQuestion =>
        Boolean(q) &&
        typeof q.id === 'string' &&
        typeof q.text === 'string' &&
        typeof q.category === 'string' &&
        (q.kind === 'binary_prediction' || q.kind === 'age_range')
    );
  } catch {
    return [];
  }
}

export function saveMasterCustomQuestions(questions: QueMeDiraQuestion[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MASTER_QUESTIONS_KEY, JSON.stringify(questions));
  } catch {
    // ignore storage errors
  }
}

export function getAllMasterQuestions(
  customQuestions: ReadonlyArray<QueMeDiraQuestion>
): QueMeDiraQuestion[] {
  return [...DEFAULT_QUE_ME_DIRA_QUESTIONS, ...customQuestions];
}

export function createEmptyQueMeDiraState(): QueMeDiraUserState {
  return {
    enabled: null,
    defaultTemplate: {},
    savedTemplates: [],
    betsByListingId: {},
  };
}

export function loadUserQueMeDiraState(userId: string): QueMeDiraUserState {
  if (typeof window === 'undefined') return createEmptyQueMeDiraState();
  try {
    const raw = window.localStorage.getItem(getUserQueMeDiraStorageKey(userId));
    if (!raw) return createEmptyQueMeDiraState();
    const parsed = JSON.parse(raw) as Partial<QueMeDiraUserState>;
    return {
      enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : null,
      defaultTemplate:
        parsed.defaultTemplate && typeof parsed.defaultTemplate === 'object'
          ? parsed.defaultTemplate
          : {},
      savedTemplates: Array.isArray(parsed.savedTemplates)
        ? parsed.savedTemplates
        : [],
      betsByListingId:
        parsed.betsByListingId && typeof parsed.betsByListingId === 'object'
          ? parsed.betsByListingId
          : {},
    };
  } catch {
    return createEmptyQueMeDiraState();
  }
}

export function saveUserQueMeDiraState(
  userId: string,
  state: QueMeDiraUserState
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      getUserQueMeDiraStorageKey(userId),
      JSON.stringify(state)
    );
  } catch {
    // ignore storage errors
  }
}

/**
 * Calculates total RAS assigned to a player based on plan and room listings count.
 * - Minimum for free trial / 1 unlocked listing: 1 RAS per question in master list (min 30 RAS).
 * - Freemium: 10 RAS × nº anuncios de habitación (at least minTrialPool).
 * - Premium: 30 RAS × nº anuncios de habitación (at least 3 × minTrialPool).
 * - Admin / Central: 50 RAS × nº anuncios de habitación.
 */
export function calculateAssignedRasPool(params: {
  plan: 'trial' | 'freemium' | 'premium' | 'admin';
  roomListingsCount: number;
  questionsCount: number;
}): { assignedTotal: number; rasPerListing: number; planLabel: string } {
  const safeRooms = Math.max(1, Math.round(params.roomListingsCount));
  const minForOneAd = Math.max(30, Math.round(params.questionsCount));

  if (params.plan === 'trial') {
    return {
      assignedTotal: minForOneAd,
      rasPerListing: minForOneAd,
      planLabel: 'Prueba gratuita (1 anuncio)',
    };
  }
  if (params.plan === 'admin') {
    const perAd = 50;
    return {
      assignedTotal: Math.max(minForOneAd * 5, perAd * safeRooms),
      rasPerListing: perAd,
      planLabel: 'Admin Central',
    };
  }
  if (params.plan === 'premium') {
    const perAd = 30;
    return {
      assignedTotal: Math.max(minForOneAd * 3, perAd * safeRooms),
      rasPerListing: perAd,
      planLabel: 'Premium',
    };
  }
  const perAd = 10;
  return {
    assignedTotal: Math.max(minForOneAd, perAd * safeRooms),
    rasPerListing: perAd,
    planLabel: 'Freemium',
  };
}

export function calculateBetStakeTotal(
  selections: Record<string, QuestionBetSelection>,
  questions?: ReadonlyArray<QueMeDiraQuestion>
): number {
  const validIds = questions ? new Set(questions.map((q) => q.id)) : null;
  let total = 0;
  for (const [id, sel] of Object.entries(selections)) {
    if (validIds && !validIds.has(id)) continue;
    if (!sel || !sel.enabled) continue;
    const stake = Math.max(1, Math.floor(Number(sel.stake) || 1));
    if (sel.ageRanges && sel.ageRanges.length > 0) {
      total += stake;
    } else if (sel.prediction === 'si' || sel.prediction === 'no') {
      total += stake;
    } else {
      total += stake;
    }
  }
  return total;
}

export function computeRasSummary(params: {
  plan: 'trial' | 'freemium' | 'premium' | 'admin';
  roomListingsCount: number;
  questionsCount: number;
  state: QueMeDiraUserState;
}): RasPoolSummary {
  const pool = calculateAssignedRasPool({
    plan: params.plan,
    roomListingsCount: params.roomListingsCount,
    questionsCount: params.questionsCount,
  });
  let totalStakedPending = 0;
  let totalStakedResolved = 0;
  let totalPayoutResolved = 0;

  for (const bet of Object.values(params.state.betsByListingId)) {
    if (bet.resolvedAt) {
      totalStakedResolved += bet.totalStaked;
      totalPayoutResolved += bet.totalPayout ?? 0;
    } else {
      totalStakedPending += bet.totalStaked;
    }
  }

  const netFromResolved = totalPayoutResolved - totalStakedResolved;
  const availableRas =
    pool.assignedTotal - totalStakedPending - totalStakedResolved + totalPayoutResolved;

  return {
    planLabel: pool.planLabel,
    rasPerListing: pool.rasPerListing,
    roomListingsCount: Math.max(1, Math.round(params.roomListingsCount)),
    assignedTotal: pool.assignedTotal,
    totalStakedPending,
    totalStakedResolved,
    totalPayoutResolved,
    netFromResolved,
    availableRas,
  };
}

export function buildDefaultDraftForQuestions(
  questions: ReadonlyArray<QueMeDiraQuestion>,
  template: Record<string, QuestionBetSelection>
): Record<string, QuestionBetSelection> {
  const out: Record<string, QuestionBetSelection> = {};
  for (const q of questions) {
    const existing = template[q.id];
    if (existing) {
      out[q.id] = {
        enabled: Boolean(existing.enabled),
        stake: Math.max(1, Math.floor(Number(existing.stake) || q.defaultStake || 1)),
        prediction: existing.prediction ?? 'si',
        ageRanges: Array.isArray(existing.ageRanges) ? [...existing.ageRanges] : [],
      };
    } else {
      out[q.id] = {
        enabled: false,
        stake: Math.max(1, q.defaultStake || 1),
        prediction: q.kind === 'binary_prediction' ? 'si' : undefined,
        ageRanges: q.kind === 'age_range' ? ['18_indiferente'] : [],
      };
    }
  }
  return out;
}

export function placeListingBet(params: {
  state: QueMeDiraUserState;
  availableRas: number;
  listingId: string;
  listingRef: string;
  listingTitle: string;
  listingCity: string;
  selections: Record<string, QuestionBetSelection>;
  questions: ReadonlyArray<QueMeDiraQuestion>;
  saveAsDefault?: boolean;
  now?: Date;
}): { ok: true; nextState: QueMeDiraUserState; bet: ListingBetRecord } | { ok: false; error: string } {
  if (params.state.betsByListingId[params.listingId]) {
    return {
      ok: false,
      error: 'Ya hay una apuesta bloqueada en este anuncio. No se puede modificar una apuesta realizada.',
    };
  }

  const normalized: Record<string, QuestionBetSelection> = {};
  let totalStaked = 0;

  for (const q of params.questions) {
    const sel = params.selections[q.id];
    if (!sel || !sel.enabled) continue;
    const stake = Math.max(1, Math.floor(Number(sel.stake) || 1));
    if (q.kind === 'age_range') {
      const ages = Array.isArray(sel.ageRanges) ? sel.ageRanges.filter(Boolean) : [];
      if (ages.length === 0) {
        return {
          ok: false,
          error: 'Selecciona al menos un rango de edad para apostar en la pregunta de edad.',
        };
      }
      normalized[q.id] = { enabled: true, stake, ageRanges: ages };
      totalStaked += stake;
    } else {
      const pred: BinaryChoice = sel.prediction === 'no' ? 'no' : 'si';
      normalized[q.id] = { enabled: true, stake, prediction: pred };
      totalStaked += stake;
    }
  }

  if (totalStaked <= 0) {
    return {
      ok: false,
      error: 'Activa al menos una pregunta para confirmar tu apuesta.',
    };
  }

  if (totalStaked > params.availableRas) {
    return {
      ok: false,
      error: `No tienes suficientes RAS disponibles (${params.availableRas} RAS disponibles vs. ${totalStaked} RAS necesarios).`,
    };
  }

  const bet: ListingBetRecord = {
    listingId: params.listingId,
    listingRef: params.listingRef,
    listingTitle: params.listingTitle,
    listingCity: params.listingCity,
    placedAt: (params.now ?? new Date()).toISOString(),
    locked: true,
    selections: normalized,
    totalStaked,
  };

  const nextState: QueMeDiraUserState = {
    ...params.state,
    defaultTemplate: params.saveAsDefault
      ? { ...params.state.defaultTemplate, ...params.selections }
      : params.state.defaultTemplate,
    betsByListingId: {
      ...params.state.betsByListingId,
      [params.listingId]: bet,
    },
  };

  return { ok: true, nextState, bet };
}

export function resolveListingBet(params: {
  state: QueMeDiraUserState;
  listingId: string;
  actualBinaryAnswers: Record<string, BinaryChoice>;
  actualAgeRange?: string;
  now?: Date;
}): { ok: true; nextState: QueMeDiraUserState; bet: ListingBetRecord } | { ok: false; error: string } {
  const existing = params.state.betsByListingId[params.listingId];
  if (!existing) {
    return { ok: false, error: 'No se encontró la apuesta para este anuncio.' };
  }
  if (existing.resolvedAt) {
    return { ok: false, error: 'Este cuestionario ya está resuelto y guardado.' };
  }

  const results: Record<string, ResolvedQuestionResult> = {};
  let totalPayout = 0;
  let hitsCount = 0;
  let totalBetsCount = 0;

  for (const [questionId, sel] of Object.entries(existing.selections)) {
    if (!sel.enabled) continue;
    totalBetsCount += 1;
    const staked = Math.max(1, Math.floor(Number(sel.stake) || 1));

    if (Array.isArray(sel.ageRanges) && sel.ageRanges.length > 0) {
      const actualAge = params.actualAgeRange || '18_indiferente';
      const won = sel.ageRanges.includes(actualAge);
      const payout = won ? staked * 2 : 0;
      if (won) hitsCount += 1;
      totalPayout += payout;
      results[questionId] = {
        questionId,
        staked,
        actualAgeRange: actualAge,
        won,
        payout,
        net: payout - staked,
      };
    } else {
      const actual: BinaryChoice =
        params.actualBinaryAnswers[questionId] === 'no' ? 'no' : 'si';
      const predicted: BinaryChoice = sel.prediction === 'no' ? 'no' : 'si';
      const won = actual === predicted;
      const payout = won ? staked * 2 : 0;
      if (won) hitsCount += 1;
      totalPayout += payout;
      results[questionId] = {
        questionId,
        staked,
        actualBinary: actual,
        won,
        payout,
        net: payout - staked,
      };
    }
  }

  const resolvedBet: ListingBetRecord = {
    ...existing,
    resolvedAt: (params.now ?? new Date()).toISOString(),
    results,
    totalPayout,
    netDelta: totalPayout - existing.totalStaked,
    hitsCount,
    totalBetsCount,
  };

  return {
    ok: true,
    nextState: {
      ...params.state,
      betsByListingId: {
        ...params.state.betsByListingId,
        [params.listingId]: resolvedBet,
      },
    },
    bet: resolvedBet,
  };
}

export function createMasterQuestion(input: {
  category: string;
  text: string;
  kind: QueMeDiraQuestionKind;
  defaultStake?: number;
  createdBy: string;
  now?: Date;
}): QueMeDiraQuestion {
  return {
    id: `qmd_custom_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    category: input.category.trim() || 'Personalizada',
    text: input.text.trim(),
    kind: input.kind,
    defaultStake: Math.max(1, Math.floor(Number(input.defaultStake) || 1)),
    isCustom: true,
    createdBy: input.createdBy,
    createdAt: (input.now ?? new Date()).toISOString(),
  };
}

export const QMD_PROMO_COOLDOWN_MS = 12 * 60 * 60 * 1000; // 12 horas entre ventanas automáticas

export interface QueMeDiraPromoPrefs {
  neverShowAgain: boolean;
  lastShownAt: number | null;
}

export function getQueMeDiraPromoStorageKey(userId: string): string {
  return `rastreapisos_qmd_promo_v1_${userId || 'guest'}`;
}

export function loadQueMeDiraPromoPrefs(userId: string): QueMeDiraPromoPrefs {
  if (typeof window === 'undefined') {
    return { neverShowAgain: false, lastShownAt: null };
  }
  try {
    const raw = window.localStorage.getItem(getQueMeDiraPromoStorageKey(userId));
    if (!raw) return { neverShowAgain: false, lastShownAt: null };
    const parsed = JSON.parse(raw) as Partial<QueMeDiraPromoPrefs>;
    return {
      neverShowAgain: Boolean(parsed.neverShowAgain),
      lastShownAt:
        typeof parsed.lastShownAt === 'number' && Number.isFinite(parsed.lastShownAt)
          ? parsed.lastShownAt
          : null,
    };
  } catch {
    return { neverShowAgain: false, lastShownAt: null };
  }
}

export function saveQueMeDiraPromoPrefs(
  userId: string,
  prefs: QueMeDiraPromoPrefs
): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      getQueMeDiraPromoStorageKey(userId),
      JSON.stringify(prefs)
    );
  } catch {
    // ignore storage errors
  }
}

export function shouldAutoShowQueMeDiraPromo(params: {
  enabled: boolean | null;
  prefs: QueMeDiraPromoPrefs;
  sessionAlreadyShown: boolean;
  nowMs?: number;
  cooldownMs?: number;
}): boolean {
  if (params.enabled === true) return false;
  if (params.prefs.neverShowAgain) return false;
  if (params.sessionAlreadyShown) return false;
  const now = params.nowMs ?? Date.now();
  const cooldown = params.cooldownMs ?? QMD_PROMO_COOLDOWN_MS;
  if (params.prefs.lastShownAt !== null && now - params.prefs.lastShownAt < cooldown) {
    return false;
  }
  return true;
}

