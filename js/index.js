var AllSections = document.querySelectorAll("section");
var AllLinkes = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  scrollSpy();
});

scrollSpy();

function scrollSpy() {
  let current = "";
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (window.scrollY >= sectionTop - 150) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

if (localStorage.getItem("mode")) {
  if (localStorage.getItem("mode") == "dark") {
    document.querySelector("html").classList.add("dark");
  } else {
    document.querySelector("html").classList.remove("dark");
  }
} else {
  localStorage.setItem("mode", "dark");
}

document
  .getElementById("theme-toggle-button")
  .addEventListener("click", function () {
    document.querySelector("html").classList.toggle("dark");

    if (localStorage.getItem("mode") == "dark") {
      localStorage.setItem("mode", "light");
    } else {
      localStorage.setItem("mode", "dark");
    }
  });

document
  .getElementById("settings-toggle")
  .addEventListener("click", function () {
    document
      .getElementById("settings-sidebar")
      .classList.toggle("translate-x-full");
    document.getElementById("settings-toggle").classList.toggle("show");
  });



  
var AllFontsBtn = document.querySelectorAll(".myFonts button");

if (localStorage.getItem("font")){
    var fontLocal = localStorage.getItem("font");
    
    document.body.classList.remove("font-alexandria", "font-cairo", "font-tajawal");
    
    if (fontLocal == "alexandria") {
        document.body.classList.add("font-alexandria");
    } else if (fontLocal == "cairo") {
        document.body.classList.add("font-cairo");
    } else if (fontLocal == "tajawal") {
        document.body.classList.add("font-tajawal");
    }
    
    for (let i = 0; i < AllFontsBtn.length; i++) {
        if (AllFontsBtn[i].getAttribute("data-font") == fontLocal) {
            AllFontsBtn[i].classList.add("active");
        } else {
            AllFontsBtn[i].classList.remove("active");
        }
    }
}
for (let i = 0; i < AllFontsBtn.length; i++) {

  AllFontsBtn[i].addEventListener("click", function () {

   
    for (let x = 0; x < AllFontsBtn.length; x++) {

      AllFontsBtn[x].classList.remove("active");

    }
   AllFontsBtn[i].classList.add("active");

   localStorage.setItem("font",AllFontsBtn[i].getAttribute("data-font"))


   if (AllFontsBtn[i].getAttribute("data-font")=="alexandria"){

    document.body.classList.add("font-alexandria")
        document.body.classList.remove("font-cairo")
        document.body.classList.remove("font-tajawal")
        
   }

   else if(AllFontsBtn[i].getAttribute("data-font")=="cairo"){

 document.body.classList.add("font-cairo")
  document.body.classList.remove("font-alexandria")
document.body.classList.remove("font-tajawal")
   }

   else if (AllFontsBtn[i].getAttribute("data-font")=="tajawal"){

    document.body.classList.add("font-tajawal")
    document.body.classList.remove("font-alexandria")
    document.body.classList.remove("font-cairo")
   }

  });
}




var AllfiltersBtn =document.querySelectorAll("#portfolio-filters button");


for (let i = 0; i < AllfiltersBtn.length; i++) {

  AllfiltersBtn[i].addEventListener("click",function(){

    var allCardsPortf=document.querySelectorAll(".portfolio-item");

        var category=AllfiltersBtn[i].getAttribute("data-filter");


    for (let x = 0; x < AllfiltersBtn.length; x++) {

      AllfiltersBtn[x].classList.remove("active","bg-linear-to-r","from-primary","to-secondary");
    }
    AllfiltersBtn[i].classList.add("active","bg-linear-to-r","from-primary","to-secondary");

    for (let j = 0; j < allCardsPortf.length; j++) {
      allCardsPortf[j].style.transition = "all 0.4s ease-in-out";
    }

    for (let j = 0; j < allCardsPortf.length; j++) {
      var cardCategory = allCardsPortf[j].getAttribute("data-category");
      
      if (category == "all" || cardCategory == category) {
        allCardsPortf[j].style.display = "block";
        allCardsPortf[j].style.opacity = "0";
        allCardsPortf[j].style.transform = "scale(0.8) translateY(20px)";
        
        setTimeout(function() {
          allCardsPortf[j].style.opacity = "1";
          allCardsPortf[j].style.transform = "scale(1) translateY(0)";
        }, 50);
      } else {
        allCardsPortf[j].style.opacity = "0";
        allCardsPortf[j].style.transform = "scale(0.8) translateY(-20px)";
        
        setTimeout(function() {
          allCardsPortf[j].style.display = "none";
        }, 400);
      }
    }

  })  



setTimeout(function(){
    


},400)
}


var width =document.querySelector(".testimonial-card").offsetWidth;

console.log(width);
var index =0


document.getElementById("next-testimonial").addEventListener("click", function () {
  index++
  if (index==4){
  index=0

}
   update()

})

function update(){
    document.getElementById("testimonials-carousel").style.transform=`translateX(${width*index}px`

}





document.getElementById("prev-testimonial").addEventListener("click", function () {
  index--
  if (index<0){
  index=3

}
   update()

})

function update(){
    document.getElementById("testimonials-carousel").style.transform=`translateX(${width*index}px`

}

var allIndecators =document.querySelectorAll(".carousel-indicator")
console.log(allIndecators);

for (let i = 0; i < allIndecators.length; i++) {

  allIndecators[i].addEventListener("click",function(){
    index=i
    update()
  })
  
}
function applyThemeColor(primary, secondary, accent) {
  document.documentElement.style.setProperty("--color-primary", primary);
  document.documentElement.style.setProperty("--color-secondary", secondary);
  document.documentElement.style.setProperty("--color-accent", accent);
}

function initColorButtons() {
  var AllColorBtns = document.querySelectorAll(".color-option");
  
  if (AllColorBtns.length === 0) {
    return; 
  }
  
  if (localStorage.getItem("themeColor")) {
    var savedColor = JSON.parse(localStorage.getItem("themeColor"));
    applyThemeColor(savedColor.primary, savedColor.secondary, savedColor.accent);
    
    for (let i = 0; i < AllColorBtns.length; i++) {
      var checkIcon = AllColorBtns[i].querySelector(".color-check-icon");
      if (AllColorBtns[i].getAttribute("data-color") == savedColor.color) {
        AllColorBtns[i].classList.remove("border-slate-300", "dark:border-slate-600");
        AllColorBtns[i].classList.add("border-4", "border-primary", "scale-110");
        if (checkIcon) {
          checkIcon.classList.remove("opacity-0");
          checkIcon.classList.add("opacity-100");
        }
      } else {
        AllColorBtns[i].classList.remove("border-4", "border-primary", "scale-110");
        AllColorBtns[i].classList.add("border-2", "border-slate-300", "dark:border-slate-600");
        if (checkIcon) {
          checkIcon.classList.add("opacity-0");
          checkIcon.classList.remove("opacity-100");
        }
      }
    }
  } else {
    for (let i = 0; i < AllColorBtns.length; i++) {
      if (AllColorBtns[i].getAttribute("data-color") == "indigo") {
        AllColorBtns[i].classList.remove("border-slate-300", "dark:border-slate-600");
        AllColorBtns[i].classList.add("border-4", "border-primary", "scale-110");
        var checkIcon = AllColorBtns[i].querySelector(".color-check-icon");
        if (checkIcon) {
          checkIcon.classList.remove("opacity-0");
          checkIcon.classList.add("opacity-100");
        }
      }
    }
  }
  
  for (let i = 0; i < AllColorBtns.length; i++) {
    AllColorBtns[i].addEventListener("click", function () {
      for (let x = 0; x < AllColorBtns.length; x++) {
        AllColorBtns[x].classList.remove("border-4", "border-primary", "scale-110");
        AllColorBtns[x].classList.add("border-3", "border-slate-300", "dark:border-slate-600");
        var checkIcon = AllColorBtns[x].querySelector(".color-check-icon");
        if (checkIcon) {
          checkIcon.classList.add("opacity-0");
          checkIcon.classList.remove("opacity-100");
        }
      }
      
      AllColorBtns[i].classList.remove("border-slate-300", "dark:border-slate-600");
      AllColorBtns[i].classList.add("border-4", "border-primary", "scale-110");
      var currentCheckIcon = AllColorBtns[i].querySelector(".color-check-icon");
      if (currentCheckIcon) {
        currentCheckIcon.classList.remove("opacity-0");
        currentCheckIcon.classList.add("opacity-100");
      }
      
      var primaryColor = AllColorBtns[i].getAttribute("data-primary");
      var secondaryColor = AllColorBtns[i].getAttribute("data-secondary");
      var accentColor = AllColorBtns[i].getAttribute("data-accent");
      var colorName = AllColorBtns[i].getAttribute("data-color");
      
      applyThemeColor(primaryColor, secondaryColor, accentColor);
      
      localStorage.setItem("themeColor", JSON.stringify({
        color: colorName,
        primary: primaryColor,
        secondary: secondaryColor,
        accent: accentColor
      }));
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initColorButtons);
} else {
  initColorButtons();
}

document.getElementById("reset-settings").addEventListener("click", function () {
  document.body.classList.remove("font-alexandria", "font-cairo", "font-tajawal");
  document.body.classList.add("font-tajawal");
  
  var AllFontsBtn = document.querySelectorAll(".myFonts button");
  for (let i = 0; i < AllFontsBtn.length; i++) {
    AllFontsBtn[i].classList.remove("active");
    if (AllFontsBtn[i].getAttribute("data-font") == "tajawal") {
      AllFontsBtn[i].classList.add("active");
    }
  }
  
  localStorage.setItem("font", "tajawal");
  

  var defaultPrimary = "#6366f1";
  var defaultSecondary = "#8b5cf6";
  var defaultAccent = "#a855f7";
  
  applyThemeColor(defaultPrimary, defaultSecondary, defaultAccent);
  
  var AllColorBtns = document.querySelectorAll(".color-option");
  for (let i = 0; i < AllColorBtns.length; i++) {
    var checkIcon = AllColorBtns[i].querySelector(".color-check-icon");
    
    AllColorBtns[i].classList.remove("border-4", "border-primary", "scale-110");
    AllColorBtns[i].classList.add("border-2", "border-slate-300", "dark:border-slate-600");
    
    if (checkIcon) {
      checkIcon.classList.add("opacity-0");
      checkIcon.classList.remove("opacity-100");
    }
    
    if (AllColorBtns[i].getAttribute("data-color") == "indigo") {
      AllColorBtns[i].classList.remove("border-slate-300", "dark:border-slate-600");
      AllColorBtns[i].classList.add("border-4", "border-primary", "scale-110");
      if (checkIcon) {
        checkIcon.classList.remove("opacity-0");
        checkIcon.classList.add("opacity-100");
      }
    }
  }
  
  localStorage.setItem("themeColor", JSON.stringify({
    color: "indigo",
    primary: defaultPrimary,
    secondary: defaultSecondary,
    accent: defaultAccent
  }));
});


