// 测试脚本，验证项目配置是否正确
const fs = require('fs');
const path = require('path');

console.log('🔍 检查项目配置...\n');

// 检查必要文件
const requiredFiles = [
  'package.json',
  'tsconfig.json',
  'webpack.config.js',
  'webpack.main.config.js',
  'webpack.preload.config.js',
  'tailwind.config.js',
  'postcss.config.js',
  'src/main/main.ts',
  'src/main/preload.ts',
  'src/renderer/App.tsx',
  'src/renderer/index.tsx',
  'src/renderer/index.html',
  'src/renderer/styles.css',
  'src/renderer/global.d.ts',
  'README.md',
  'QUICKSTART.md',
];

let allFilesExist = true;

requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - 缺失`);
    allFilesExist = false;
  }
});

console.log('\n📋 检查 package.json 配置...\n');

try {
  const packageJson = require('./package.json');

  console.log('✅ package.json 格式正确');
  console.log(`   应用名称: ${packageJson.name}`);
  console.log(`   版本: ${packageJson.version}`);
  console.log(`   主入口: ${packageJson.main}`);

  const scripts = packageJson.scripts;
  console.log('\n✅ 可用脚本:');
  Object.keys(scripts).forEach(key => {
    console.log(`   ${key}: ${scripts[key]}`);
  });

  const devDependencies = packageJson.devDependencies;
  console.log('\n✅ 核心依赖:');
  const coreDeps = ['electron', 'typescript', 'react', 'tailwindcss', 'webpack'];
  coreDeps.forEach(dep => {
    if (devDependencies[dep]) {
      console.log(`   ${dep}: ${devDependencies[dep]}`);
    }
  });

} catch (error) {
  console.log('❌ package.json 解析失败:', error.message);
  allFilesExist = false;
}

console.log('\n📋 检查 TypeScript 配置...\n');

try {
  const tsConfig = require('./tsconfig.json');
  console.log('✅ tsconfig.json 格式正确');
  console.log(`   输出目录: ${tsConfig.compilerOptions.outDir}`);
  console.log(`   根目录: ${tsConfig.compilerOptions.rootDir}`);
} catch (error) {
  console.log('❌ tsconfig.json 解析失败:', error.message);
  allFilesExist = false;
}

console.log('\n📋 检查 Webpack 配置...\n');

try {
  const webpackConfig = require('./webpack.config.js');
  console.log('✅ webpack.config.js 格式正确');
  console.log(`   入口: ${webpackConfig.entry}`);
  console.log(`   输出: ${webpackConfig.output.path}`);
} catch (error) {
  console.log('❌ webpack.config.js 解析失败:', error.message);
  allFilesExist = false;
}

console.log('\n📋 检查项目目录结构...\n');

const directories = [
  'src',
  'src/main',
  'src/renderer',
  'assets',
];

directories.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
    console.log(`✅ ${dir}/`);
  } else {
    console.log(`❌ ${dir}/ - 缺失`);
    allFilesExist = false;
  }
});

console.log('\n' + '='.repeat(50));

if (allFilesExist) {
  console.log('🎉 项目配置检查通过！');
  console.log('\n你可以运行以下命令开始开发:');
  console.log('  npm install    # 安装依赖');
  console.log('  npm run dev    # 启动开发模式');
  console.log('  npm start      # 运行应用');
  console.log('  npm run build  # 构建应用');
  console.log('  npm run dist   # 打包应用');
} else {
  console.log('⚠️  项目配置检查发现缺失文件');
  console.log('请确保所有必要文件都存在');
}

console.log('\n' + '='.repeat(50));