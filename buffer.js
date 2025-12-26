
const fs = require('fs');
const path = require('path');
const { Buffer } = require('node:buffer');


const buf = Buffer.alloc(10);       
buf.write('Hello');                 
console.log('Buffer raw:', buf);   
console.log('Buffer as string:', buf.toString()); 

const samplePath = path.join(__dirname, 'data', 'message.txt');

console.log('\nPath methods examples:');
console.log('Basename:', path.basename(samplePath));   
console.log('Dirname:', path.dirname(samplePath));     
console.log('Join:', path.join('data', 'logs', 'app.log')); 
console.log('Resolve:', path.resolve('data', 'uploads', 'image.png')); 

const args = process.argv.slice(2);
let fileName = '';
let content = '';

for (let i = 0; i < args.length; i++) {
    if (args[i] === '-f') fileName = args[i + 1];
    if (args[i] === '-c') content = args[i + 1];
}


if (!fileName || !content) {
    console.log('\nUsage: node app.js -f <File_name> -c <CONTENT>');
    process.exit(1);
}


const filePath = path.resolve(fileName);

fs.stat(filePath, (err, stats) => {
    if (err) {
        if (err.code === 'ENOENT') {
            console.log('\nFile nuk ekziston, po krijohet...');
        } else {
            console.error('Gabim gjatë kontrollit të file-it:', err);
            return;
        }
    } else {
        console.log('\nFile ekziston, do të shtohet content në fund.');
    }

   
    fs.appendFile(filePath, content + '\n', (err) => {
        if (err) {
            console.error('Gabim gjatë shkrimit:', err);
        } else {
            console.log('Content u shkrua me sukses në file:', filePath);
        }
    });
});




