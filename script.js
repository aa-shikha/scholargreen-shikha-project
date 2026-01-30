// =========================================
// 1. SCHOLARSHIP DATABASE (Mock Data)
// =========================================
const scholarships = [
    { 
        id: 1, 
        title: "Green Earth Science Grant", 
        amount: 25000, 
        deadline: "2026-04-15", 
        category: "STEM", 
        description: "Full funding for students studying environmental science, ecology, or renewable energy.",
        link: "#" 
    },
    { 
        id: 2, 
        title: "Future Health Leaders", 
        amount: 10000, 
        deadline: "2026-05-20", 
        category: "Health", 
        description: "Supporting nursing and medical students with tuition assistance and book stipends.",
        link: "#" 
    },
    { 
        id: 3, 
        title: "Women in Tech Award", 
        amount: 12000, 
        deadline: "2026-03-10", 
        category: "STEM", 
        description: "Merit-based award for female undergraduate students pursuing degrees in Computer Science.",
        link: "#" 
    },
    { 
        id: 4, 
        title: "Varsity Sports Excellence", 
        amount: 5000, 
        deadline: "2026-06-01", 
        category: "Sports", 
        description: "Helping student-athletes balance competitive sports and academic requirements.",
        link: "#" 
    },
    { 
        id: 5, 
        title: "Creative Arts Fellowship", 
        amount: 3000, 
        deadline: "2026-04-01", 
        category: "Arts", 
        description: "A grant for painters, digital artists, and sculptors to build their professional portfolios.",
        link: "#" 
    },
    { 
        id: 6, 
        title: "MBA Future Founders", 
        amount: 15000, 
        deadline: "2026-08-15", 
        category: "Business", 
        description: "For business majors planning to launch their own sustainable startups after graduation.",
        link: "#" 
    },
    {
        id: 7,
        title: "Community Service Hero",
        amount: 2000,
        deadline: "2026-07-01",
        category: "Arts",
        description: "Open to any student with over 100 hours of verified community service in the last year.",
        link: "#"
    },
    {
        id: 8,
        title: "Global Language Grant",
        amount: 4500,
        deadline: "2026-09-10",
        category: "Arts",
        description: "For students majoring in linguistics or studying foreign languages abroad.",
        link: "#"
    },

   {
        id: 9,
        title: "Future Legal Minds",
        amount: 7500,
        deadline: "2026-10-05",
        category: "Arts", 
        description: "For law students demonstrating a passion for legal reform and social justice.",
        link: "#"
    },
    {
        id: 10,
        title: "DeepMind AI Scholarship",
        amount: 30000,
        deadline: "2026-12-01",
        category: "STEM",
        description: "Supporting underrepresented groups in Artificial Intelligence and Machine Learning.",
        link: "#"
    },
    {
        id: 11,
        title: "Sustainable Architecture",
        amount: 4000,
        deadline: "2026-06-30",
        category: "STEM", // Architecture often falls here or Arts
        description: "For architecture students submitting eco-friendly and sustainable housing designs.",
        link: "#"
    },
    {
        id: 12,
        title: "Mental Health Advocacy",
        amount: 2500,
        deadline: "2026-05-15",
        category: "Health",
        description: "For psychology majors dedicated to improving mental health awareness on campus.",
        link: "#"
    },
    {
        id: 13,
        title: "First-Generation Scholar",
        amount: 10000,
        deadline: "2026-09-01",
        category: "All",
        description: "A special grant for students who are the first in their family to attend college.",
        link: "#"
    },
    {
        id: 14,
        title: "Young Entrepreneur Fund",
        amount: 20000,
        deadline: "2026-11-20",
        category: "Business",
        description: "Seed funding for students starting their own business ventures while in school.",
        link: "#"
    }  
];

// =========================================
// 2. DOM ELEMENTS SELECTION
// =========================================
const grid = document.getElementById('scholarshipGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const amountFilter = document.getElementById('amountFilter');
const countDisplay = document.getElementById('countDisplay');
const noResults = document.getElementById('noResults');


// 1. UPDATED RENDER FUNCTION
function renderScholarships(data) {
    grid.innerHTML = '';

    if (data.length === 0) {
        noResults.classList.remove('hidden');
        countDisplay.textContent = `0 Scholarships Found`;
    } else {
        noResults.classList.add('hidden');
        countDisplay.textContent = `${data.length} Scholarships Found`;
    }

    data.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('scholarship-card');

        card.innerHTML = `
            <div>
                <span class="badge">${item.category}</span>
                <span class="card-amount">$${item.amount.toLocaleString()}</span>
                <h3 class="card-title">${item.title}</h3>
                <p class="card-info">${item.description}</p>
            </div>
            <div class="card-footer">
                <span class="deadline"><i class="far fa-clock"></i> Due: ${item.deadline}</span>
                
                <button onclick="openModal('${item.title}')" class="apply-btn" style="cursor: pointer; background: transparent;">
                    Apply Now
                </button>
            </div>
        `;
        
        grid.appendChild(card);
    });
}
// =========================================
// NEW: MODAL LOGIC 
// =========================================

const modal = document.getElementById('applyModal');
const appScholarshipName = document.getElementById('appScholarshipName');
const applicationForm = document.getElementById('applicationForm');

// 1. Open Modal Function
function openModal(scholarshipTitle) {
    modal.classList.remove('hidden'); 
    appScholarshipName.value = scholarshipTitle; 
}

// 2. Close Modal Function
function closeModal() {
    modal.classList.add('hidden'); 
}

// 3. Close when clicking outside the box
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// 4. Handle Form Submission
applicationForm.addEventListener('submit', function(e) {
    e.preventDefault(); 
    
    const name = document.getElementById('appName').value;
    const email = document.getElementById('appEmail').value;
    const scholarship = appScholarshipName.value;

    alert(`Success! \n\nName: ${name} \nApplied for: ${scholarship} \n\nWe will contact you at ${email}.`);
    
    // Form clear karo aur band karo
    applicationForm.reset();
    closeModal();
});


// =========================================
// 4. FILTER LOGIC
// =========================================
function filterScholarships() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedAmount = amountFilter.value;

    const filtered = scholarships.filter(item => {
        // 1. Text Search (matches title or description)
        const matchesSearch = item.title.toLowerCase().includes(searchTerm) || 
                              item.description.toLowerCase().includes(searchTerm);
        
        // 2. Category Filter
        const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;

        // 3. Amount Filter
        let matchesAmount = true;
        if (selectedAmount === '1000') matchesAmount = item.amount < 1000;
        else if (selectedAmount === '5000') matchesAmount = item.amount >= 1000 && item.amount <= 5000;
        else if (selectedAmount === '10000') matchesAmount = item.amount > 5000 && item.amount <= 10000;
        else if (selectedAmount === 'high') matchesAmount = item.amount > 10000;

        return matchesSearch && matchesCategory && matchesAmount;
    });

    renderScholarships(filtered);
}

// Add Event Listeners for Filtering
searchInput.addEventListener('input', filterScholarships);
categoryFilter.addEventListener('change', filterScholarships);
amountFilter.addEventListener('change', filterScholarships);

// Initial Load
renderScholarships(scholarships);

// =========================================
// 5. FAQ ACCORDION LOGIC
// =========================================
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        
        // Toggle the 'active' class on the clicked item
        item.classList.toggle('active');

        faqQuestions.forEach(q => {
            if (q !== question) {
                q.parentElement.classList.remove('active');
            }
        });
        
    });
});

// =========================================
// MOBILE MENU TOGGLE 
// =========================================
function toggleMenu() {
    const nav = document.getElementById('navLinks');
    const icon = document.querySelector('.menu-icon i');

    // 1. Menu ko Show/Hide karo
    nav.classList.toggle('active');

    // 2. Icon ko Change karo (Bars <-> Cross)
    if (nav.classList.contains('active')) {
        // Agar menu khula hai to 'Cross' dikhao
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        // Agar menu band hai to wapas 'Bars' dikhao
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}