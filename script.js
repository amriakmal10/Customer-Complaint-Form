
const VALID_COLOR   = 'green';
const INVALID_COLOR = 'red';

function setFieldState(el, valid) {
    el.style.borderColor = valid ? VALID_COLOR : INVALID_COLOR;
}


function validateForm() {
    const fullNameValid = document.getElementById('full-name').value.trim().length > 0;

    const emailVal = document.getElementById('email').value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

    const orderNoVal = document.getElementById('order-no').value.trim();
    const orderNoValid = /^2024\d{6}$/.test(orderNoVal);

    const productCodeVal = document.getElementById('product-code').value.trim();
    const productCodeValid = /^[A-Za-z]{2}\d{2}-[A-Za-z]\d{3}-[A-Za-z]{2}\d$/.test(productCodeVal);

    const quantityRaw = document.getElementById('quantity').value;
    const quantityNum = Number(quantityRaw);
    const quantityValid = quantityRaw !== '' && Number.isInteger(quantityNum) && quantityNum > 0;

    const complaintChecks = document.querySelectorAll('#complaints-group input[type="checkbox"]');
    const complaintsGroupValid = Array.from(complaintChecks).some(cb => cb.checked);

    const otherComplaintChecked = document.getElementById('other-complaint').checked;
    const complaintDescVal = document.getElementById('complaint-description').value;
    const complaintDescValid = otherComplaintChecked ? complaintDescVal.length >= 20 : true;

    const solutionRadios = document.querySelectorAll('#solutions-group input[type="radio"]');
    const solutionsGroupValid = Array.from(solutionRadios).some(r => r.checked);

    const otherSolutionChecked = document.getElementById('other-solution').checked;
    const solutionDescVal = document.getElementById('solution-description').value;
    const solutionDescValid = otherSolutionChecked ? solutionDescVal.length >= 20 : true;

    return {
        'full-name':             fullNameValid,
        'email':                 emailValid,
        'order-no':              orderNoValid,
        'product-code':          productCodeValid,
        'quantity':              quantityValid,
        'complaints-group':      complaintsGroupValid,
        'complaint-description': complaintDescValid,
        'solutions-group':       solutionsGroupValid,
        'solution-description':  solutionDescValid
    };
}

function isValid(validationObj) {
    return Object.values(validationObj).every(v => v === true);
}

document.getElementById('full-name').addEventListener('change', function () {
    setFieldState(this, validateForm()['full-name']);
});

document.getElementById('email').addEventListener('change', function () {
    setFieldState(this, validateForm()['email']);
});

document.getElementById('order-no').addEventListener('change', function () {
    setFieldState(this, validateForm()['order-no']);
});

document.getElementById('product-code').addEventListener('change', function () {
    setFieldState(this, validateForm()['product-code']);
});

document.getElementById('quantity').addEventListener('change', function () {
    setFieldState(this, validateForm()['quantity']);
});

document.querySelectorAll('#complaints-group input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', function () {
        setFieldState(
            document.getElementById('complaints-group'),
            validateForm()['complaints-group']
        );
    });
});

document.getElementById('complaint-description').addEventListener('change', function () {
    if (document.getElementById('other-complaint').checked) {
        setFieldState(this, validateForm()['complaint-description']);
    }
});

document.querySelectorAll('#solutions-group input[type="radio"]').forEach(r => {
    r.addEventListener('change', function () {
        setFieldState(
            document.getElementById('solutions-group'),
            validateForm()['solutions-group']
        );
    });
});

document.getElementById('solution-description').addEventListener('change', function () {
    if (document.getElementById('other-solution').checked) {
        setFieldState(this, validateForm()['solution-description']);
    }
});

document.getElementById('form').addEventListener('submit', function (e) {
    e.preventDefault();

    const results = validateForm();
    const formIsValid = isValid(results);
    const messageBox = document.getElementById('message-box');

    if (!formIsValid) {
        const elementMap = {
            'full-name':             document.getElementById('full-name'),
            'email':                 document.getElementById('email'),
            'order-no':              document.getElementById('order-no'),
            'product-code':          document.getElementById('product-code'),
            'quantity':              document.getElementById('quantity'),
            'complaints-group':      document.getElementById('complaints-group'),
            'complaint-description': document.getElementById('complaint-description'),
            'solutions-group':       document.getElementById('solutions-group'),
            'solution-description':  document.getElementById('solution-description')
        };

        Object.entries(results).forEach(([key, valid]) => {
            if (!valid) setFieldState(elementMap[key], false);
        });

        messageBox.textContent = 'Please correct the highlighted fields and try again.';
        messageBox.style.color = 'red';
    } else {
        messageBox.textContent = 'Form submitted successfully!';
        messageBox.style.color = 'green';
    }
});