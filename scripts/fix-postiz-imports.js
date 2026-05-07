const fs = require('fs');
const path = require('path');

const dirPath = './src/components/sellerwix/postiz';

const replacements = [
  { 
    find: /@gitroom\/frontend\//g, 
    replace: '@/components/sellerwix/postiz/' 
  },
  { 
    find: /@gitroom\/react\//g, 
    replace: '@/components/sellerwix/postiz/ui/' 
  },
  { 
    find: /@gitroom\/helpers\//g, 
    replace: '@/lib/postiz-helpers/' 
  },
  {
    find: /from ['"]@gitroom\/frontend\/components\/layout\//g,
    replace: "from '@/components/sellerwix/postiz/layout/"
  },
  {
    find: /from ['"]@gitroom\/react\/helpers\//g,
    replace: "from '@/components/sellerwix/postiz/ui/helpers/"
  },
];

function walkDir(dir) {
  if (!fs.existsSync(dir)) {
    console.error(`❌ Thư mục không tồn tại: ${dir}`);
    process.exit(1);
  }

  const files = fs.readdirSync(dir);
  let fixedCount = 0;
  
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      fixedCount += walkDir(fullPath);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let modified = false;
      
      replacements.forEach(({ find, replace }) => {
        if (find.test(content)) {
          content = content.replace(find, replace);
          modified = true;
        }
      });
      
      if (modified) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`✅ Fixed: ${fullPath}`);
        fixedCount++;
      }
    }
  });

  return fixedCount;
}

console.log('🔧 Đang fix imports trong Postiz components...\n');
const count = walkDir(dirPath);
console.log(`\n✅ Hoàn thành! Fixed ${count} files`);
