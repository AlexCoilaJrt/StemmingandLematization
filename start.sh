#!/bin/bash

# Script para iniciar el sistema completo de análisis de texto
# Backend en Python + Frontend en React

echo "🚀 Iniciando Sistema de Análisis de Texto"
echo "========================================"

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Función para mostrar mensajes con color
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Verificar que estamos en el directorio correcto
if [ ! -f "app.py" ] || [ ! -f "package.json" ]; then
    print_error "No se encontraron los archivos del proyecto"
    print_error "Asegúrate de estar en el directorio correcto"
    exit 1
fi

print_success "Directorio del proyecto verificado"

# Verificar Python
if ! command -v python3 &> /dev/null; then
    print_error "Python3 no está instalado"
    exit 1
fi

print_success "Python3 detectado"

# Verificar Node.js
if ! command -v node &> /dev/null; then
    print_error "Node.js no está instalado"
    print_warning "Instala Node.js desde: https://nodejs.org/"
    exit 1
fi

print_success "Node.js detectado"

# Crear entorno virtual si no existe
if [ ! -d "venv" ]; then
    print_status "Creando entorno virtual de Python..."
    python3 -m venv venv
    print_success "Entorno virtual creado"
fi

# Activar entorno virtual
print_status "Activando entorno virtual..."
source venv/bin/activate
print_success "Entorno virtual activado"

# Instalar dependencias de Python
print_status "Instalando dependencias de Python..."
pip install -r requirements.txt
print_success "Dependencias de Python instaladas"

# Instalar dependencias de Node.js
print_status "Instalando dependencias de Node.js..."
npm install
print_success "Dependencias de Node.js instaladas"

# Crear carpeta de uploads
mkdir -p uploads
print_success "Carpeta de uploads creada"

print_success "Configuración completada"
echo ""
print_status "Iniciando servicios..."
echo ""

# Función para limpiar procesos al salir
cleanup() {
    print_warning "Deteniendo servicios..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    print_success "Servicios detenidos"
    exit 0
}

# Configurar trap para limpiar procesos
trap cleanup SIGINT SIGTERM

# Iniciar backend en background
print_status "Iniciando backend en http://localhost:5000..."
python app.py &
BACKEND_PID=$!

# Esperar un momento para que el backend inicie
sleep 3

# Verificar que el backend esté funcionando
if curl -s http://localhost:5000/api/health > /dev/null; then
    print_success "Backend iniciado correctamente"
else
    print_warning "Backend puede estar iniciándose..."
fi

# Iniciar frontend en background
print_status "Iniciando frontend en http://localhost:3000..."
npm start &
FRONTEND_PID=$!

# Esperar un momento para que el frontend inicie
sleep 5

print_success "Sistema iniciado correctamente"
echo ""
echo "🌐 URLs del sistema:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5000"
echo "   API Health: http://localhost:5000/api/health"
echo ""
echo "💡 Para detener el sistema, presiona Ctrl+C"
echo ""

# Esperar a que el usuario presione Ctrl+C
wait
