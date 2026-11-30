/**
 * CONTADOR DE TEMPO EM TEMPO REAL
 * Neco & Neca • Desde 30/11/2025 às 14:25
 */

class RelationshipCounter {
  constructor(startDateStr) {
    this.startDate = new Date(startDateStr);
    this.elYears = document.getElementById('yearsCount');
    this.elDays = document.getElementById('daysCount');
    this.elHours = document.getElementById('hoursCount');
    this.elMinutes = document.getElementById('minutesCount');
    this.elSeconds = document.getElementById('secondsCount');
    
    this.timer = null;
    this.init();
  }

  init() {
    this.update();
    this.timer = setInterval(() => this.update(), 1000);
  }

  pad(num) {
    return num < 10 ? '0' + num : num.toString();
  }

  update() {
    const now = new Date();
    let diffMs = now - this.startDate;

    if (diffMs < 0) {
      diffMs = 0;
    }

    // Cálculo exato de anos, meses e dias
    let years = now.getFullYear() - this.startDate.getFullYear();
    let pastDate = new Date(this.startDate);
    pastDate.setFullYear(this.startDate.getFullYear() + years);

    if (now < pastDate) {
      years--;
      pastDate = new Date(this.startDate);
      pastDate.setFullYear(this.startDate.getFullYear() + years);
    }

    const remainingMs = now - pastDate;
    const totalSeconds = Math.floor(remainingMs / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const days = Math.floor(totalHours / 24);

    const hours = totalHours % 24;
    const minutes = totalMinutes % 60;
    const seconds = totalSeconds % 60;

    if (this.elYears) this.elYears.textContent = this.pad(years);
    if (this.elDays) this.elDays.textContent = this.pad(days);
    if (this.elHours) this.elHours.textContent = this.pad(hours);
    if (this.elMinutes) this.elMinutes.textContent = this.pad(minutes);
    if (this.elSeconds) this.elSeconds.textContent = this.pad(seconds);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const startDate = (window.CONFIG && window.CONFIG.startDate) || '2025-11-30T14:25:00';
  new RelationshipCounter(startDate);
});
