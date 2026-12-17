document.addEventListener('DOMContentLoaded', () => {
    const bgm = document.getElementById('bgm');
    const enterSiteButton = document.getElementById('enter-site');

    if (bgm && enterSiteButton) {
        enterSiteButton.addEventListener('click', () => {
            bgm.play();
            document.body.classList.remove('white-rabbit-club--paused');
        });
    }
});
