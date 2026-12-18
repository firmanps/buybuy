export const EMAIL_QUEUE = 'email';

export const EMAIL_JOBS = {
  WELCOME: 'send-welcome-email',
  ORDER_CONFIRMATION: 'send-order-confirmation',
  PASSWORD_RESET: 'send-password-reset',
} as const;
