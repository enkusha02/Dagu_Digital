import app from './app.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = parseInt(process.env.PORT || '5000', 10);

app.listen(PORT, () => {
  console.log('========================================================');
  console.log(`Digital Dagu AIMS Backend Server`);
  console.log(`Semera University (ሰመራ ዩኒቨርሲቲ)`);
  console.log(`Port: ${PORT}`);
  console.log(`Health: http://localhost:${PORT}/api/health`);
  console.log(`Mode: Standalone / Client LocalStorage`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('========================================================');
});
