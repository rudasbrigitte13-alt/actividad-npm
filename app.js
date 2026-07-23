import chalk from 'chalk';
import dayjs from 'dayjs';

// 1. Fecha y hora actual formateada
const fechaActual = dayjs().format('DD/MM/YYYY HH:mm:ss');

// 2. Mensaje de bienvenida en color verde
console.log(chalk.green('¡Bienvenido a la aplicación de Node.js!'));

// 3. Mensaje adicional en color amarillo con la fecha y hora
console.log(chalk.yellow(`Fecha y hora actual: ${fechaActual}`));