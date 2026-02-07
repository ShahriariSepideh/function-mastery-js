// 1. پیدا کردن کلمات تکراری
function findDuplicates(str) {
    const words = str.toLowerCase().match(/\b\w+\b/g) || [];
    const wordCount = {};
    const duplicates = new Set();

    words.forEach(word => {
        wordCount[word] = (wordCount[word] || 0) + 1;
        if (wordCount[word] > 1) {
            duplicates.add(word);
        }
    });

    return Array.from(duplicates);
}

// 2. حذف مقادیر تکراری از آرایه
function removeDuplicates(arr) {
    return [...new Set(arr)];
}

// 3. پیدا کردن ایمیل ها
function extractAndFilterEmails(str) {
    // استخراج ایمیل‌ها با regex
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const emails = str.match(emailRegex) || [];

    // فیلتر ایمیل‌های معتبر با الگوریتم شخصی
    function isValidEmail(email) {
        const parts = email.split('@');
        if (parts.length !== 2) return false;

        const [localPart, domainPart] = parts;
        if (!localPart || !domainPart) return false;

        const domainParts = domainPart.split('.');
        if (domainParts.length < 2) return false;

        const tld = domainParts[domainParts.length - 1];
        if (tld.length < 2) return false;

        // بررسی کاراکترهای غیرمجاز
        const invalidChars = /[<>()\[\]\\;:,]/;
        if (invalidChars.test(email)) return false;

        return true;
    }

    return emails.filter(isValidEmail);
}

// 4. Currying
function curriedAdd(a) {
    return function(b) {
        return a + b;
    };
}

// 5. Function Composition
function compose(f, g) {
    return function(x) {
        return f(g(x));
    };
}

// توابع کمکی برای composition
function double(x) {
    return x * 2;
}

function square(x) {
    return x * x;
}

// اتصال رویدادها پس از لود صفحه
document.addEventListener('DOMContentLoaded', function() {
    // 1. دکمه پیدا کردن کلمات تکراری
    document.getElementById('findDuplicatesBtn').addEventListener('click', function() {
        const text = document.getElementById('duplicateText').value;
        const duplicates = findDuplicates(text);
        const resultBox = document.getElementById('duplicatesResult');

        if (duplicates.length > 0) {
            resultBox.innerHTML = duplicates.map(word => `<span>${word}</span>`).join('');
        } else {
            resultBox.textContent = "هیچ کلمه تکراری یافت نشد.";
        }
    });

    // 2. دکمه حذف مقادیر تکراری از آرایه
    document.getElementById('removeDuplicatesBtn').addEventListener('click', function() {
        const input = document.getElementById('arrayInput').value;
        const array = input.split(',').map(item => item.trim()).filter(item => item !== '');
        const uniqueArray = removeDuplicates(array);
        const resultBox = document.getElementById('arrayResult');

        resultBox.innerHTML = `
            <div><strong>آرایه ورودی:</strong> [${array.join(', ')}]</div>
            <div><strong>آرایه بدون تکراری:</strong> [${uniqueArray.join(', ')}]</div>
            <div><strong>تعداد عناصر:</strong> ${array.length} → ${uniqueArray.length}</div>
        `;
    });

    // 3. دکمه استخراج ایمیل‌ها
    document.getElementById('extractEmailsBtn').addEventListener('click', function() {
        const text = document.getElementById('emailText').value;
        const validEmails = extractAndFilterEmails(text);
        const resultBox = document.getElementById('emailResult');

        if (validEmails.length > 0) {
            resultBox.innerHTML = validEmails.map(email => `<span>${email}</span>`).join('');
        } else {
            resultBox.textContent = "هیچ ایمیل معتبری یافت نشد.";
        }
    });

    // 4. دکمه Currying
    document.getElementById('curryBtn').addEventListener('click', function() {
        const num1 = parseInt(document.getElementById('curryNum1').value);
        const num2 = parseInt(document.getElementById('curryNum2').value);

        // استفاده از curriedAdd
        const addWithFirstNum = curriedAdd(num1);
        const result = addWithFirstNum(num2);

        const resultBox = document.getElementById('curryResult');
        resultBox.innerHTML = `
            <div>curriedAdd(${num1})(${num2}) = ${result}</div>
            <div style="margin-top: 10px; font-size: 0.9rem; color: #666;">
                توضیح: ابتدا curriedAdd با ${num1} فراخوانی می‌شود و تابعی برمی‌گرداند که سپس با ${num2} فراخوانی می‌شود.
            </div>
        `;
    });

    // 5. دکمه ترکیب توابع
    document.getElementById('composeBtn').addEventListener('click', function() {
        const value = parseInt(document.getElementById('composeValue').value);
        const compositionType = document.querySelector('input[name="composition"]:checked').value;

        let result, explanation;

        if (compositionType === 'doubleThenSquare') {
            // اول double سپس square
            const doubleThenSquareFunc = compose(square, double);
            result = doubleThenSquareFunc(value);
            explanation = `compose(square, double)(${value}) = square(double(${value})) = square(${value * 2}) = ${result}`;
        } else {
            // اول square سپس double
            const squareThenDoubleFunc = compose(double, square);
            result = squareThenDoubleFunc(value);
            explanation = `compose(double, square)(${value}) = double(square(${value})) = double(${value * value}) = ${result}`;
        }

        const resultBox = document.getElementById('composeResult');
        resultBox.innerHTML = `
            <div><strong>نتیجه:</strong> ${result}</div>
            <div style="margin-top: 10px; font-size: 0.9rem; color: #666;">
                ${explanation}
            </div>
        `;
    });

    // اجرای خودکار همه توابع برای نمایش اولیه
    setTimeout(() => {
        document.getElementById('findDuplicatesBtn').click();
        document.getElementById('removeDuplicatesBtn').click();
        document.getElementById('extractEmailsBtn').click();
        document.getElementById('curryBtn').click();
        document.getElementById('composeBtn').click();
    }, 500);
});