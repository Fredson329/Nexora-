document.addEventListener('DOMContentLoaded', () => {
    // Sidebar logic
    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');
    if (hamburger) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('active');
        });
    }
    document.addEventListener('click', (e) => {
        if (sidebar && !sidebar.contains(e.target) && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
        }
    });

    // Search logic
    const searchInput = document.getElementById('searchInput');
    const searchDropdown = document.getElementById('searchDropdown');
    const videoGrid = document.getElementById('videoGrid');

    if (searchInput) {
        searchInput.addEventListener('focus', () => {
            searchDropdown.style.display = 'block';
        });

        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.video-card');
            cards.forEach(card => {
                const title = card.getAttribute('data-title');
                if (title.includes(term)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
            if (term.length > 0) searchDropdown.style.display = 'none';
            else searchDropdown.style.display = 'block';
        });
    }

    // Voting logic
    const likeBtn = document.getElementById('likeBtn');
    const dislikeBtn = document.getElementById('dislikeBtn');
    if (likeBtn && dislikeBtn) {
        const videoId = likeBtn.getAttribute('data-id');
        const voted = localStorage.getItem('voted_' + videoId);

        if (voted) {
            likeBtn.disabled = true;
            dislikeBtn.disabled = true;
            if (voted === 'like') likeBtn.classList.add('active');
            else dislikeBtn.classList.add('active');
        }

        const handleVote = async (type) => {
            const response = await fetch(`/video/${videoId}/vote`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ type })
            });
            const data = await response.json();
            if (data.success) {
                document.getElementById('likesCount').innerText = data.likes;
                document.getElementById('dislikesCount').innerText = data.dislikes;
                localStorage.setItem('voted_' + videoId, type);
                likeBtn.disabled = true;
                dislikeBtn.disabled = true;
                if (type === 'like') likeBtn.classList.add('active');
                else dislikeBtn.classList.add('active');
            }
        };

        likeBtn.addEventListener('click', () => handleVote('like'));
        dislikeBtn.addEventListener('click', () => handleVote('dislike'));
    }

    // History display
    const historyBtn = document.getElementById('historyBtn');
    if (historyBtn) {
        historyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const history = JSON.parse(localStorage.getItem('videoHistory') || '[]');
            if (history.length === 0) {
                alert('Aucun historique de visionnage.');
                return;
            }
            let html = '<h2>Historique</h2><div class="video-grid">';
            history.forEach(v => {
                html += `
                    <div class="video-card">
                        <a href="/video/${v.id}">
                            <div class="thumbnail-placeholder">
                                <img src="https://customer-m033xwndxc006494.cloudflarestream.com/${v.id}/thumbnails/thumbnail.jpg?time=1s&height=180" alt="${v.title}">
                            </div>
                            <h3>${v.title}</h3>
                            <p class="video-meta">${v.category}</p>
                        </a>
                    </div>
                `;
            });
            html += '</div>';
            document.getElementById('mainContent').innerHTML = html;
            sidebar.classList.remove('active');
        });
    }
});
