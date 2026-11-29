function showAlert() {
    const ispersian = document.body.classList.contains('rtl')
    if(ispersian) {
        alert("به سایت کتاب هاون خوش آمدید");
    } else {
        alert("Welcome to Book Haven!");
    }
}




const hamburger = document.getElementById('hamburger-btn');
const navLinks = document.getElementById('nav-Links');


hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});




const langToggleBtn = document.getElementById('lang-toggle');
let ispersian = false;

langToggleBtn.addEventListener('click', () => {
    ispersian = !ispersian;


    const htmlTag = document.getElementById('main-html');
    if (ispersian) {
        document.body.classList.add('rtl');
        htmlTag.setAttribute('dir','rtl');
        htmlTag.setAttribute('lang','fa');
    } else {
        document.body.classList.remove('rtl');
        htmlTag.setAttribute('dir','ltr');
        htmlTag.setAttribute('lang','en')
    }


    const elementsToTranslate = document.querySelectorAll('[data-en][data-fa]');

    elementsToTranslate.forEach(Element => {
        if(ispersian){
            Element.innerText = elementsToTranslate.getAttribute('data-fa');
        }else{
            Element.innerText = elementsToTranslate.getAttribute('data-en');
        }
    });
});





