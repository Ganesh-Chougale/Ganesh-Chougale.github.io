
document.addEventListener("DOMContentLoaded", function () {

    const errorInput = document.getElementById("errorInput");
    const errorPreview = document.getElementById("errorPreview");

    const workspace = document.getElementById("workspace");

    const sideBySideBtn = document.getElementById("sideBySideBtn");
    const stackedBtn = document.getElementById("stackedBtn");


    // HTML Preview
    errorInput.addEventListener("input", function () {

        errorPreview.srcdoc = errorInput.value;

    });


    // Side by Side Layout
    sideBySideBtn.addEventListener("click", function () {

        workspace.classList.remove("stacked");
        workspace.classList.add("side-by-side");

        sideBySideBtn.classList.add("active");
        stackedBtn.classList.remove("active");

    });


    // Stacked Layout
    stackedBtn.addEventListener("click", function () {

        workspace.classList.remove("side-by-side");
        workspace.classList.add("stacked");

        stackedBtn.classList.add("active");
        sideBySideBtn.classList.remove("active");

    });

});
