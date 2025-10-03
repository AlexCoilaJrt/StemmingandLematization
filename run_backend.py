#!/usr/bin/env python3
"""
Script para ejecutar el backend del sistema de análisis de texto
"""

import os
import sys
import subprocess

def check_python_version():
    """Verifica que la versión de Python sea compatible"""
    if sys.version_info < (3, 8):
        print("❌ Error: Se requiere Python 3.8 o superior")
        print(f"Versión actual: {sys.version}")
        sys.exit(1)
    print(f"✅ Python {sys.version.split()[0]} detectado")

def check_dependencies():
    """Verifica que las dependencias estén instaladas"""
    try:
        import flask
        import pandas
        import nltk
        print("✅ Dependencias principales verificadas")
    except ImportError as e:
        print(f"❌ Error: Dependencia faltante: {e}")
        print("Ejecuta: pip install -r requirements.txt")
        sys.exit(1)

def download_nltk_data():
    """Descarga los datos necesarios de NLTK"""
    print("📥 Descargando recursos de NLTK...")
    try:
        import nltk
        nltk.download('punkt', quiet=True)
        nltk.download('wordnet', quiet=True)
        nltk.download('omw-1.4', quiet=True)
        print("✅ Recursos de NLTK descargados")
    except Exception as e:
        print(f"⚠️  Advertencia: Error al descargar recursos de NLTK: {e}")

def create_upload_folder():
    """Crea la carpeta de uploads si no existe"""
    upload_folder = 'uploads'
    if not os.path.exists(upload_folder):
        os.makedirs(upload_folder)
        print(f"✅ Carpeta '{upload_folder}' creada")
    else:
        print(f"✅ Carpeta '{upload_folder}' ya existe")

def run_backend():
    """Ejecuta el backend"""
    print("\n🚀 Iniciando backend...")
    print("📍 Backend disponible en: http://localhost:5000")
    print("📍 API Health Check: http://localhost:5000/api/health")
    print("\n💡 Para detener el servidor, presiona Ctrl+C")
    print("-" * 50)
    
    try:
        from app import app
        app.run(debug=True, host='0.0.0.0', port=5000)
    except KeyboardInterrupt:
        print("\n👋 Backend detenido")
    except Exception as e:
        print(f"❌ Error al iniciar el backend: {e}")
        sys.exit(1)

if __name__ == "__main__":
    print("🔧 Verificando configuración del backend...")
    print("-" * 50)
    
    check_python_version()
    check_dependencies()
    download_nltk_data()
    create_upload_folder()
    
    print("\n✅ Configuración completada")
    run_backend()
