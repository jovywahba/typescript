import { Counter } from "./Counter";

const valueEl = document.getElementById("counter-value") as HTMLElement;
const btnInc = document.getElementById("btn-inc") as HTMLButtonElement;
const btnDec = document.getElementById("btn-dec") as HTMLButtonElement;
const btnRes = document.getElementById("btn-reset") as HTMLButtonElement;

const counter = new Counter(0);

function render() {
  if (valueEl) valueEl.textContent = String(counter.counter);
}

btnInc?.addEventListener("click", () => { counter.increase(); render(); });
btnDec?.addEventListener("click", () => { counter.decrease(); render(); });
btnRes?.addEventListener("click", () => { counter.reset(); render(); });

render();
