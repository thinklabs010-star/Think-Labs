document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('composer-modal');
    const openModalButton = document.getElementById('post-button');
    const closeModalButton = document.getElementById('close-modal-button');
    const postTweetButton = document.getElementById('modal-post-button');
    const tweetTextarea = document.getElementById('tweet-textarea');
    const tweetsContainer = document.querySelector('.tweets-container');

    if (openModalButton) {
        openModalButton.addEventListener('click', () => {
            modal.style.display = 'block';
        });
    }

    if (closeModalButton) {
        closeModalButton.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });

    if (postTweetButton) {
        postTweetButton.addEventListener('click', () => {
            const tweetText = tweetTextarea.value;
            if (tweetText.trim()) {
                const tweetElement = document.createElement('div');
                tweetElement.classList.add('tweet');
                tweetElement.innerHTML = `
                    <div class="tweet-header">
                        <img src="https://via.placeholder.com/50" alt="avatar">
                        <div class="tweet-author">
                            <strong>User</strong>
                            <span>@user</span>
                        </div>
                    </div>
                    <div class="tweet-content">
                        <p>${tweetText}</p>
                    </div>
                    <div class="tweet-footer">
                        <a href="#">Reply</a>
                        <a href="#">Retweet</a>
                        <a href="#">Like</a>
                    </div>
                `;
                tweetsContainer.prepend(tweetElement);
                modal.style.display = 'none';
                tweetTextarea.value = '';
            }
        });
    }
});
