import figlet from 'figlet';
import chalk from 'chalk';
import gradient from 'gradient-string';

export function displayBanner() {
    console.clear();
    const zenithGradient = gradient(['#8A2BE2', '#9370DB', '#E066FF', '#BA55D3']);
    const banner = figlet.textSync('ZENITH', {
        font: 'ANSI Shadow',
        horizontalLayout: 'default',
        verticalLayout: 'default'
    });

    console.log(zenithGradient.multiline(banner));
    console.log(chalk.magenta('─'.repeat(process.stdout.columns || 50)));
    console.log(chalk.bold(zenithGradient('  🌌 Zenith v2.5.0 - Elite AI Terminal Assistant')));
    console.log(chalk.dim('  Created with excellence by ') + chalk.bold.magenta('OpenGit'));
    console.log(chalk.magenta('─'.repeat(process.stdout.columns || 50)) + '\n');
}

export function displayWelcome() {
    console.clear();
    const zenithGradient = gradient(['#8A2BE2', '#DA70D6']);
    const welcome = figlet.textSync('ZENITH', { font: 'Small' });
    console.log(zenithGradient.multiline(welcome));
    console.log(chalk.bold.magenta('\n  🌟 Welcome to Zenith!'));
    console.log(chalk.white('  The most powerful AI-driven terminal experience by OpenGit.'));
    console.log(chalk.white('  Let\'s configure your provider to reach the zenith of productivity.\n'));
    console.log(chalk.magenta('─'.repeat(process.stdout.columns || 50)) + '\n');
}

export function rainbowText(text: string) {
    return chalk.bold(gradient(['#8A2BE2', '#E066FF'])(text));
}

export function displayResponseHeader(agentName: string = 'Zenith') {
    const time = new Date().toLocaleTimeString();
    const purpleLine = gradient(['#8A2BE2', '#BA55D3']);
    process.stdout.write(`\n${purpleLine('╭─')} ${chalk.bold.magenta(agentName)} ${chalk.magenta('─')} ${chalk.dim(time)}\n${purpleLine('╰')}${chalk.magenta(' ❯ ')} `);
}

export function styledCommand(cmd: string, desc: string) {
    return `  ${rainbowText(cmd.padEnd(12))} ${chalk.white('─')} ${chalk.grey(desc)}`;
}

export function displayPet(name: string) {
    const pets: Record<string, string> = {
        'pulse': `  /\\/\\\n < o o >`,
        'bit':   `  +---+\n  |o o|`,
        'nyx':   `  (o,o)\n  { \` '}`,
        'spark': `   /  /\n  /--/`,
        'zura':  `  [o_o]`
    };

    const pet = pets[name.toLowerCase()];
    if (pet) {
        console.log(chalk.magenta(pet) + chalk.dim(`  ~ [${name.toUpperCase()}]`));
    }
}
