document.addEventListener('DOMContentLoaded', () => {
    const linkInput = document.getElementById('link-input');
    const copyBtn = document.getElementById('copy-btn');
    const feedback = document.getElementById('copy-feedback');
    const chromeBtn = document.getElementById('chrome-btn');
    const safariBtn = document.getElementById('safari-btn');

    // Target URL provided by user
    const targetUrl = "https://followtik.com/TikGrow/";
    linkInput.value = targetUrl;

    // Handle Copy
    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(targetUrl);
            showFeedback();
        } catch (err) {
            // Fallback for older browsers
            linkInput.select();
            document.execCommand('copy');
            showFeedback();
        }
    });

    function showFeedback() {
        feedback.classList.remove('hidden');
        setTimeout(() => {
            feedback.classList.add('hidden');
        }, 2000);
    }

    // Handle Buttons
    // Chrome: try googlechrome:// scheme
    let chromeUrl = targetUrl.replace(/^https?:\/\//, '');
    if (targetUrl.startsWith('https://')) {
        chromeBtn.href = `googlechromes://${chromeUrl}`;
    } else {
        chromeBtn.href = `googlechrome://${chromeUrl}`;
    }

    // Safari: Point to the target URL
    safariBtn.href = targetUrl;
    safariBtn.addEventListener('click', (e) => {
        // Optional: logic if needed
    });
});
