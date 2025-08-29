import Stripe from 'stripe'
export async function POST(req: Request) {
  const signature = (req.headers as any).get('stripe-signature');
  const payload = await req.text();
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, { apiVersion: '2023-10-16' });
  let event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature as any, process.env.STRIPE_WEBHOOK_SECRET as string);
  } catch (err: any) {
    return new Response('Invalid signature', { status: 400 });
  }
  return new Response('ok');
}