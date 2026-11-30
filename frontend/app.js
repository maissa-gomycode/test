const questionInput = document.getElementById("question");
const askButton = document.getElementById("askButton");
const answerBox = document.getElementById("answer");
const statusBox = document.getElementById("status");
const exampleButtons = document.querySelectorAll(".example");


async function askQuestion() {

    const question = questionInput.value.trim();

    if (!question) {
        answerBox.textContent = "Please enter a question.";
        return;
    }

    askButton.disabled = true;
    statusBox.textContent = "Loading...";
    statusBox.classList.remove("error");

    try {

        // Send question to FastAPI
        const response = await fetch("/api/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: question
            })
        });

        // Check HTTP status
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        // Convert response to JSON
        const data = await response.json();

        // Display the answer
        answerBox.textContent = data.answer;

        statusBox.textContent = "Done.";

    } catch (error) {

        console.error(error);

        answerBox.textContent =
            "Sorry, something went wrong while processing your question.";

        statusBox.textContent = "Request failed.";
        statusBox.classList.add("error");

    } finally {

        askButton.disabled = false;
    }
}


// Ask button
askButton.addEventListener("click", askQuestion);


// Press Enter to ask
questionInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        askQuestion();
    }

});


// Example questions
exampleButtons.forEach((button) => {

    button.addEventListener("click", () => {

        questionInput.value = button.dataset.question;
        questionInput.focus();

    });

});
