const fs = require('fs');
const glob = require('glob');

const files = glob.sync('**/*.tsx', { ignore: 'node_modules/**' });

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  if (content.includes('transition: { type: "spring"')) {
    content = content.replace(/transition: { type: "spring", stiffness: 300, damping: 24 }/g, 'transition: { type: "spring" as const, stiffness: 300, damping: 24 }');
    fs.writeFileSync(file, content);
    console.log('Fixed', file);
  }
});
