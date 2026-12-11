import { disableAnalytics, enableAnalytics } from '$lib/utils/analytics';

const KEY = 'rr:analytics';

type Choice = 'granted' | 'denied';

class Consent {
  /** Na serveru uvijek false: HTML se kešira, banner se odlučuje tek u browseru. */
  open = $state(false);

  init() {
    let choice: string | null = null;
    try {
      choice = localStorage.getItem(KEY);
    } catch {
      // private mode — pitamo ponovno pri sljedećem posjetu
    }

    if (choice === 'granted') enableAnalytics();
    else if (choice !== 'denied') this.open = true;
  }

  choose(choice: Choice) {
    this.open = false;
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      // vrijedi samo za ovu sesiju
    }

    if (choice === 'granted') enableAnalytics();
    else disableAnalytics();
  }
}

export const consent = new Consent();
