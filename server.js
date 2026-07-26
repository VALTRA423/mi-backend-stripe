const express = require('express');
const cors = require('cors'); // 👈 Se agrega CORS
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'sk_test_51RNE1B2MK8uylB1W2X24xH1f6xP908zX... AQUI_TU_KEY');

const app = express();

app.use(cors()); // 👈 Permite peticiones desde Flutter Web/Chrome
app.use(express.json());

app.post('/create-checkout-session', async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Recarga de Saldo - Billetera',
            },
            unit_amount: 500, // $5.00 USD
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: 'https://checkout.stripe.dev/success',
      cancel_url: 'https://checkout.stripe.dev/cancel',
    });

    res.json({ url: session.url });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 4242;
app.listen(PORT, () => console.log(`Servidor activo en el puerto ${PORT}`));