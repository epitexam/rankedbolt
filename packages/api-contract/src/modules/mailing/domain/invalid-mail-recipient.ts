/** Domain error raised when a mail recipient violates an invariant. */
export class InvalidMailRecipient extends Error {
  constructor() {
    super("mail recipient must not be blank");
    this.name = "InvalidMailRecipient";
  }
}
