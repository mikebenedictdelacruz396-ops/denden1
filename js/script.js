// ===== MOBILE MENU TOGGLE =====
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}

// ===== VISITOR COUNTER (localStorage) =====
function updateVisitorCounter() {
    const countEl = document.getElementById('visitorCount');
    const todayEl = document.getElementById('todayCount');
    if (!countEl) return;

    // Total visits
    let total = parseInt(localStorage.getItem('totalVisits') || '0', 10) + 1;
    localStorage.setItem('totalVisits', total);
    countEl.textContent = total;

    // Today's visits
    const todayKey = 'visits_' + new Date().toISOString().slice(0, 10);
    let today = parseInt(localStorage.getItem(todayKey) || '0', 10) + 1;
    localStorage.setItem(todayKey, today);
    if (todayEl) todayEl.textContent = today;
}
updateVisitorCounter();

// ===== GLOBAL SEARCH FUNCTION =====
// Ito ang "database" natin sa JavaScript
const searchData = [
    // Spots
    { title: "Siargao Island", type: "Tourist Spot", desc: "Surfing capital of the Philippines", link: "spots.html" },
    { title: "Camiguin Island", type: "Tourist Spot", desc: "Island born of fire, hot springs", link: "spots.html" },
    { title: "Pearl Farm", type: "Tourist Spot", desc: "Luxury beach resort in Davao", link: "spots.html" },
    { title: "Lake Holon", type: "Tourist Spot", desc: "Crystal-clear crater lake", link: "spots.html" },
    { title: "Dahilayan", type: "Tourist Spot", desc: "Adventure and nature in Bukidnon", link: "spots.html" },
    { title: "Maria Cristina Falls", type: "Tourist Spot", desc: "Twin falls and hydroelectric power", link: "spots.html" },
    { title: "Mt. Apo", type: "Tourist Spot", desc: "Highest mountain in the Philippines", link: "spots.html" },
    { title: "Britania Islands", type: "Tourist Spot", desc: "Stunning islets with white sand", link: "spots.html" },
    { title: "Tinuy-an Falls", type: "Tourist Spot", desc: "Little Niagara Falls", link: "spots.html" },
    { title: "Hinatuan Enchanted River", type: "Tourist Spot", desc: "Mystical blue river", link: "spots.html" },
    // Foods
    { title: "Piaparan a Manok", type: "Food", desc: "Chicken in coconut milk (Lanao)", link: "food.html" },
    { title: "Kinilaw", type: "Food", desc: "Fresh tuna cured in vinegar", link: "food.html" },
    { title: "Tiyula Itum", type: "Food", desc: "Black beef stew (Sulu)", link: "food.html" },
    { title: "Pastil", type: "Food", desc: "Rice topped with shredded chicken", link: "food.html" },
    { title: "Sinuglaw", type: "Food", desc: "Grilled pork and fish ceviche", link: "food.html" },
    { title: "Saging na Saba", type: "Food", desc: "Sweet plantains", link: "food.html" },
    { title: "Alimango sa Gata", type: "Food", desc: "Mud crabs in coconut milk", link: "food.html" },
    { title: "Durian", type: "Food", desc: "King of fruits (Davao)", link: "food.html" },
    // Culture
    { title: "Maranao Culture", type: "Culture", desc: "Darangen epic and Singkil dance", link: "culture.html" },
    { title: "Tausug Culture", type: "Culture", desc: "Pangalay dance and pis syabit", link: "culture.html" },
    { title: "T'boli Culture", type: "Culture", desc: "T'nalak weaving and dreamweavers", link: "culture.html" },
    { title: "Maguindanao Culture", type: "Culture", desc: "Kulintang music and Singkil dance", link: "culture.html" },
    { title: "Subanen Culture", type: "Culture", desc: "Traditional healing rituals", link: "culture.html" },
    { title: "Kadayawan Festival", type: "Festival", desc: "Davao City's thanksgiving festival", link: "culture.html" },
    { title: "Kaamulan Festival", type: "Festival", desc: "Bukidnon's indigenous gathering", link: "culture.html" }
];

const searchBar = document.getElementById('searchBar');
if (searchBar) {
    searchBar.addEventListener('keyup', (e) => {
        const term = e.target.value.toLowerCase();
        
        // I-check kung nasa Home Page tayo
        const isHomePage = document.getElementById('searchResultsContainer') !== null;

        if (isHomePage) {
            const resultsContainer = document.getElementById('searchResultsContainer');
            const resultsGrid = document.getElementById('searchResultsGrid');
            
            // Kung blangko ang search, itago ang results section
            if (term.length === 0) {
                resultsContainer.style.display = 'none';
                return;
            }

            // I-filter ang data
            const filteredData = searchData.filter(item => 
                item.title.toLowerCase().includes(term) || 
                item.desc.toLowerCase().includes(term) ||
                item.type.toLowerCase().includes(term)
            );

            // Ipakita ang results
            resultsContainer.style.display = 'block';
            resultsGrid.innerHTML = ''; // Linisin muna ang lumang results

            if (filteredData.length > 0) {
                filteredData.forEach(item => {
                    resultsGrid.innerHTML += `
                        <div class="card">
                            <div style="padding: 15px;">
                                <span style="background: #40916c; color: white; padding: 3px 8px; border-radius: 10px; font-size: 0.7rem;">${item.type}</span>
                                <h3 style="margin-top: 10px;">${item.title}</h3>
                                <p>${item.desc}</p>
                                <a href="${item.link}" style="color: #1b4332; font-weight: bold; text-decoration: none; font-size: 0.9rem;">Read More →</a>
                            </div>
                        </div>
                    `;
                });
            } else {
                resultsGrid.innerHTML = '<p>No results found for "' + term + '".</p>';
            }

        } else {
            // PARA SA IBA'NG PAGES (Spots, Food, Culture)
            // Dito natin gagamitin yung dating logic na nagtatago ng cards
            document.querySelectorAll('.spot-card, .card').forEach(card => {
                card.style.display = card.textContent.toLowerCase().includes(term) ? '' : 'none';
            });
            document.querySelectorAll('.food-card').forEach(card => {
                card.style.display = card.textContent.toLowerCase().includes(term) ? '' : 'none';
            });
            document.querySelectorAll('.culture-card, .culture-item').forEach(item => {
                item.style.display = item.textContent.toLowerCase().includes(term) ? '' : 'none';
            });
        }
    });
}

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const status = document.getElementById('formStatus');
        status.textContent = '✅ Thank you! Your message has been received.';
        contactForm.reset();
    });
}

// ===== SOCIAL SHARE =====
document.querySelectorAll('.social-share a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent('Discover Mindanao - Places, Flavors & Traditions!');
        const platform = link.getAttribute('aria-label');
        let shareUrl = '';
        if (platform.includes('Facebook')) {
            shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + url;
        } else if (platform.includes('Twitter')) {
            shareUrl = 'https://twitter.com/intent/tweet?url=' + url + '&text=' + text;
        } else if (platform.includes('Instagram')) {
            alert('To share on Instagram, please copy this link: ' + window.location.href);
            return;
        }
        window.open(shareUrl, '_blank', 'width=600,height=400');
    });
});