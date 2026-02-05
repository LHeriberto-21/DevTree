import colors from 'colors';
import server from './server';

// Archivo unico para iniciar el servidor
const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
      console.log(colors.blue.bold(`Servidor corriendo en el puerto ${PORT}`))
})