const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    
    const filter = btn.getAttribute("data-filter");
    //remove active class from all buttons
    filterBtns.forEach((b) => b.classList.remove("active"));
//add ctive class to clicked btn
    btn.classList.add("active");

    //filter projects
    projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');

        if (category === filter){
            card.classList.remove('hidden');
        }else{
            card.classList.add('hidden');
        }
    });
  });
});
