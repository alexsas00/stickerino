// Use two original MascotArt poses from the iOS app; no animation runs unless requested.
const mat = document.querySelector('.mat');
const button = mat.querySelector('button');
const picture = mat.querySelector('.alt');
const enable = () => {
  button.hidden = false;
  button.addEventListener('click', () => {
    const active = mat.classList.toggle('hello');
    button.setAttribute('aria-pressed', String(active));
  });
};
if (picture.complete && picture.naturalWidth) enable();
else picture.addEventListener('load', enable, {once:true});
