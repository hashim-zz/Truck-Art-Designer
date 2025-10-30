const galleryImages = document.querySelectorAll('.gallery-img');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');

galleryImages.forEach(img => {
  img.addEventListener('click', () => {
    modalImage.src = img.src;
    modalCaption.textContent = img.dataset.caption;
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const filterButtons = document.querySelectorAll('[data-filter]');
  const galleryItems = document.querySelectorAll('.gallery-col');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));

      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');

        if (filterValue === 'all' || category === filterValue) {
          item.style.display = 'block';
          item.classList.add('animate__fadeInUp');
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
});