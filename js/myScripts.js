let scrollSpy = new bootstrap.ScrollSpy(document.body, {
    target: '#navbar-main'
})


function showProject(event) {
    const button = event.target;

    document.getElementById("projectModalTitle").textContent = button.dataset.title;
    document.getElementById("projectModalDescription").textContent = button.dataset.description;
    document.getElementById("projectModalTech").textContent = button.dataset.tech;
    document.getElementById("projectModalLink").setAttribute('href', button.dataset.link);

    document.querySelector(".modal-img").src = button.dataset.image;
    document.querySelector(".modal-img").alt = "Screenshot of " + button.dataset.title;

    if (button.dataset.image == "") {
        document.querySelector(".modal-img").style.display = "none";
    } else {
        document.querySelector(".modal-img").style.display = "block";
    }

    if (button.dataset.link == "") {
        document.getElementById("projectModalLink").style.display = "none";
        document.getElementById("projectModalProgress").style.display = "inline-block";
    } else {
        document.getElementById("projectModalLink").style.display = "inline-block";
        document.getElementById("projectModalProgress").style.display = "none";
    }

    const myModal = new bootstrap.Modal(document.getElementById("projectModal"));
    myModal.show();
}


document.addEventListener('DOMContentLoaded', function () {

    function showCount(yearId, countId) {
        let total = 0;
        document.querySelectorAll('#' + yearId + ' .project-tile').forEach(function () {
            total++;
        });

        if (total == 1) {
            document.getElementById(countId).textContent = total + ' project';
        } else {
            document.getElementById(countId).textContent = total + ' projects';
        }
    }

    showCount('yearTwo', 'countYearTwo');
    showCount('yearThree', 'countYearThree');
    showCount('yearFour', 'countYearFour');


    const gradeCells = document.querySelectorAll('#education td:last-child');
    let aGrades = 0;

    gradeCells.forEach(function (cell) {
        if (cell.textContent.trim() == 'A') {
            aGrades++;
        }
    });

    document.getElementById('aGradeCount').textContent = aGrades;


    const form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();

            const feedback = document.getElementById('formSuccess');
            feedback.classList.add('d-none');
            form.classList.add('was-validated');

            if (!form.checkValidity()) {
                const firstInvalid = form.querySelector(':invalid');
                if (firstInvalid) {
                    firstInvalid.focus();
                }
                return;
            }

            const values = new FormData(form);
            const firstName = String(values.get('fullName')).trim().split(/\s+/)[0];
            const subject = String(values.get('subject'));

            feedback.textContent = 'Thanks, ' + firstName + '! Your message about "' + subject +
                '" passed validation. This is a demo form, so no email was sent. ' +
                'Please email me directly at atmh006@gmail.com.';

            feedback.classList.remove('d-none');
            form.reset();
            form.classList.remove('was-validated');
            feedback.focus();
        });
    }

});