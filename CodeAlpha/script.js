class Calculator {
  constructor() {
    this.prev = document.getElementById('prev');
    this.curr = document.getElementById('curr');
    this.history = document.getElementById('history');
    this.clear();
    this.attachEvents();
  }

  clear() {
    this.current = '0';
    this.previous = '';
    this.operation = null;
    this.updateDisplay();
  }

  delete() {
    this.current = this.current.slice(0, -1) || '0';
    this.updateDisplay();
  }

  appendNumber(num) {
    if (num === '.' && this.current.includes('.')) return;
    this.current = this.current === '0' && num !== '.' ? num : this.current + num;
    this.updateDisplay();
  }

  chooseOperation(opSymbol) {
    const ops = { '÷': '/', '×': '*', '−': '-', '+': '+', '%': '%' };
    const op = ops[opSymbol] || opSymbol;

    if (this.current === '') return;
    if (this.previous !== '') this.compute();

    this.operation = op;
    this.previous = this.current;
    this.current = '';
    this.updateDisplay();
  }

  compute() {
    const a = parseFloat(this.previous);
    const b = parseFloat(this.current);
    if (isNaN(a) || isNaN(b)) return;

    let result;
    switch (this.operation) {
      case '+': result = a + b; break;
      case '-': result = a - b; break;
      case '*': result = a * b; break;
      case '/': result = a / b; break;
      case '%': result = a % b; break;
      default: return;
    }

    const equation = `${this.previous} ${this.getSymbol(this.operation)} ${this.current} = ${result}`;
    this.logHistory(equation);

    this.current = result.toString();
    this.operation = null;
    this.previous = '';
    this.updateDisplay();
  }

  updateDisplay() {
    this.curr.textContent = this.current;
    this.prev.textContent = this.operation ? `${this.previous} ${this.getSymbol(this.operation)}` : '';
  }

  getSymbol(op) {
    return { '/': '÷', '*': '×', '-': '−', '+': '+', '%': '%' }[op] || op;
  }

  logHistory(entry) {
    const lines = this.history.innerHTML.trim().split('<br>').slice(1); // skip "History"
    lines.unshift(entry);
    this.history.innerHTML = `<b>History</b><br>${lines.slice(0, 5).join('<br>')}`;
  }

  attachEvents() {
    document.querySelectorAll('[data-number]').forEach(btn =>
      btn.addEventListener('click', () => this.appendNumber(btn.dataset.number))
    );
    document.querySelectorAll('[data-action]').forEach(btn =>
      btn.addEventListener('click', () => {
        const act = btn.dataset.action;
        if (act === 'clear') this.clear();
        else if (act === 'delete') this.delete();
        else if (act === 'equals') this.compute();
        else this.chooseOperation(btn.textContent);
      })
    );

    document.addEventListener('keydown', (e) => {
      if (!isNaN(e.key) || e.key === '.') return this.appendNumber(e.key);
      if (['+', '-', '*', '/', '%'].includes(e.key)) return this.chooseOperation(e.key);
      if (e.key === 'Enter') return this.compute();
      if (e.key === 'Backspace') return this.delete();
      if (e.key === 'Escape') return this.clear();
    });
  }
}

const calc = new Calculator();

// Theme toggle
document.getElementById('themeBtn').addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  document.getElementById('themeBtn').textContent =
    document.body.classList.contains('light-mode') ? '🌙' : '☀️';
});
