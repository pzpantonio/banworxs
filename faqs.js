const questions = document.querySelectorAll(".faq-question");

questions.forEach((question) => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;
    const icon = question.querySelector(".icon");

    if (answer.style.display === "block") {
      answer.style.display = "none";
      icon.classList.remove("active");
    } else {
      // Close other answers
      document.querySelectorAll(".faq-answer").forEach((a) => a.style.display = "none");
      document.querySelectorAll(".icon").forEach((i) => i.classList.remove("active"));

      answer.style.display = "block";
      icon.classList.add("active");
    }
  });
});