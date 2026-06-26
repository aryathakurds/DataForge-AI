document.addEventListener("DOMContentLoaded", () => {
  const typingWord = document.querySelector(".typing-word");

  if (!typingWord) {
    console.log("typing-word element not found");
    return;
  }

  const words = ["Clean", "Modify"];
  let wordIndex = 0;
  let letterIndex = words[wordIndex].length;
  let isDeleting = true;

  function animateTyping() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      letterIndex--;
      typingWord.textContent = currentWord.slice(0, letterIndex);

      if (letterIndex === 0) {
        isDeleting = false;
        wordIndex = wordIndex === 0 ? 1 : 0;
      }
    } else {
      const nextWord = words[wordIndex];
      letterIndex++;
      typingWord.textContent = nextWord.slice(0, letterIndex);

      if (letterIndex === nextWord.length) {
        isDeleting = true;
        setTimeout(animateTyping, 1200);
        return;
      }
    }

    setTimeout(animateTyping, isDeleting ? 70 : 100);
  }

  setTimeout(animateTyping, 1000);
});