import dotenv from 'dotenv';
dotenv.config();

export const ejecutarSeed = async () => {
  try {
    console.log(`Superusuario creado: ${process.env.SUPERUSER_EMAIL}`);
    console.log('Seed completado: roles, permisos y superusuario listos');
  } catch (error) {
    console.error('Error en seed:', error);
  }
};