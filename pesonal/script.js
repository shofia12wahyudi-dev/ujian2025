var typed = new Typed(".text",{
	strings:["Frontend Developer" , "Web Developer"],
	typeSpeed: 100,
	backSpeed: 100,
	backDelay: 1000,
	loop: true
});

const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');

navbarToggle.addEventListener('click' , () => {
	navbarToggle.classList.toggle('active');
	navbarMenu.classList.toggle('active');
})