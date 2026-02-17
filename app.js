const yargs = require('yargs/yargs')(process.argv.slice(2));

yargs.command({
    command: 'crear',
    describe: 'Crea una nueva tarea',
    builder: {
        titulo: {
            describe: 'El título de la tarea',
            demandOption: true,
            type: 'string'
        }
    },
    handler(argv) {
        try {
            console.log('----------------------------');
            console.log(`Tarea "${argv.titulo}" creada exitosamente.`);
            console.log('----------------------------');
        } catch (error) {
            console.error('Ha ocurrido un error inesperado.');
        }
    }
})
.argv;