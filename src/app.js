const figlet = require('figlet');
const chalk = require('chalk'); // chalk@4 (CJS)

const title = 'Hello Node';
const subtitle = 'Moduler, Figlet & Chalk';
//Du kan prøve andre figlet-fonts (fx "Slant", "Ghost", "Big"):
figlet(title, { font: 'Standard' }, (err, data) => {
    if (err) {
        console.error(chalk.red('Figlet fejl:'), err);
        return;
    }

    console.log(chalk.cyan(data)); // banner i cyan
    console.log(
        chalk.gray('─'.repeat(40))
    );
    console.log(
        chalk.green.bold('✓ ') + chalk.white('Alt kører fint!')
    );
    console.log(
        chalk.yellow('Tip: ') +
        chalk.white('Prøv at skifte font i figlet options.')
    );

    // Eksempel på farvede labels:
    console.log(
        chalk.bgBlue.black(' INFO '),
        chalk.white(subtitle)
    );
});
