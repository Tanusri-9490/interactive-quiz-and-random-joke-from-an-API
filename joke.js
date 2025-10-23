// Wait until DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  const homeScreen = document.getElementById("home-screen");
  const jokeSection = document.getElementById("joke-section");
  const jokeText = document.getElementById("jokeText");
  const randomJokeBtn = document.getElementById("randomJokeBtn");
  const backHomeJoke = document.getElementById("backHomeJoke");
  const jokeBtn = document.getElementById("jokeBtn");

  // Make sure all elements exist
  if (!randomJokeBtn || !jokeSection || !homeScreen) {
    console.error("❌ Element not found! Check your HTML IDs.");
    return;
  }

  // ✅ When clicking “Random Joke” button
  randomJokeBtn.addEventListener("click", () => {
    homeScreen.classList.add("hidden");
    jokeSection.classList.remove("hidden");
  });

  // ✅ Back to home
  backHomeJoke.addEventListener("click", () => {
    jokeSection.classList.add("hidden");
    homeScreen.classList.remove("hidden");
  });

  // ✅ Get joke from API
  jokeBtn.addEventListener("click", async () => {
    jokeText.textContent = "Loading...";
    try {
      const res = await fetch("https://official-joke-api.appspot.com/random_joke");
      const data = await res.json();
      jokeText.textContent = `${data.setup} 😂 ${data.punchline}`;
    } catch (err) {
      jokeText.textContent = "⚠️ Failed to fetch joke.";
      console.error(err);
    }
  });
});
