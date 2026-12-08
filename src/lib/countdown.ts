export const DEFAULT_TARGET_DATE = '2026-12-14T00:00:00-03:00';
export const TIMEZONE = 'America/Recife';

export type CountdownState = 'counting' | 'today' | 'born';

export interface CountdownResult {
  state: CountdownState;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  milliseconds: number;
}

export type NotificationMode = 'daily' | 'today';

const MS_PER_SECOND = 1_000;
const MS_PER_MINUTE = 60_000;
const MS_PER_HOUR = 3_600_000;
const MS_PER_DAY = 86_400_000;

const recifeDateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function toRecifeDateKey(date: Date): string {
  return recifeDateFormatter.format(date);
}

/**
 * Calcula o estado e o tempo restante até a data alvo no fuso America/Recife.
 */
export function getCountdown(
  now: Date = new Date(),
  targetDateIso: string = DEFAULT_TARGET_DATE
): CountdownResult {
  const target = new Date(targetDateIso);
  const nowKey = toRecifeDateKey(now);
  const targetKey = toRecifeDateKey(target);

  if (nowKey === targetKey) {
    return {
      state: 'today',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    };
  }

  if (nowKey > targetKey) {
    return {
      state: 'born',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    };
  }

  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / MS_PER_DAY);
  const hours = Math.floor((diff % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((diff % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((diff % MS_PER_MINUTE) / MS_PER_SECOND);
  const milliseconds = Math.floor(diff % MS_PER_SECOND);

  return { state: 'counting', days, hours, minutes, seconds, milliseconds };
}

/**
 * Monta título e corpo da notificação push conforme o estado e o modo do cron.
 * Retorna null quando nenhuma notificação deve ser disparada.
 */
export function formatNotificationMessage(
  countdown: CountdownResult,
  mode: NotificationMode
): { title: string; body: string } | null {
  if (mode === 'today') {
    if (countdown.state !== 'today') {
      return null;
    }
    return {
      title: 'Contagem da Martina',
      body: 'HOJE DAREMOS OI A NOVA INTEGRANTE 🎉',
    };
  }

  if (countdown.state !== 'counting') {
    return null;
  }

  const { days, hours } = countdown;

  if (days === 0) {
    if (hours <= 1) {
      return {
        title: 'Contagem da Martina',
        body: 'Falta só 1 hora! 💖',
      };
    }
    return {
      title: 'Contagem da Martina',
      body: `Faltam só ${hours} horas!`,
    };
  }

  const dayLabel = days === 1 ? 'dia' : 'dias';
  const hourLabel = hours === 1 ? 'hora' : 'horas';
  const verb = days === 1 ? 'Falta' : 'Faltam';

  return {
    title: 'Contagem da Martina',
    body: `${verb} ${days} ${dayLabel} e ${hours} ${hourLabel} para a Martina chegar 💖`,
  };
}
