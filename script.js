document.querySelectorAll('figure[data-image]').forEach((figure) => {
  const image = new Image();
  image.onload = () => {
    image.alt = figure.dataset.alt || 'Graphical summary';
    figure.querySelector('.image-placeholder')?.replaceWith(image);
  };
  image.src = figure.dataset.image;
});
