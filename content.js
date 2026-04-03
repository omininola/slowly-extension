const observer = new MutationObserver(() => {
    let letterWrapper = document.getElementsByClassName("modal-body");
    let textarea = document.getElementsByClassName("form-control textarea");
    
    if (textarea.length == 1) {
        let previewTextarea = document.createElement("div");
        previewTextarea.id = "previewTextareaId";
        previewTextarea.classList.add("form-control");
        previewTextarea.classList.add("textarea");

        textarea[0].addEventListener("input", (e) => {
            const rawMarkdown = e.target.value;
            previewTextarea.innerHTML = marked.parse(rawMarkdown);
        });

        textarea[0].parentElement.id = "letterWrittingArea";
        textarea[0].parentElement.appendChild(previewTextarea);
    };

    if (letterWrapper.length == 1 && letterWrapper[0].childElementCount == 1) {
        let letterElement = letterWrapper[0].firstChild;
        let oldText = letterElement.textContent;
        letterElement.innerHTML = marked.parse(oldText);

        let breaker = document.createElement("div");
        letterWrapper[0].appendChild(breaker);
    };
});

observer.observe(document.body, { childList: true, subtree: true, characterData: false });