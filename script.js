const questions = document.querySelectorAll(".faq__question");

questions.forEach((question) => {
  question.addEventListener("click", () => {
    const expanded =
      question.getAttribute("aria-expanded") === "true";

    const answer = document.getElementById(
      question.getAttribute("aria-controls"),
    );

    question.setAttribute("aria-expanded", !expanded);

    answer.hidden = expanded;

    const icon = question.querySelector(".faq__icon");

    icon.src = expanded
      ? "assets/images/icon-plus.svg"
      : "assets/images/icon-minus.svg";
  });
});