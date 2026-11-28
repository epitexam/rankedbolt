/** Immutable domain identity of the authenticated caller. */
export class Principal {
  private constructor(
    private readonly identifier: string,
    private readonly emailAddress: string,
  ) {}

  static create(identifier: string, emailAddress: string): Principal {
    return new Principal(identifier, emailAddress);
  }

  get id(): string {
    return this.identifier;
  }

  get email(): string {
    return this.emailAddress;
  }
}
