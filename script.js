
const password = "2562006";
function checkPassword(){
    const input = document.getElementById("passwordInput").value;
    if(input === password){
        document.getElementById("loginScreen").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
        startCountdown();
        showMessage();
    } else {
        document.getElementById("loginMessage").innerText = "الباسورد غلط! حاول تاني.";
    }
}

// العد التنازلي
function startCountdown(){
    const countDownDate = new Date("Mar 11, 2025 00:00:00").getTime();
    const countdownElem = document.getElementById("countdown");
    setInterval(() => {
        const now = new Date().getTime();
        const distance = countDownDate - now;
        const days = Math.floor(distance / (1000*60*60*24));
        const hours = Math.floor((distance % (1000*60*60*24))/(1000*60*60));
        const minutes = Math.floor((distance % (1000*60*60))/(1000*60));
        const seconds = Math.floor((distance % (1000*60))/1000);
        countdownElem.innerText = `متبقي: ${days} يوم ${hours} ساعة ${minutes} دقيقة ${seconds} ثانية`;
    }, 1000);
}

// ظهور الرسالة تدريجي
const message = `من يوم ما دخلتي حياتي
وأنا حسيت إن الدنيا بقت أهدى وأجمل 🥹♥️♥️

فاكرة يا روحي أول مرة اتكلمنا؟
فاكرة أول ضحكة ضحكناها سوا؟
أول هزار؟
وأول مرة أحس إن في حد شبه قلبي كده بجد؟

أنا بحبك أوي 🌍♥️♥️♥️

في أيام كتير عدّت على حبنا،
بس كل يوم وانتي موجودة فيه كان أحلى من اللي قبله،
والله حتى في أسوأ الظروف،
كل حاجة بتهون عليّ بس لما أسمع صوتك 🙈♥️♥️

انتي حياتي،
والأمان،
والراحة،
والبيت.

انتي الحاجة اللي بفضل أدعي ربنا عليها
إنها ما تضيعش مني أبدًا.

بحبك أوي…
بحبك حب كبير، حب مش محتاج كلام، محتاجك انتي وبس.

ربنا يديمك ليا،
ويخليكي ليا,
وأفضل دايمًا سبب ابتسامتك,
والضحكة اللي في وشك
والنور اللي في عيونك اللي بتلمع من الفرحة 🌚♥️♥️♥️

I love you so much ya banotiiii 😍♥️♥️♥️
`;

function showMessage(){
    const paragraphs = message.split('\n\n');
    const container = document.getElementById("loveMessage");
    paragraphs.forEach((para, index) => {
        setTimeout(()=>{
            const p = document.createElement('p');
            p.textContent = para;
            p.classList.add('fade-in');
            container.appendChild(p);
        }, index*2000);
    });
}
