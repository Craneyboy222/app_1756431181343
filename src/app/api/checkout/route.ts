import Stripe from 'stripe'
export async function POST(req: Request) {
  const body = await req.json();
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, { apiVersion: '2023-10-16' });
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{ price_data: { currency: 'gbp', product_data: { name: body?.name || 'AppFlipz App' }, unit_amount: 1000 }, quantity: 1 }],
    success_url: 'http://localhost:3000/success',
    cancel_url: 'http://localhost:3000/cancel'
  });
  return Response.json({ id: session.id, url: session.url });
}