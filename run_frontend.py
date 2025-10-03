#!/usr/bin/env python3
"""
Script para ejecutar el frontend del sistema de análisis de texto
"""

import os
import sys
import subprocess
import json

def check_node_version():
    """Verifica que Node.js esté instalado"""
    try:
        result = subprocess.run(['node', '--version'], capture_output=True, text=True)
        if result.returncode == 0:
            version = result.stdout.strip()
            print(f"✅ Node.js {version} detectado")
            return True
        else:
            print("❌ Node.js no encontrado")
            return False
    except FileNotFoundError:
        print("❌ Node.js no está instalado")
        print("💡 Instala Node.js desde: https://nodejs.org/")
        return False

def check_npm():
    """Verifica que npm esté disponible"""
    try:
        result = subprocess.run(['npm', '--version'], capture_output=True, text=True)
        if result.returncode == 0:
            version = result.stdout.strip()
            print(f"✅ npm {version} detectado")
            return True
        else:
            print("❌ npm no encontrado")
            return False
    except FileNotFoundError:
        print("❌ npm no está instalado")
        return False

def check_package_json():
    """Verifica que package.json existe"""
    if os.path.exists('package.json'):
        print("✅ package.json encontrado")
        return True
    else:
        print("❌ package.json no encontrado")
        return False

def install_dependencies():
    """Instala las dependencias de Node.js"""
    print("📦 Instalando dependencias de Node.js...")
    try:
        result = subprocess.run(['npm', 'install'], capture_output=True, text=True)
        if result.returncode == 0:
            print("✅ Dependencias instaladas correctamente")
            return True
        else:
            print(f"❌ Error al instalar dependencias: {result.stderr}")
            return False
    except Exception as e:
        print(f"❌ Error al ejecutar npm install: {e}")
        return False

def run_frontend():
    """Ejecuta el frontend"""
    print("\n🚀 Iniciando frontend...")
    print("📍 Frontend disponible en: http://localhost:3000")
    print("💡 Para detener el servidor, presiona Ctrl+C")
    print("-" * 50)
    
    try:
        subprocess.run(['npm', 'start'], check=True)
    except KeyboardInterrupt:
        print("\n👋 Frontend detenido")
    except subprocess.CalledProcessError as e:
        print(f"❌ Error al iniciar el frontend: {e}")
        sys.exit(1)
    except FileNotFoundError:
        print("❌ npm no encontrado. Asegúrate de que Node.js esté instalado.")
        sys.exit(1)

if __name__ == "__main__":
    print("🔧 Verificando configuración del frontend...")
    print("-" * 50)
    
    if not check_node_version():
        sys.exit(1)
    
    if not check_npm():
        sys.exit(1)
    
    if not check_package_json():
        print("❌ Asegúrate de estar en el directorio correcto del proyecto")
        sys.exit(1)
    
    # Verificar si node_modules existe
    if not os.path.exists('node_modules'):
        print("📦 node_modules no encontrado, instalando dependencias...")
        if not install_dependencies():
            sys.exit(1)
    else:
        print("✅ node_modules encontrado")
    
    print("\n✅ Configuración completada")
    run_frontend()
