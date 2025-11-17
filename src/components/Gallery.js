/**
 * Gallery Component
 * Membuat gallery item dengan hover effects menggunakan Tailwind CSS
 */

export function createGalleryItem(item) {
  const galleryItem = document.createElement('div');
  
  // Tailwind classes untuk hover effects:
  // - hover:brightness-110 (brightness effect)
  // - hover:scale-105 (scale effect)
  // - hover:shadow-2xl (shadow effect)
  galleryItem.className = `
    group
    relative
    overflow-hidden
    rounded-xl
    cursor-pointer
    transition-all
    duration-300
    ease-in-out
    hover:brightness-110
    hover:scale-105
    hover:shadow-2xl
    hover:shadow-purple-500/50
  `;
  
  galleryItem.innerHTML = `
    <!-- Image Container -->
    <div class="relative aspect-[4/3] overflow-hidden">
      <img 
        src="${item.imageUrl}" 
        alt="${item.title}"
        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        loading="lazy"
      />
      
      <!-- Overlay on Hover -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div class="absolute bottom-0 left-0 right-0 p-6 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
          <h3 class="text-white text-xl font-bold mb-2">${item.title}</h3>
          <p class="text-gray-300 text-sm mb-2">${item.description}</p>
          <span class="inline-block px-3 py-1 bg-purple-500 text-white text-xs rounded-full">
            ${item.category}
          </span>
        </div>
      </div>
    </div>
  `;
  
  return galleryItem;
}

/**
 * Render Gallery
 * Merender semua gallery items ke container
 */
export function renderGallery(container, data) {
  // Clear container
  container.innerHTML = '';
  
  // Create and append gallery items
  data.forEach(item => {
    const galleryItem = createGalleryItem(item);
    container.appendChild(galleryItem);
  });
  
  // Add loading animation
  container.classList.add('animate-fadeIn');
}
