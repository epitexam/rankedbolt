import { InvalidMailRecipient } from "./invalid-mail-recipient";

/** The two purposes this context knows how to compose. */
export type MailPurpose = "email-verification" | "password-reset";

/** Safe projection of a message: it never carries the body, link or token. */
export type RedactedMailMessage = Readonly<{
  recipient: string;
  subject: string;
  purpose: MailPurpose;
}>;

/**
 * Immutable value object of the mailing context. The domain depends on nothing:
 * no framework, no ORM, no HTTP type.
 */
export class MailMessage {
  private constructor(
    private readonly recipientValue: string,
    private readonly subjectValue: string,
    private readonly bodyValue: string,
    private readonly purposeValue: MailPurpose,
  ) {}

  static forPurpose(purpose: MailPurpose, recipient: string, link: string): MailMessage {
    if (recipient.trim().length === 0) {
      throw new InvalidMailRecipient();
    }

    const subject =
      purpose === "email-verification" ? "Verify your email address" : "Reset your password";

    return new MailMessage(recipient, subject, link, purpose);
  }

  get recipient(): string {
    return this.recipientValue;
  }

  get subject(): string {
    return this.subjectValue;
  }

  /** The body is the caller-supplied purpose link; redaction removes it. */
  get body(): string {
    return this.bodyValue;
  }

  get purpose(): MailPurpose {
    return this.purposeValue;
  }

  /** The only representation allowed to leave the domain for logging. */
  redacted(): RedactedMailMessage {
    return {
      recipient: this.recipientValue,
      subject: this.subjectValue,
      purpose: this.purposeValue,
    };
  }
}
