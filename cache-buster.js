const fs = require("fs");
const files = fs.readdirSync(".").filter(f => f.endsWith(".html"));
files.forEach(file => {
    let content = fs.readFileSync(file, "utf8");
    let changed = false;
    if (content.includes("assets/css/style.css\"")) {
        content = content.replace(/assets\/css\/style\.css"/g, "assets/css/style.css?v=2.0\"");
        changed = true;
    } else if (content.includes("assets/css/style.css?v=1")) {
        content = content.replace(/assets\/css\/style\.css\?v=[0-9.]+"/g, "assets/css/style.css?v=2.0\"");
        changed = true;
    }
    
    if (content.includes("assets/js/main.js\"")) {
        content = content.replace(/assets\/js\/main\.js"/g, "assets/js/main.js?v=2.0\"");
        changed = true;
    } else if (content.includes("assets/js/main.js?v=1")) {
        content = content.replace(/assets\/js\/main\.js\?v=[0-9.]+"/g, "assets/js/main.js?v=2.0\"");
        changed = true;
    }
    
    if (changed) {
        fs.writeFileSync(file, content);
        console.log(`Updated ${file}`);
    }
});
