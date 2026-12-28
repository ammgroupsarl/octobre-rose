import { Controller, Get, Header, Post, Req, Res } from '@nestjs/common';
import { ApiExcludeController } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import type { Request, Response } from 'express';
import { validEnvelope, validSignature, verifyChallenge, webhookConfig } from './webhook.security';

type WebhookRequest = Request & { ecoroseWhatsAppRaw?: Buffer };

@ApiExcludeController()
@Controller('whatsapp/webhook')
@Throttle({ default: { limit: 60, ttl: 60000 } })
export class WhatsAppWebhookController {
  @Get()
  @Header('Cache-Control', 'no-store')
  verify(@Req() req: Request, @Res() res: Response): void {
    const config = webhookConfig();
    if (!config) { res.sendStatus(404); return; }
    const challenge = verifyChallenge(req.query, config.verifyToken);
    if (challenge === null) { res.sendStatus(403); return; }
    res.status(200).type('text/plain').send(challenge);
  }

  @Post()
  @Header('Cache-Control', 'no-store')
  receive(@Req() req: WebhookRequest, @Res() res: Response): void {
    const config = webhookConfig();
    if (!config) { res.sendStatus(404); return; }
    if (req.get('content-encoding') && req.get('content-encoding') !== 'identity') {
      res.sendStatus(415); return;
    }
    if (!validSignature(req.ecoroseWhatsAppRaw, req.get('x-hub-signature-256'), config.appSecret)) {
      res.sendStatus(403); return;
    }
    if (!validEnvelope(req.body, config.accountId)) { res.sendStatus(400); return; }
    // Verify-only mode: acknowledge and discard. No storage, logging,
    // retrieval, external API calls, or automatic replies.
    res.sendStatus(200);
  }
}
