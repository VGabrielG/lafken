
import { Injectable } from '@angular/core';

declare const Fintoc: any;

@Injectable({
  providedIn: 'root'
})
export class FintocService {

  constructor() { }

  createPayment(publicKey: string, amount: number, onSuccess: () => void) {
    const fintoc = Fintoc.create({
      publicKey: publicKey,
      holderType: 'individual',
      product: 'payments',
      webhookUrl: 'https://webhook.site/#!/b135114a-59ef-4580-a621-e3776104e137',
      onSuccess: () => {
        onSuccess();
      },
      onExit: () => {
        console.log('Widget cerrado');
      },
      onEvent: (event: any) => {
        console.log('Evento recibido', event);
      }
    });

    fintoc.open({
      currency: 'CLP',
      country: 'CL',
      amount: amount,
      // Otros detalles de pago aquí
    });
  }
}
