export class User {
  constructor(public name: string, private _email: string) {}

  get email(): string { return this._email; }

  updateEmail(newEmail: string): void {
    // Very light validation
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail);
    if (!ok) throw new Error("Invalid email format");
    this._email = newEmail;
  }

  getDetails(): string {
    return `User: ${this.name}\nEmail: ${this._email}`;
  }
}
