const navLinks = document.querySelectorAll('.nav-list li a');
const hamLinks = document.querySelectorAll('.ham-menu-nav-list li a');

const aboutImage = document.querySelector('.about-image');
const aboutheading = document.querySelector('.about h2');
const aboutsection = document.querySelector('.about');
const cta = document.querySelector('.cta');

const testimonyImage1 = document.querySelector('.testimony .author .img1');
const testimonyImage2 = document.querySelector('.testimony .author .img2');
const testimonyImage3 = document.querySelector('.testimony .author .img3');
const testimonyImage4 = document.querySelector('.testimony .author .img4');

const container = document.querySelector('.container-root');
const heroImage = document.querySelector('.hero .hero-image');
const typingEffectContainer = document.querySelector('.hero-text h1 span');
const form = document.getElementById('contact-form');

const hamOffIcon = document.querySelector('.ham-off-icon');
const hamIcon = document.querySelector('.ham-icon');
const hamMenu = document.querySelector('.ham-menu');

const project1imagecontainer = document.querySelector('.project-images .images .image');
const projectImagePlaceholder1 = document.querySelector('.place-holder-animation1');
const spancontainer1 = document.querySelector('.span-container');
const project1nextbtn = document.getElementById('next');
const project1prevbtn = document.getElementById('prev');

const project2imagecontainer = document.querySelector('.project-images .images .image2');
const projectImagePlaceholder2 = document.querySelector('.place-holder-animation2');
const spancontainer2 = document.querySelector('.span-container2');
const project2nextbtn = document.getElementById('next2');
const project2prevbtn = document.getElementById('prev2');

const themeIcon = document.querySelector('.theme-icon');
const themeSun = document.querySelector('.theme-icon img');
const themeMoon = document.querySelector('.theme-icon svg');




/* function mouseOverHeroImage()
{
   if (document.body.classList.contains('dark-theme'))
   {
      heroImage.innerHTML = '<img src="images/hero-light.jpg"/>';
   }
   else
   {
      heroImage.innerHTML = '<img src="images/hero-dark.jpg"/>';
   }
}

function mouseOutHeroImage()
{
   if (document.body.classList.contains('dark-theme'))
   {
      heroImage.innerHTML = '<img src="images/hero-dark.jpg"/>';
   }
   else
   {
      heroImage.innerHTML = '<img src="images/hero-light.jpg"/>';
   }
} */
const header = document.querySelector('.nav-list li a');

themeMoon.onclick = () =>
{
   document.body.classList.remove('dark-theme');
   themeSun.classList.toggle('live');
   themeMoon.classList.toggle('live');
   heroImage.innerHTML = '<img src="images/hero-light.jpg"/>';
   aboutImage.innerHTML = '<img src="images/about-light.jpg"/>';
   // aboutheading.style.backgroundImage = 'url(images/hero-light.jpg)';
   cta.style.backgroundImage = 'linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)),url(images/hero-light.jpg)';
   testimonyImage1.innerHTML = '<img src="images/hero-light.jpg"/>';
   testimonyImage2.innerHTML = '<img src="images/hero-light.jpg"/>';
   testimonyImage3.innerHTML = '<img src="images/hero-light.jpg"/>';
   testimonyImage4.innerHTML = '<img src="images/hero-light.jpg"/>';
}


themeSun.onclick = () =>
{
   // hero.classList.add('dark-theme');
   // header.classList.add('dark-theme');
   document.body.classList.add('dark-theme');
   themeSun.classList.toggle('live');
   themeMoon.classList.toggle('live');
   heroImage.innerHTML = '<img src="images/hero-dark.jpg"/>';
   aboutImage.innerHTML = '<img src="images/about-dark.jpg"/>';
   // aboutheading.style.backgroundImage = 'url(images/hero-dark.jpg)';
   cta.style.backgroundImage = 'linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)),url(images/hero-dark.jpg)';
   testimonyImage1.innerHTML = '<img src="images/hero-dark.jpg"/>';
   testimonyImage2.innerHTML = '<img src="images/hero-dark.jpg"/>';
   testimonyImage3.innerHTML = '<img src="images/hero-dark.jpg"/>';
   testimonyImage4.innerHTML = '<img src="images/hero-dark.jpg"/>';
}

hamIcon.onclick = function()
{
   hamMenu.classList.add('on');
};

hamOffIcon.onclick = function()
{
   hamMenu.classList.remove('on');
};



const screenShotsProject1 = 
[
   'images/shot1.png', 'images/shot2.png'
]; let i = 0;

screenShotsProject1.forEach(() =>
{
   let spanelt = document.createElement('span');
   spanelt.classList.add('image-spanelt');
   spancontainer1.append(spanelt);
})



let dotelts1 = document.querySelectorAll('.arrow-nav .span-container .image-spanelt');
let dots1 = [...dotelts1];

let l = 0;

function renderImages()
{
   dots1.forEach(dot => {
      dot.style.background = 'hsl(0, 0%, 50%)';
      dot.style.width = '15px';
      dot.style.height = '15px';
   });
   project1imagecontainer.innerHTML = `<img src="${screenShotsProject1[i]}" alt="screen shot 1">`;
   dots1[l].style.background = 'var(--accent)';
   dots1[l].style.width = 'var(--width-icon)';
   dots1[l].style.height = 'var(--width-icon)';
   
   project1nextbtn.onclick = function()
{
   i = (i + 1) % screenShotsProject1.length;
   l = (l + 1) % screenShotsProject1.length;
   renderImages();
}

project1prevbtn.onclick = function()
{
   i = ((i - 1) + screenShotsProject1.length) % screenShotsProject1.length;
   l = ((l - 1) + screenShotsProject1.length) % screenShotsProject1.length;
   renderImages()
}
}; 
project1nextbtn.onclick = renderImages;
project1prevbtn.onclick = renderImages;







function imageSwitcher1()
{
   projectImagePlaceholder1.innerHTML = `<img src="${screenShotsProject1[i]}" alt="screen shot 1">`; 
   i = (i + 1) % screenShotsProject1.length;
}; setInterval(imageSwitcher1, 5000);

function imageSwitcher2()
{
   projectImagePlaceholder2.innerHTML = `<img src="${screenShotsProject1[j]}" alt="screen shot 1">`; 
   j = (j + 1) % screenShotsProject1.length;
}; setInterval(imageSwitcher2, 5000);

const screenShotsProject2 = 
[
   'images/shot1.png', 'images/shot2.png'
]; let j = 0;

screenShotsProject2.forEach(() =>
{
   let spanelt = document.createElement('span');
   spanelt.classList.add('image-spanelt');
   spancontainer2.append(spanelt);
});

let dotelts2 = document.querySelectorAll('.arrow-nav .span-container2 .image-spanelt');
let dots2 = [...dotelts2];

let m = 0;

function renderImgs()
{
   dots2.forEach(dot => {
      dot.style.background = 'hsl(0, 0%, 50%)';
      dot.style.width = '15px';
      dot.style.height = '15px';
   });
   project2imagecontainer.innerHTML = `<img src="${screenShotsProject2[j]}" alt="screen shot 1">`;
   dots2[m].style.background = 'var(--accent)';
   dots2[m].style.width = 'var(--width-icon)';
   dots2[m].style.height = 'var(--width-icon)';
   
   project2nextbtn.onclick = function()
{
   j = (j + 1) % screenShotsProject2.length;
   m = (m + 1) % screenShotsProject2.length;
   renderImgs();
}

project2prevbtn.onclick = function()
{
   j = ((j - 1) + screenShotsProject2.length) % screenShotsProject2.length;
   m = ((m - 1) + screenShotsProject2.length) % screenShotsProject2.length;
   renderImgs()
}
};
project2nextbtn.onclick = renderImgs;
project2prevbtn.onclick = renderImgs;

/* FORM LOGIC */
form.addEventListener('submit', async (e) =>
{
   e.preventDefault();

   const formData = new FormData(e.target);

   const data = { name: formData.get('name'),
                  email: formData.get('email'),
                  phone: formData.get('phone'),
                  subject: formData.get('subject'),
                  message: formData.get('message'),
                 };

   const res = await fetch('http://localhost:3000/contact',
                          {
                            method: 'POST',
                            headers: {'Content-Type': 'application/json'},
                            body: JSON.stringify(data),
                           }
                           );

   const result = await res.json();
   alert(result.message);
   form.reset();
});

/* TYPING EFFECT LOGIC */

const careers = ['Developer', 'Designer'];

let careerIndex = 0;
let charIndex = 0;

function typeEffect() {
  if (charIndex < careers[careerIndex].length) {
    typingEffectContainer.innerHTML += careers[careerIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 150); // typing speed
  } else {
    setTimeout(eraseEffect, 1000); // pause before deleting
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    typingEffectContainer.innerHTML = careers[careerIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseEffect, 100); // deleting speed
  } else {
    careerIndex++;
    if (careerIndex >= careers.length) {
      careerIndex = 0; // loop back to start
    }
    setTimeout(typeEffect, 200);
  }
}; typeEffect();


/* ACTIVE NAV LINK CHANGING LOGIC */
navLinks.forEach(link =>
{
   link.addEventListener('click', (e) =>
   {
      navLinks.forEach(link => {link.classList.remove('section-in-view')});
      e.target.classList.add('section-in-view')
   })
}
)

hamLinks.forEach(link =>
{
   link.addEventListener('click', (e) =>
   {
      hamLinks.forEach(link => {link.classList.remove('section-in-view')});
      e.target.classList.add('section-in-view')
   })
}
) 




let lastScrollY = window.scrollY;
let scrollingDown = true;
window.addEventListener('scroll', ()=>{
   scrollingDown = window.scrollY > lastScrollY;
   lastScrollY = window.scrollY;
})

const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(entries => {
   entries.forEach(entry => {
      if (!scrollingDown){return}
      if (entry.isIntersecting) {
         entry.target.classList.add('into-view')}
         else{
            entry.target.classList.remove('into-view');
            entry.target.style.opacity = '1';
         }
   })
}); reveals.forEach(reveal => observer.observe(reveal));
/* 
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(entries => {
   entries.forEach(entry => {
      if (entry.isIntersecting) {
         entry.target.classList.add('into-view');
      }else{
         entry.target.classList.remove('into-view');
      }
   })
});

reveals.forEach(reveal => observer.observe(reveal));
*/


