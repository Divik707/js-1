const textarea = document.getElementById('textArea');
const countSpan = document.getElementById('count');

textarea.addEventListener('input', () => {
  countSpan.textContent = textarea.value.length;
});
