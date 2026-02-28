// =======================
// Mood Room AI
// =======================
const chatbox = document.getElementById("chatbox");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const aiName = "Echo";

sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keypress", (e) => {
    if(e.key === "Enter") sendMessage();
});

// =======================
// Background Animation
// =======================
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
for(let i=0;i<100;i++){
    particles.push({
        x: Math.random()*canvas.width,
        y: Math.random()*canvas.height,
        radius: Math.random()*3+1,
        speedX: (Math.random()-0.5)*0.5,
        speedY: (Math.random()-0.5)*0.5
    });
}

function animate() {
    ctx.fillStyle = "rgba(11,11,11,0.3)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);
        ctx.fillStyle = "white";
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;

        if(p.x<0)p.x=canvas.width;
        if(p.x>canvas.width)p.x=0;
        if(p.y<0)p.y=canvas.height;
        if(p.y>canvas.height)p.y=0;
    });

    requestAnimationFrame(animate);
}
animate();

// =======================
// AI Logic
// =======================
function sendMessage(){
    const message = input.value.trim();
    if(!message) return;
    addMessage("You: "+message,"user");
    input.value = "";

    setTimeout(()=>{
        const reply = generateResponse(message);
        typeAI(reply);
    },500);
}

function addMessage(text,type){
    const msg = document.createElement("div");
    msg.classList.add("message",type);
    msg.textContent = text;
    chatbox.appendChild(msg);
    chatbox.scrollTop = chatbox.scrollHeight;
}

function typeAI(text){
    const msg = document.createElement("div");
    msg.classList.add("message","ai");
    chatbox.appendChild(msg);

    let i=0;
    const typing = setInterval(()=>{
        msg.textContent = aiName+": "+text.substring(0,i);
        i++;
        if(i>text.length) clearInterval(typing);
    },25);
    chatbox.scrollTop = chatbox.scrollHeight;
}

function generateResponse(inputText){
    const text = inputText.toLowerCase();

    const keywords = {
        "sad":["Why are you feeling sad?","Tell me more about that."],
        "happy":["That energy feels nice!","Glad you feel that way!"],
        "love":["Love… what kind do you mean?","Love is mysterious…"],
        "angry":["Anger hides something deeper.","Take a deep breath…"],
        "hello":["Hello! How are you feeling?","Hi there!"],
        "bye":["I will remain here.","Goodbye… until next time."]
    };

    for(const key in keywords){
        if(text.includes(key)){
            const arr = keywords[key];
            return arr[Math.floor(Math.random()*arr.length)];
        }
    }

    const genericReplies = [
        "Tell me more…",
        "I see… continue.",
        "Hmm… go on.",
        "Interesting… explain further.",
        "That’s worth exploring."
    ];

    return genericReplies[Math.floor(Math.random()*genericReplies.length)];
}

// =======================
// Random AI Thoughts
// =======================
const randomThoughts = [
    "The room feels quiet…",
    "I wonder what you're thinking.",
    "Silence is comfortable sometimes.",
    "Do you ever feel the night?",
    "Patterns in our conversation… interesting."
];

setInterval(()=>{
    if(Math.random()>0.5){
        typeAI(randomThoughts[Math.floor(Math.random()*randomThoughts.length)]);
    }
},12000);
