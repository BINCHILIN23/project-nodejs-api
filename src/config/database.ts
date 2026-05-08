import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME!,
  process.env.DB_USER!,
  process.env.DB_PASSWORD!,
  {
    host:    process.env.DB_HOST,
    port:    Number(process.env.DB_PORT),
    dialect: 'mysql',
    logging: false,
  }
);

export const conectarDB = async () => {
  const MAX_INTENTOS = 10;
  for (let i = 1; i <= MAX_INTENTOS; i++) {
    try {
      await sequelize.authenticate();
      await sequelize.sync({ alter: true });
      console.log('Base de datos conectada y sincronizada');
      return;
    } catch (error: any) {
      console.error(`Error al conectar con la BD (intento ${i}/${MAX_INTENTOS}): ${error.message}`);
      if (i === MAX_INTENTOS) throw error;
      await new Promise(r => setTimeout(r, 3000));
    }
  }
};

export default sequelize;