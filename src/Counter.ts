export class Counter {
  constructor(public counter: number = 0) {}

  increase(): number { return ++this.counter; }
  decrease(): number { return --this.counter; }
  reset(): number { this.counter = 0; return this.counter; }
}
