const fs = require('fs');

try {
    console.log('Loading routes/api...');
    require('./routes/api');
    console.log('✅ Success');
    fs.writeFileSync('route_debug.txt', 'Success', 'utf8');
} catch (error) {
    console.error('❌ Failed');
    console.error(error);
    const output = `Error Name: ${error.name}\nMessage: ${error.message}\nStack:\n${error.stack}`;
    fs.writeFileSync('route_debug.txt', output, 'utf8');
}
