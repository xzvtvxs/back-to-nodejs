import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
import { FROM_EMAIL } from '../helpers/constants.js';

const sesClient = new SESClient({
  region: 'us-east-1',
});

export const sendEmail = async (to: string, subject: string, html: string) => {
  const result = await sesClient.send(
    new SendEmailCommand({
      Source: FROM_EMAIL,
      Destination: {
        ToAddresses: [to],
      },
      Message: {
        Subject: {
          Charset: 'UTF-8',
          Data: subject,
        },
        Body: {
          Html: {
            Charset: 'UTF-8',
            Data: html,
          },
        },
      },
    }),
  );
  return 'OK';
};
