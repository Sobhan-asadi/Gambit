export class EmailTakenError extends Error {
  constructor() {
    super("Email is already taken");

    this.name = "EmailTakenError";
  }
}
