const controllers = [
    'aiController',
    'analyticsController',
    'authController',
    'clientController',
    'emailController',
    'financeController',
    'taskController'
];

const fs = require('fs');

console.log('--- Checking Controllers ---');
let output = '';
controllers.forEach(ctrl => {
    try {
        require(`./controllers/${ctrl}`);
        const msg = `✅ OK: ${ctrl}\n`;
        console.log(msg);
        output += msg;
    } catch (err) {
        const msg = `❌ FAIL: ${ctrl} - ${err.message}\n`;
        console.error(msg);
        output += msg;
    }
});
fs.writeFileSync('controller_status.txt', output, 'utf8');
console.log('--- Done ---');
