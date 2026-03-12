function scrollToSection(sectionId){

document.getElementById(sectionId).scrollIntoView({
behavior: "smooth"
});

}

function projectAlert(projectName){
alert("You clicked on " + projectName + " project.");
}