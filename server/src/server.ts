import app from './app';
import { sequelize } from './models';

const PORT = process.env.PORT || 5000;

const start = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established.');

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Unable to start server:', error);
    process.exit(1);
  }
};

start();
