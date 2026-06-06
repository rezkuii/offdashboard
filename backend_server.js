const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware untuk memproses JSON dan menyajikan file statis dari folder yang sama
app.use(express.json());
app.use(express.static(__dirname));

// Data Produk Utama (Marketplace Engine Series)
const products = {
  'shopee-master': {
    id: 'shopee-master',
    name: 'Shopee Master Engine',
    price: 'Rp 99.000',
    downloadUrl: 'https://docs.google.com/spreadsheets/d/1_dummy_shopee_master/copy',
    fileSize: '2.4 MB',
    format: 'Google Sheets / MS Excel'
  },
  'tiktok-master': {
    id: 'tiktok-master',
    name: 'Tiktok Master Engine',
    price: 'Rp 99.000',
    downloadUrl: 'https://docs.google.com/spreadsheets/d/1_dummy_tiktok_master/copy',
    fileSize: '2.1 MB',
    format: 'Google Sheets / MS Excel'
  },
  'shopee-ads': {
    id: 'shopee-ads',
    name: 'Shopee Ads Intelligence',
    price: 'Rp 49.000',
    downloadUrl: 'https://docs.google.com/spreadsheets/d/1_dummy_shopee_ads/copy',
    fileSize: '1.8 MB',
    format: 'Google Sheets Only'
  }
};

// Menyajikan halaman utama landing page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Endpoint Checkout Simulasi (Dapat ditingkatkan ke Payment Gateway nyata di masa depan)
app.post('/api/checkout', (req, res) => {
  const { productId, email, name } = req.body;
  
  if (!productId || !products[productId]) {
    return res.status(400).json({ success: false, message: 'Produk tidak valid.' });
  }

  if (!email || !name) {
    return res.status(400).json({ success: false, message: 'Harap isi nama dan email Anda.' });
  }

  const selectedProduct = products[productId];

  // Simulasi pemrosesan checkout dengan delay 1.2 detik
  setTimeout(() => {
    res.json({
      success: true,
      message: 'Simulasi Pembayaran Berhasil!',
      transactionId: 'TX-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      productName: selectedProduct.name,
      price: selectedProduct.price,
      downloadUrl: selectedProduct.downloadUrl,
      fileSize: selectedProduct.fileSize,
      format: selectedProduct.format,
      emailSentTo: email
    });
  }, 1200);
});

app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`[OK] Server SheetForge aktif!`);
  console.log(`[Link] Buka browser Anda di: http://localhost:${PORT}`);
  console.log(`======================================================\n`);
});