import races from "../data/motogp.json";

interface RaceDate {
  from: string;
  to: string;
}

interface Race {
  round: number;
  gp: string;
  location: string;
  dates: RaceDate;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

type FlagMap = Record<string, string>;

interface TimeLabels {
  days: { full: string; short: string };
  hours: { full: string; short: string };
  minutes: { full: string; short: string };
  seconds: { full: string; short: string };
}

const flagByGp: FlagMap = {
  Tailandia: "🇹🇭",
  Brasil: "🇧🇷",
  USA: "🇺🇸",
  Catar: "🇶🇦",
  España: "🇪🇸",
  Francia: "🇫🇷",
  Cataluña: "🇪🇸",
  Italia: "🇮🇹",
  Hungría: "🇭🇺",
  Chequia: "🇨🇿",
  "Países Bajos": "🇳🇱",
  Alemania: "🇩🇪",
  "Gran Bretaña": "🇬🇧",
  Aragón: "🇪🇸",
  "San Marino": "🇸🇲",
  Austria: "🇦🇹",
  Japón: "🇯🇵",
  Indonesia: "🇮🇩",
  Australia: "🇦🇺",
  Malasia: "🇲🇾",
  Portugal: "🇵🇹",
  Valencia: "🇪🇸",
};

const translations: Record<string, TimeLabels> = {
  es: {
    days: { full: " días", short: "d" },
    hours: { full: " horas", short: "h" },
    minutes: { full: " minutos", short: "m" },
    seconds: { full: " segundos", short: "s" },
  },
  en: {
    days: { full: " days", short: "d" },
    hours: { full: " hours", short: "h" },
    minutes: { full: " minutes", short: "m" },
    seconds: { full: " seconds", short: "s" },
  },
  fr: {
    days: { full: " jours", short: "j" },
    hours: { full: " heures", short: "h" },
    minutes: { full: " minutes", short: "m" },
    seconds: { full: " secondes", short: "s" },
  },
  de: {
    days: { full: " Tage", short: "T" },
    hours: { full: " Stunden", short: "Std" },
    minutes: { full: " Minuten", short: "Min" },
    seconds: { full: " Sekunden", short: "Sek" },
  },
  it: {
    days: { full: " giorni", short: "g" },
    hours: { full: " ore", short: "h" },
    minutes: { full: " minuti", short: "m" },
    seconds: { full: " secondi", short: "s" },
  },
  pt: {
    days: { full: " dias", short: "d" },
    hours: { full: " horas", short: "h" },
    minutes: { full: " minutos", short: "m" },
    seconds: { full: " segundos", short: "s" },
  },
};

class NextGpCard extends HTMLElement {
  private interval: number | null;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.interval = null;
  }

  connectedCallback(): void {
    this.render();
    this.startCountdown();
  }

  disconnectedCallback(): void {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  getFlag(gpName: string): string {
    return flagByGp[gpName] || "🏁";
  }

  getTimeLabels(): TimeLabels {
    const userLang = navigator.language.split("-")[0];
    return translations[userLang] || translations.en;
  }

  getNextGp(): Race {
    const now = new Date();
    const nextGp = (races as Race[]).find((race) => {
      const raceDate = new Date(race.dates.from);
      return raceDate >= now;
    });
    return nextGp || races[0];
  }

  getTargetDate(nextGp: Race): Date {
    let targetDate = new Date(nextGp.dates.from);
    const now = new Date();
    const foundNext = (races as Race[]).find((race) => {
      const raceDate = new Date(race.dates.from);
      return raceDate >= now;
    });

    if (!foundNext) {
      if (targetDate < now) {
        targetDate.setFullYear(targetDate.getFullYear() + 1);
      }
    }
    return targetDate;
  }

  getTimeLeft(targetDate: Date): TimeLeft {
    const now = new Date();
    const diff = targetDate.getTime() - now.getTime();

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const diffInSeconds = Math.floor(diff / 1000);
    return {
      days: Math.floor(diffInSeconds / (3600 * 24)),
      hours: Math.floor((diffInSeconds % (3600 * 24)) / 3600),
      minutes: Math.floor((diffInSeconds % 3600) / 60),
      seconds: diffInSeconds % 60,
    };
  }

  updateDisplay(timeLeft: TimeLeft): void {
    if (!this.shadowRoot) return;

    const daysEl = this.shadowRoot.querySelector(".days-value");
    const hoursEl = this.shadowRoot.querySelector(".hours-value");
    const minutesEl = this.shadowRoot.querySelector(".minutes-value");
    const secondsEl = this.shadowRoot.querySelector(".seconds-value");

    if (daysEl) daysEl.textContent = String(timeLeft.days);
    if (hoursEl) hoursEl.textContent = String(timeLeft.hours);
    if (minutesEl) minutesEl.textContent = String(timeLeft.minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(timeLeft.seconds).padStart(2, '0');
  }

  startCountdown(): void {
    const nextGp = this.getNextGp();
    const targetDate = this.getTargetDate(nextGp);

    this.updateDisplay(this.getTimeLeft(targetDate));

    this.interval = window.setInterval(() => {
      this.updateDisplay(this.getTimeLeft(targetDate));
    }, 1000);
  }

  formatDate(dateString: string): string {
    return new Intl.DateTimeFormat(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(dateString));
  }

  render(): void {
    const nextGp = this.getNextGp();
    const flag = this.getFlag(nextGp.gp);
    const dateFrom = this.formatDate(nextGp.dates.from);
    const dateTo = this.formatDate(nextGp.dates.to);
    const labels = this.getTimeLabels();

    if (!this.shadowRoot) return;

    const template = document.getElementById(
      "next-gp-card-template"
    ) as HTMLTemplateElement;
    this.shadowRoot.appendChild(template.content.cloneNode(true));

    // Update GP information
    const flagEl = this.shadowRoot.querySelector(".flag");
    const gpNameEl = this.shadowRoot.querySelector(".gp-name-text");
    const locationEl = this.shadowRoot.querySelector(".gp-location");
    const datesEl = this.shadowRoot.querySelector(".gp-dates");

    if (flagEl) flagEl.textContent = flag;
    if (gpNameEl) gpNameEl.textContent = nextGp.gp;
    if (locationEl) locationEl.textContent = nextGp.location;
    if (datesEl) datesEl.textContent = `${dateFrom} - ${dateTo}`;

    // Update internationalized labels
    const daysLabelFull = this.shadowRoot.querySelector(".days-label-full");
    const daysLabelShort = this.shadowRoot.querySelector(".days-label-short");
    const hoursLabelFull = this.shadowRoot.querySelector(".hours-label-full");
    const hoursLabelShort = this.shadowRoot.querySelector(".hours-label-short");
    const minutesLabelFull = this.shadowRoot.querySelector(".minutes-label-full");
    const minutesLabelShort = this.shadowRoot.querySelector(".minutes-label-short");
    const secondsLabelFull = this.shadowRoot.querySelector(".seconds-label-full");
    const secondsLabelShort = this.shadowRoot.querySelector(".seconds-label-short");

    if (daysLabelFull) daysLabelFull.textContent = labels.days.full;
    if (daysLabelShort) daysLabelShort.textContent = labels.days.short;
    if (hoursLabelFull) hoursLabelFull.textContent = labels.hours.full;
    if (hoursLabelShort) hoursLabelShort.textContent = labels.hours.short;
    if (minutesLabelFull) minutesLabelFull.textContent = labels.minutes.full;
    if (minutesLabelShort) minutesLabelShort.textContent = labels.minutes.short;
    if (secondsLabelFull) secondsLabelFull.textContent = labels.seconds.full;
    if (secondsLabelShort) secondsLabelShort.textContent = labels.seconds.short;
  }
}

customElements.define('next-gp-card', NextGpCard);
