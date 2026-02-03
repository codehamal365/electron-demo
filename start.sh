#!/bin/bash

# Electron Demo 项目启动脚本

echo "🚀 Electron Demo 项目启动脚本"
echo "================================"

# 检查是否已安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 未检测到依赖，正在安装..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 依赖安装失败"
        exit 1
    fi
    echo "✅ 依赖安装完成"
else
    echo "✅ 依赖已安装"
fi

# 检查是否需要构建
if [ ! -d "dist" ]; then
    echo "🔧 未检测到构建输出，正在构建..."
    npm run build
    if [ $? -ne 0 ]; then
        echo "❌ 构建失败"
        exit 1
    fi
    echo "✅ 构建完成"
else
    echo "✅ 构建输出已存在"
fi

# 询问用户要执行的操作
echo ""
echo "请选择要执行的操作:"
echo "1) 启动开发模式 (推荐)"
echo "2) 运行已构建的应用"
echo "3) 构建应用"
echo "4) 打包应用"
echo "5) 退出"
echo ""

read -p "请输入选项 (1-5): " choice

case $choice in
    1)
        echo "🚀 启动开发模式..."
        npm run dev
        ;;
    2)
        echo "🚀 运行已构建的应用..."
        npm start
        ;;
    3)
        echo "🔧 构建应用..."
        npm run build
        ;;
    4)
        echo "📦 打包应用..."
        npm run dist
        ;;
    5)
        echo "👋 再见！"
        exit 0
        ;;
    *)
        echo "❌ 无效的选项"
        exit 1
        ;;
esac