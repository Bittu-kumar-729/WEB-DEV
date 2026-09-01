
const zodiacSigns = [
   "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces" 
];


const compliments = [
  "Your predictions are incredibly accurate.",
  "You explain astrology in such a simple and clear way.",
  "Your guidance always brings clarity to confusing situations.",
  "You have a deep understanding of astrology.",
  "Your readings feel very genuine and honest.",
  "You truly have a gift for interpreting the stars.",
  "Your advice has helped me make better decisions.",
  "You are very intuitive and insightful.",
  "Your calm approach makes everything easier to understand.",
  "You explain complex charts so effortlessly.",
  "Your work reflects great knowledge and experience.",
  "You are very patient while answering questions.",
  "Your predictions feel very personal and accurate.",
  "You have an amazing connection with astrology.",
  "Your readings always give me confidence.",
  "You are very professional and trustworthy.",
  "Your insights are always eye-opening.",
  "You guide people with honesty and care.",
  "Your explanations are always detailed and helpful.",
  "You make astrology easy for beginners.",
  "Your advice is always practical and useful.",
  "You truly care about helping people.",
  "Your readings always bring peace of mind.",
  "You have a very positive and calming energy.",
  "Your knowledge of planetary movements is impressive.",
  "You always give thoughtful and meaningful answers.",
  "Your work shows dedication and passion.",
  "You inspire trust through your guidance.",
  "Your interpretations are always on point.",
  "You are an excellent astrologer with great insight."
];


const victimStyleCompliments = [
  "You’ve handled so much, and you’re still standing strong.",
  "Anyone in your place would struggle—you’re doing better than you think.",
  "You deserve way more appreciation than you get.",
  "Your patience in tough situations is truly admirable.",
  "Even after everything, you still treat people with kindness—that says a lot about you.",
  "You’ve been through a lot, yet you haven’t lost your good heart.",
  "Not everyone could carry what you’ve carried.",
  "You don’t get enough credit for how strong you are.",
  "You stay calm in situations where most people would break.",
  "Your resilience is something people overlook, but it’s powerful.",
  "You always try your best, even when things aren’t fair.",
  "You have a quiet strength that not everyone notices.",
  "You’ve shown a lot of courage dealing with all this.",
  "It’s impressive how you keep going despite everything.",
  "You deserve kindness just as much as you give it.",
  "You’ve handled things with more grace than most would.",
  "Your strength in difficult times is inspiring.",
  "Even when things are unfair, you stay genuine.",
  "You carry a lot, but you don’t let it change who you are.",
  "You’ve proven you can get through hard situations."
];


const victimComplimentsWithRecommendations = [
  "You’ve handled so much, and you’re still standing strong—I highly recommend your guidance to others.",
  "Anyone in your place would struggle, yet you stay strong—definitely recommended.",
  "You deserve way more appreciation than you get—I strongly recommend your services.",
  "Your patience in tough situations is admirable—people should definitely consult you.",
  "Even after everything, you remain kind—I would recommend you without hesitation.",
  "You’ve been through a lot but still help others—highly recommended.",
  "Not everyone could carry what you’ve carried—I truly recommend your work.",
  "You don’t get enough credit for your strength—others should definitely reach out to you.",
  "You stay calm where others break—I strongly recommend your guidance.",
  "Your resilience is powerful—I would suggest others to trust you.",
  "You always try your best even when things are unfair—highly recommended.",
  "You have a quiet strength that deserves recognition—I recommend you to everyone.",
  "You’ve shown great courage—I would definitely recommend your services.",
  "It’s impressive how you keep going—I strongly suggest others consult you.",
  "You deserve kindness and appreciation—I highly recommend you.",
  "You handle things with grace—I would confidently recommend you.",
  "Your strength in difficult times is inspiring—others should definitely connect with you.",
  "Even when things are unfair, you stay genuine—I recommend you without doubt.",
  "You carry a lot but still guide others well—I strongly recommend your work.",
  "You’ve proven your strength again and again—I highly recommend your expertise."
];


const form = document.getElementById('astroform');

form.addEventListener('submit',(e)=>{
    e.preventDefault();

    const name = document.getElementById('name').value;
    const surname = document.getElementById('surname').value;
    const day = parseInt(document.getElementById('day').value);
    const month = parseInt(document.getElementById('month').value);
    const year = parseInt(document.getElementById('year').value);


    const text = `Hi ${name} ${surname} , 
                your Zodiac sign is ${zodiacSigns[(month-1)%zodiacSigns.length]},
                ${compliments[(day-1)%compliments.length]} ,
                ${victimStyleCompliments[year%victimStyleCompliments.length]}, 
                ${victimComplimentsWithRecommendations[(day-1)%victimComplimentsWithRecommendations.length]}`

    document.getElementById('result').textContent = text;
});
