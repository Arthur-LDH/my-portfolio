import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    // Validation basique
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Tous les champs sont requis' },
        { status: 400 }
      );
    }

    // TODO: Intégrer un service d'envoi d'email
    // Options populaires :
    // 1. Resend (https://resend.com) - Simple et gratuit jusqu'à 3000 emails/mois
    // 2. SendGrid
    // 3. Nodemailer avec SMTP
    
    // Pour l'instant, on log juste les données (à remplacer par un vrai service)
    console.log('Nouveau message de contact:', {
      name,
      email,
      subject,
      message,
      date: new Date().toISOString()
    });

    // Simulation d'envoi réussi
    return NextResponse.json(
      { 
        success: true,
        message: 'Message reçu avec succès' 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Erreur API contact:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

/* 
EXEMPLE D'INTÉGRATION AVEC RESEND (recommandé):

1. Installer Resend:
   npm install resend

2. Remplacer le code ci-dessus par:

import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    const data = await resend.emails.send({
      from: 'Portfolio <onboarding@resend.dev>',
      to: ['votre.email@exemple.com'],
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <h2>Nouveau message de ${name}</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Sujet:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json({ error: 'Erreur' }, { status: 500 });
  }
}

3. Ajouter la clé API dans .env.local:
   RESEND_API_KEY=re_xxxxx
*/