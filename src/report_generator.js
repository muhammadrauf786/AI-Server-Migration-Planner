const fs = require('fs');
const path = require('path');

function saveReport(fileName, content) {
    const filePath = path.join(process.cwd(), fileName);
    fs.writeFileSync(filePath, content, 'utf-8');
}

module.exports = { saveReport };
