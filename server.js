import express from 'express';
import Stripe from 'stripe';
import cors from 'cors';

const app = express();
const stripe = Stripe('INTRODUCE_YOUR_PRIVATE_STRIPE_KEY_HERE');

app.use(cors());
app.use(express.json());

const products = {
  product1: { price: 133, description: 'Producto demo Angular' },
};

app.get('/ping', (req, res) => {
  res.send('pong');
});

app.post('/purchase', async (req, res) => {
  const { tokenId, productId } = req.body;

  if (!tokenId || !productId || !products[productId]) {
    return res.status(400).json({ error: 'Faltan datos o producto inválido' });
  }

  const product = products[productId];

  try {
    const charge = await stripe.charges.create({
      amount: product.price,
      currency: 'usd',
      description: product.description,
      source: tokenId,
    });

    res.json({ success: true, charge });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
