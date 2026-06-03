// Change header color when scrolling
window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Show only selected section
function showContent(sectionId) {
  const sections = document.querySelectorAll('section');
  sections.forEach(sec => sec.style.display = 'none');
  const target = document.getElementById(sectionId);
  if (target) target.style.display = 'block';
}

// Enter site from welcome
function enterSite() {
  document.getElementById('welcome').style.display = 'none';
  document.getElementById('main-content').style.display = 'block';
  showContent('intro');
}