const panels=document.querySelectorAll('.panel');


panels.forEach(attachClickHandler);

function attachClickHandler(panel){
    panel.addEventListener('click', onPanelClick);
}
function onPanelClick(event){
    removeActiveClasses();
    event.currentTarget.classList.add("active");
}

function removeActiveClasses(){
    panels.forEach(removeActivefromPanel);

}
function removeActivefromPanel(panel){
    panel.classList.remove('active');
}
