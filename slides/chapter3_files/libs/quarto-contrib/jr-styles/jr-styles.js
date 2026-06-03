document.addEventListener("revealready", function() {
  document.querySelectorAll('.jr-footer')
    .forEach(function(footer) {
      const link = document.createElement('a');
      link.setAttribute('href', 'https://jumpingrivers.com');
      link.setAttribute('target', '_blank');
      link.textContent = 'jumpingrivers.com';
      footer.appendChild(link);
    });
});