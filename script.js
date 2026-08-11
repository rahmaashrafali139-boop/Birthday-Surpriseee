  const openBtn = document.getElementById("openBtn");
const wishBtn = document.getElementById("wishBtn");
const music = document.getElementById("music");

const envelopePage = document.getElementById("envelopePage");
const surprisePage = document.getElementById("surprisePage");

const balloons = document.getElementById("balloons");
const hearts = document.getElementById("hearts");
const confetti = document.getElementById("confetti");
const fireworks = document.getElementById("fireworks");

// ==========================
// فتح الظرف
// ==========================

openBtn.addEventListener("click", () => {

    music.play();

    // أنيميشن اختفاء الظرف
    envelopePage.style.transition = "1s";
    envelopePage.style.opacity = "0";

    setTimeout(() => {

        envelopePage.style.display = "none";
        surprisePage.style.display = "block";

        createBalloons();
        createHearts();

    },1000);

});

// ==========================
// إنشاء البالونات
// ==========================

function createBalloons(){

    const colors=[
        "#ff4fa3",
        "#ff7676",
        "#ffd93d",
        "#6bcBff",
        "#9d4edd",
        "#7ed957",
        "#ff9f1c"
    ];

    for(let i=0;i<60;i++){

        const balloon=document.createElement("div");

        balloon.className="balloon";

        balloon.style.left=Math.random()*100+"vw";

        balloon.style.background=
        colors[Math.floor(Math.random()*colors.length)];

        balloon.style.animationDuration=
        (6+Math.random()*5)+"s";

        balloon.style.animationDelay=
        (Math.random()*3)+"s";

        balloons.appendChild(balloon);

    }

}

// ==========================
// قلوب متحركة
// ==========================

function createHearts(){

    setInterval(()=>{

        const heart=document.createElement("div");

        heart.className="floatingHeart";

        heart.innerHTML="💗";

        heart.style.left=Math.random()*100+"vw";

        heart.style.bottom="-50px";

        heart.style.fontSize=
        (20+Math.random()*25)+"px";

        hearts.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },6000);

    },350);

}

// ==========================
// زر الأمنية
// ==========================

wishBtn.addEventListener("click",()=>{

    makeConfetti();

    makeFireworks();

    setTimeout(()=>{

        alert("🎂 Happy Birthday Amirty 💖\n\nMay all your dreams come true! ✨");

    },800);

});

// ==========================
// الكونفيتي
// ==========================

function makeConfetti(){

    const colors=[
        "#ff4fa3",
        "#ffd93d",
        "#6bcBff",
        "#7ed957",
        "#9d4edd",
        "#ff7676"
    ];

    for(let i=0;i<250;i++){

        const piece=document.createElement("div");

        piece.className="confetti";

        piece.style.left=Math.random()*100+"vw";

        piece.style.background=
        colors[Math.floor(Math.random()*colors.length)];

        piece.style.animationDelay=
        Math.random()*2+"s";

        piece.style.transform=
        `rotate(${Math.random()*360}deg)`;

        confetti.appendChild(piece);

        setTimeout(()=>{

            piece.remove();

        },4000);

    }

}

// ==========================
// الألعاب النارية
// ==========================

function makeFireworks(){

    for(let i=0;i<20;i++){

        setTimeout(()=>{

            const fire=document.createElement("div");

            fire.className="firework";

            fire.innerHTML="🎆";

            fire.style.left=Math.random()*100+"vw";

            fire.style.top=Math.random()*70+"vh";

            fireworks.appendChild(fire);

            setTimeout(()=>{

                fire.remove();

            },1200);

        },i*250);

    }

}