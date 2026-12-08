import { describe, expect, it } from 'vitest';
import {
  DEFAULT_TARGET_DATE,
  formatNotificationMessage,
  getCountdown,
} from './countdown';

describe('getCountdown', () => {
  it('calcula corretamente 7 dias antes do nascimento', () => {
    const now = new Date('2026-12-07T00:00:00-03:00');
    expect(getCountdown(now, DEFAULT_TARGET_DATE)).toEqual({
      state: 'counting',
      days: 7,
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    });

    const sevenDaysTwelveHours = new Date('2026-12-06T11:34:49.588-03:00');
    expect(getCountdown(sevenDaysTwelveHours, DEFAULT_TARGET_DATE)).toEqual({
      state: 'counting',
      days: 7,
      hours: 12,
      minutes: 25,
      seconds: 10,
      milliseconds: 412,
    });
  });

  it('calcula corretamente 1 dia antes, horas, minutos, segundos e milésimos', () => {
    const oneDayExact = new Date('2026-12-13T00:00:00-03:00');
    expect(getCountdown(oneDayExact, DEFAULT_TARGET_DATE)).toEqual({
      state: 'counting',
      days: 1,
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    });

    const oneDayAndHalf = new Date('2026-12-12T11:44:30.250-03:00');
    expect(getCountdown(oneDayAndHalf, DEFAULT_TARGET_DATE)).toEqual({
      state: 'counting',
      days: 1,
      hours: 12,
      minutes: 15,
      seconds: 29,
      milliseconds: 750,
    });

    const samePrevDay = new Date('2026-12-13T10:30:00-03:00');
    expect(getCountdown(samePrevDay, DEFAULT_TARGET_DATE)).toEqual({
      state: 'counting',
      days: 0,
      hours: 13,
      minutes: 30,
      seconds: 0,
      milliseconds: 0,
    });
  });

  it('retorna estado "today" durante todo o dia 14/12/2026 no fuso America/Recife', () => {
    const startOfDay = new Date('2026-12-14T00:00:00-03:00');
    const morning = new Date('2026-12-14T06:00:00-03:00');
    const noon = new Date('2026-12-14T12:00:00-03:00');
    const endOfDayRecife = new Date('2026-12-15T02:59:59Z');

    for (const instant of [startOfDay, morning, noon, endOfDayRecife]) {
      expect(getCountdown(instant, DEFAULT_TARGET_DATE)).toEqual({
        state: 'today',
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        milliseconds: 0,
      });
    }
  });

  it('retorna estado "born" após o dia 14/12/2026 no fuso America/Recife', () => {
    const dec15StartRecife = new Date('2026-12-15T03:00:00Z');
    const nextYear = new Date('2027-01-01T12:00:00-03:00');

    expect(getCountdown(dec15StartRecife, DEFAULT_TARGET_DATE)).toEqual({
      state: 'born',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    });
    expect(getCountdown(nextYear, DEFAULT_TARGET_DATE)).toEqual({
      state: 'born',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    });
  });
});

describe('formatNotificationMessage', () => {
  it('formata mensagem diária com plural e singular corretos', () => {
    expect(
      formatNotificationMessage(
        {
          state: 'counting',
          days: 7,
          hours: 12,
          minutes: 0,
          seconds: 0,
          milliseconds: 0,
        },
        'daily'
      )
    ).toEqual({
      title: 'Contagem da Martina',
      body: 'Faltam 7 dias e 12 horas para a Martina chegar 💖',
    });

    expect(
      formatNotificationMessage(
        {
          state: 'counting',
          days: 1,
          hours: 1,
          minutes: 10,
          seconds: 5,
          milliseconds: 0,
        },
        'daily'
      )
    ).toEqual({
      title: 'Contagem da Martina',
      body: 'Falta 1 dia e 1 hora para a Martina chegar 💖',
    });

    expect(
      formatNotificationMessage(
        {
          state: 'counting',
          days: 0,
          hours: 12,
          minutes: 30,
          seconds: 0,
          milliseconds: 0,
        },
        'daily'
      )
    ).toEqual({
      title: 'Contagem da Martina',
      body: 'Faltam só 12 horas!',
    });

    expect(
      formatNotificationMessage(
        {
          state: 'counting',
          days: 0,
          hours: 1,
          minutes: 5,
          seconds: 0,
          milliseconds: 0,
        },
        'daily'
      )
    ).toEqual({
      title: 'Contagem da Martina',
      body: 'Falta só 1 hora! 💖',
    });
  });

  it('bloqueia notificação diária no dia 14 e depois do dia 14', () => {
    expect(
      formatNotificationMessage(
        {
          state: 'today',
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          milliseconds: 0,
        },
        'daily'
      )
    ).toBeNull();
    expect(
      formatNotificationMessage(
        {
          state: 'born',
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          milliseconds: 0,
        },
        'daily'
      )
    ).toBeNull();
  });

  it('envia notificação especial apenas no dia 14', () => {
    expect(
      formatNotificationMessage(
        {
          state: 'today',
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          milliseconds: 0,
        },
        'today'
      )
    ).toEqual({
      title: 'Contagem da Martina',
      body: 'HOJE DAREMOS OI A NOVA INTEGRANTE 🎉',
    });
    expect(
      formatNotificationMessage(
        {
          state: 'counting',
          days: 1,
          hours: 0,
          minutes: 0,
          seconds: 0,
          milliseconds: 0,
        },
        'today'
      )
    ).toBeNull();
    expect(
      formatNotificationMessage(
        {
          state: 'born',
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          milliseconds: 0,
        },
        'today'
      )
    ).toBeNull();
  });
});
