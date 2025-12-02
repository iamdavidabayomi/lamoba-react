const fs = require('fs');
const path = require('path');

function searchFiles(dir) {
    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory()) {
            searchFiles(filePath);
        } else if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.html')) {
            const content = fs.readFileSync(filePath, 'utf8');
            const regex = /href=["'](tel:.*?)["']/g;
            let match;

            while ((match = regex.exec(content)) !== null) {
                console.log(`File: ${filePath}`);
                console.log(`Link: ${match[1]}`);
                console.log('---');
            }
        }
    });
}

searchFiles('c:/Users/iamda/Downloads/lamoba/src');
