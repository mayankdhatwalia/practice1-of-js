function updateCounter(textareaId, counterId) {
    const textarea = document.getElementById(textareaId);
    const counter = document.getElementById(counterId);
  
    textarea.addEventListener('input', function() {
      counter.textContent = textarea.value.length;
    });
    counter.textContent = textarea.value.length;
  }
  
  updateCounter('textarea1', 'count1');
  updateCounter('textarea2', 'count2');