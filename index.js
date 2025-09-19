document.addEventListener('DOMContentLoaded', () => {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    tooltipTriggerList.forEach(el => new bootstrap.Tooltip(el))
  })

  document.getElementById("formContato").addEventListener("submit", function(event){
    event.preventDefault(); 
    document.getElementById("alertSucesso").classList.remove("d-none"); 
    this.reset(); 
  });
  