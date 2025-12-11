const fs = require('fs');
const path = require('path');

// Archivos que queremos excluir de la actualización
const EXCLUDED_FILES = ['base.html'];

// Función para obtener el título de la página desde el contenido
function getPageTitle(content) {
    const titleMatch = content.match(/<title>(.*?)<\/title>/i);
    return titleMatch ? titleMatch[1].replace('Café de Especialidad - ', '') : '';
}

// Función para obtener el contenido principal de la página
function getMainContent(content) {
    const mainMatch = content.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    return mainMatch ? mainMatch[1].trim() : '';
}

// Función para actualizar un archivo HTML
function updateHtmlFile(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Obtener el título y contenido principal
    const pageTitle = getPageTitle(content);
    const mainContent = getMainContent(content);
    
    if (!pageTitle || !mainContent) {
        console.log(`No se pudo procesar ${filePath} - Formato no reconocido`);
        return;
    }
    
    // Crear el nuevo contenido
    const newContent = `{% extends "base.html" %}

{% block title %}${pageTitle}{% endblock %}

{% block content %}
${mainContent}
{% endblock %}`;
    
    // Guardar el nuevo contenido
    fs.writeFileSync(filePath, newContent);
    console.log(`Actualizado: ${filePath}`);
}

// Función principal
function main() {
    const directory = __dirname;
    
    // Leer todos los archivos HTML en el directorio
    fs.readdir(directory, (err, files) => {
        if (err) {
            console.error('Error al leer el directorio:', err);
            return;
        }
        
        const htmlFiles = files.filter(file => 
            file.endsWith('.html') && 
            !EXCLUDED_FILES.includes(file) &&
            file !== 'index.html' // No actualizamos el index.html manualmente
        );
        
        console.log(`Procesando ${htmlFiles.length} archivos HTML...`);
        
        htmlFiles.forEach(file => {
            const filePath = path.join(directory, file);
            updateHtmlFile(filePath);
        });
        
        console.log('¡Proceso completado!');
    });
}

// Ejecutar el script
main();
