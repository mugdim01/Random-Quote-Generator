const quoteText = document.getElementById('quote');
const quoteButton = document.getElementById('quoteBtn');


const quotes = [
    '“Your future self is already judging your today choices. Be kind, they are watching.”',
    '“A plan without action is just a very confident daydream.”',
    '“Some doors do not close. They just stop pretending to be open.”',
    '“You cannot reboot life, but you can update your habits.”',
    '“Even slow progress is still escaping where you used to be.”',
    '“Mistakes are just rough drafts of experience.”',
    '“Not every storm is here to destroy you. Some are just bad weather with timing issues.”',
    '“Comfort zones are cozy… like a couch that slowly eats your ambition.”',
    '“If confusion had a mascot, it would probably be your Monday morning brain.”',
    '“You do not need more time. You need fewer excuses wearing costumes as plans.”'
];

quoteButton.addEventListener('click', function() {
    generateQuote();
})

function generateQuote() {
    const randomQuote = Math.floor(Math.random() * quotes.length);
    const generatedQuote = quotes[randomQuote];
    quoteText.innerText = `${generatedQuote}`;
}

