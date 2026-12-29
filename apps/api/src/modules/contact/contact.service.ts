import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MailService } from '../../mail/mail.service';

interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  constructor(
    private readonly mail: MailService,
    private readonly config: ConfigService,
  ) {}

  async submit(input: ContactInput) {
    const adminEmail =
      this.config.get<string>('admin.email') || 'support@vyqour.com';

    // Privacy: do not write the sender's email, name or subject to the logs.
    this.logger.log('Contact message received');
    // Fire-and-forget: never make the visitor wait on the mail provider for this response.
    // MailService escapes all customer text before it goes into the HTML email,
    // so the raw values are passed here (escaping twice would garble the text and
    // the reply-to address).
    this.mail.sendContactMessage(adminEmail, input).catch(() => undefined);

    return { success: true, message: 'Message sent — we will reply soon.' };
  }
}
