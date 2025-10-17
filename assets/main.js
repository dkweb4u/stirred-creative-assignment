// menu icon
if (document.querySelector('.menu-icon')) {
    let menuicon = document.querySelector('.menu-icon');
    menuicon.addEventListener('click', () => {
        menuicon.classList.toggle('active');
        if (document.querySelector('header .header-box nav')) {
            let navbar = document.querySelector('header .header-box nav');
            navbar.classList.toggle('active');
            if (navbar.classList.contains('active')) {
                navbar.style.maxHeight = navbar.querySelector('ul').offsetHeight + 'px';
            }
            else {
                navbar.style.maxHeight = '0px';
            }
        }

    });
}

let body = document.querySelector('.content-body');
document.addEventListener('DOMContentLoaded',()=>{
    let gap = 25;
    if(document.querySelector('header')){
     body.style.paddingTop = document.querySelector('header').offsetHeight + gap + 'px';
    }
    if(document.querySelector('footer')){
        body.style.paddingBottom = document.querySelector('footer').offsetHeight + gap + 'px';
    }
     body.style.minHeight = window.innerHeight + 'px';


});