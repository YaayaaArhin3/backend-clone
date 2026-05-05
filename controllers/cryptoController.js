const Crypto = require('../models/Crypto');

const getCryptos = async (req, res) => {
  try {
    const cryptos = await Crypto.find({});
    res.json(cryptos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTopGainers = async (req, res) => {
  try {
    const gainers = await Crypto.find({}).sort({ change24h: -1 });
    res.json(gainers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getNewListings = async (req, res) => {
  try {
    const newCryptos = await Crypto.find({}).sort({ createdAt: -1 });
    res.json(newCryptos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addCrypto = async (req, res) => {
  const { name, symbol, price, image, change24h } = req.body;

  if (!name || !symbol || price === undefined || change24h === undefined) {
    return res.status(400).json({ message: 'Please provide all required fields' });
  }

  try {
    const crypto = await Crypto.create({
      name,
      symbol,
      price,
      image,
      change24h,
    });

    res.status(201).json(crypto);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCryptos,
  getTopGainers,
  getNewListings,
  addCrypto,
};
