
function nextPage(pageId) {
    document.querySelectorAll(".container").forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function saveAnswers() {
    const answers = document.querySelectorAll("#questions textarea");

    const content =
        "My Sister's Answers ❤️\n\n" +
        "First feeling: " + answers[0].value + "\n\n" +
        "Favourite part: " + answers[1].value + "\n\n" +
        "Message: " + answers[2].value;

    const file = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(file);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Sister-Answers.txt";
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    document.getElementById("result").textContent =
        "Your answers have been saved! ❤️";
}
