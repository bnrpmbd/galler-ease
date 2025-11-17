import './style.css';
import { galleryData } from './data/galleryData.js';
import { renderGallery } from './components/Gallery.js';

/**
 * Main Application Entry Point
 * NIM: 21060123140160
 * Tugas 3 - Gallery Grid Responsive & Hover Effects
 */

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 Gallery App Initialized');
  console.log(`📊 Total Images: ${galleryData.length}`);
  
  // Get gallery container
  const galleryContainer = document.getElementById('gallery');
  
  if (!galleryContainer) {
    console.error('❌ Gallery container not found!');
    return;
  }
  
  // Render gallery
  renderGallery(galleryContainer, galleryData);
  
  console.log('✅ Gallery rendered successfully!');
  
  // Add fade-in animation
  setTimeout(() => {
    galleryContainer.classList.add('opacity-100');
  }, 100);
});

// Log info
console.log(`
╔═══════════════════════════════════════╗
║   Gallery Grid Responsive             ║
║   Tugas 3 - Pemrograman Web          ║
║   NIM: 21060123140160                ║
║   Tech Stack:                         ║
║   • Vite                             ║
║   • Tailwind CSS                     ║
║   • ES Modules                       ║
╚═══════════════════════════════════════╝
`);

