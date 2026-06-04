# TypeScript Project Setup (Browser)

## 1. Create Project Folder

```bash
mkdir TS_Project
cd TS_Project
```

---

## 2. Initialize npm

```bash
npm init -y
```

---

## 3. Install TypeScript

Install TypeScript version 5.9:

```bash
npm install -D typescript@5.9
```

Verify installation:

```bash
npx tsc -v
```

Expected output:

```text
Version 5.9.x
```

---

## 4. Create Project Structure

```text
TS_Project/
│
├── src/
│   └── banking.ts
│
├── dist/
│
├── index.html
├── package.json
├── tsconfig.json
└── .gitignore
```

Create folders/files:

```bash
mkdir src
touch src/banking.ts
touch index.html
touch .gitignore
```

---

## 5. Create tsconfig.json

```bash
npx tsc --init
```

Replace contents with:

```json
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",

    "module": "ES2020",
    "target": "ES2020",

    "strict": true,

    "sourceMap": true,
    "declaration": true,
    "declarationMap": true,

    "forceConsistentCasingInFileNames": true,

    "skipLibCheck": true
  },
  "include": ["src/**/*"]
}
```

---

## 6. Update package.json

Add:

```json
"type": "module"
```

Example:

```json
{
  "name": "ts_project",
  "version": "1.0.0",
  "type": "module",
  "devDependencies": {
    "typescript": "5.9"
  }
}
```

---

## 7. Create TypeScript File

src/banking.ts

```ts
const message: string = "Hello TypeScript";

const app = document.getElementById("app");

if (app) {
    app.textContent = message;
}

console.log("TypeScript Running...");
```

---

## 8. Create HTML File

index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TypeScript App</title>
</head>
<body>

    <h1 id="app"></h1>

    <script type="module" src="./dist/banking.js"></script>

</body>
</html>
```

---

## 9. Compile TypeScript

```bash
npx tsc
```

Generated files:

```text
dist/
├── banking.js
├── banking.js.map
├── banking.d.ts
└── banking.d.ts.map
```

---

## 10. Watch Mode

Automatically recompile on save:

```bash
npx tsc --watch
```

---

## 11. Run in Browser

Install VS Code extension:

* Live Server

Open:

```text
index.html
```

Right Click → Open with Live Server

---

## 12. .gitignore

```gitignore
node_modules/
dist/
```

---

## Useful Commands

Compile:

```bash
npx tsc
```

Watch:

```bash
npx tsc --watch
```

Check TypeScript Version:

```bash
npx tsc -v
```

List Project Files:

```bash
find . -type f | grep -v node_modules
```

---

## Common Error

### TS6059

```text
File is not under rootDir
```

Reason:

```text
banking.ts
```

exists outside:

```text
src/
```

Fix:

Move all .ts files into:

```text
src/
```

or delete old files.

```
```
