import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  constructor(private readonly configService: ConfigService) {}

  async sendContactEmail(
    dto: CreateContactDto,
  ): Promise<{ success: boolean; message: string }> {
    const smtpHost = this.configService.get<string>('SMTP_HOST');
    const smtpPort = Number(this.configService.get<string>('SMTP_PORT') || 587);
    const smtpUser = this.configService.get<string>('SMTP_USER');
    const smtpPass = this.configService.get<string>('SMTP_PASS');
    const smtpFrom = this.configService.get<string>('SMTP_FROM') || smtpUser;
    const toEmail =
      this.configService.get<string>('CONTACT_TO_EMAIL') ||
      'bhanubxn2004@gmail.com';

    if (!smtpHost || !smtpUser || !smtpPass) {
      this.logger.warn(
        'SMTP credentials are not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASS in .env.',
      );
      throw new InternalServerErrorException(
        'Email service is not configured on the server yet. Please email bhanubxn2004@gmail.com directly.',
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const escapedMessage = this.escapeHtml(dto.message).replace(/\n/g, '<br/>');

    try {
      await transporter.sendMail({
        from: `"Portfolio Contact" <${smtpFrom}>`,
        to: toEmail,
        replyTo: dto.email,
        subject: `[Portfolio] ${dto.subject}`,
        text: `Name: ${dto.name}\nEmail: ${dto.email}\nSubject: ${dto.subject}\n\nMessage:\n${dto.message}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937;">
            <h2 style="color: #4f46e5;">New Portfolio Inquiry</h2>
            <p><strong>Name:</strong> ${this.escapeHtml(dto.name)}</p>
            <p><strong>Email:</strong> ${this.escapeHtml(dto.email)}</p>
            <p><strong>Subject:</strong> ${this.escapeHtml(dto.subject)}</p>
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
            <p>${escapedMessage}</p>
          </div>
        `,
      });

      return {
        success: true,
        message: 'Thank you for reaching out! Your message has been sent.',
      };
    } catch (error) {
      this.logger.error('Failed to send contact email', error);
      throw new InternalServerErrorException(
        'Unable to send email right now. Please try again later.',
      );
    }
  }

  private escapeHtml(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
}
