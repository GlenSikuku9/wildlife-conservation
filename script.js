document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('wildlifeVideo');
    const toggleBtn = document.getElementById('toggleBtn');
    const videoWrapper = document.querySelector('.video-wrapper');

    toggleBtn.addEventListener('click', () => {
        // Check if the video is currently hidden
        if (videoWrapper.classList.contains('hidden')) {
            // Show it and play
            videoWrapper.classList.remove('hidden');
            video.play();
            toggleBtn.textContent = 'Hide Video';
        } else if (video.paused) {
            // If it is visible but paused, just play it
            video.play();
            toggleBtn.textContent = 'Hide Video';
        } else {
            // If it is visible and currently playing, hide it and pause
            video.pause();
            videoWrapper.classList.add('hidden');
            toggleBtn.textContent = 'Show & Play Video';
        }
    });
});