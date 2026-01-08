// --- Data: Admin Friendly List ---
// To update doctors, simply edit this list below.
const doctorsList = [
    { name: "Dr. Rajeev Agarwal", dept: "Cardiology", time: "12 PM - 01 PM" },
    { name: "Dr. Rakesh Mohan MD", dept: "Cardiology", time: "10 AM - 12 PM" },
    { name: "Dr. Nishant Vashistha MD", dept: "General Physician", time: "10 AM - 12 PM" },
    { name: "Dr. Puneet Bhasin MD", dept: "Intensive Care", time: "10 AM - 12 PM" },
    { name: "Dr. Vijay Kumar Binda", dept: "General Physician", time: "02 PM - 04 PM" },
    { name: "Dr. Harish Mohan Rastogi", dept: "General Physician", time: "05 PM - 07 PM" },
    { name: "Dr. Raj Kumar Agarwal", dept: "General Physician", time: "07 PM - 10 PM" },
    { name: "Dr. Uttam Jain MS", dept: "General Surgeon", time: "10 AM - 12 PM" },
    { name: "Dr. Vivek Bansal MS", dept: "General Surgeon", time: "12 PM - 02 PM" },
    { name: "Dr. Jitendra Jain MS", dept: "General Surgeon", time: "02 PM - 04 PM" },
    { name: "Dr. Anil Kumar Chauhan MD", dept: "Chest Specialist", time: "10 AM - 12 PM" },
    { name: "Dr. Virotma Tomar MD", dept: "Chest Specialist", time: "02 PM - 04 PM" },
    { name: "Dr. Vinay Kumar MD", dept: "Chest Specialist", time: "04 PM - 06 PM" },
    { name: "Dr. Gagan Jain MS", dept: "ENT Surgeon", time: "10 AM - 12 PM" },
    { name: "Dr. Rohit Singh MS", dept: "ENT Surgeon", time: "05 PM - 06 PM" },
    { name: "Dr. Vishal Mohan", dept: "Neurology", time: "10 AM - 02 PM" },
    { name: "Dr. Prashant Sharma", dept: "Neuro Surgeon", time: "02 PM - 08 PM" },
    { name: "Dr. Nitin Gupta", dept: "Plastic Surgeon", time: "10 AM - 12 PM" },
    { name: "Dr. Vipin Kumar MCH", dept: "Uro Surgeon", time: "10 AM - 01 PM" },
    { name: "Dr. Anu Mahajan MD", dept: "Endocrinology", time: "02 PM - 04 PM" },
    { name: "Dr. Vinoda Rawat MD", dept: "OBS & Gynae", time: "10 AM - 04 PM" },
    { name: "Dr. Atul Rastogi MS", dept: "Orthopedic Surgeon", time: "10 AM - 04 PM" },
    { name: "Dr. Prashant Jain MD", dept: "Nephrology", time: "10 AM - 12 PM" },
    { name: "Dr. Satya Dev Chaudhary", dept: "Gastroenterology", time: "10 AM - 12 PM" }
];

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Render Doctors
    const grid = document.getElementById('doctors-grid');
    const select = document.getElementById('doctorSelect');

    function renderDoctors(filterText = '') {
        grid.innerHTML = '';
        
        const filteredDocs = doctorsList.filter(doc => 
            doc.name.toLowerCase().includes(filterText.toLowerCase()) || 
            doc.dept.toLowerCase().includes(filterText.toLowerCase())
        );

        if(filteredDocs.length === 0) {
            grid.innerHTML = '<p class="text-gray-500 col-span-3 text-center py-4">No doctors found matching your criteria.</p>';
            return;
        }

        filteredDocs.forEach(doc => {
            // Determine Icon based on dept (Simple logic)
            let icon = 'user-md';
            if(doc.dept.includes('Cardio')) icon = 'heartbeat';
            if(doc.dept.includes('Neuro')) icon = 'brain';
            if(doc.dept.includes('Ortho')) icon = 'bone';

            const card = document.createElement('div');
            card.className = 'bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition flex items-start gap-4';
            card.innerHTML = `
                <div class="bg-medical-50 text-medical-600 w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                    <i class="fas fa-${icon} text-xl"></i>
                </div>
                <div>
                    <h3 class="font-bold text-gray-800 text-lg">${doc.name}</h3>
                    <p class="text-medical-600 text-sm font-medium mb-1">${doc.dept}</p>
                    <div class="flex items-center text-gray-500 text-sm mt-2">
                        <i class="far fa-clock mr-2"></i>
                        <span>${doc.time}</span>
                    </div>
                    <a href="#appointment" onclick="preselectDoctor('${doc.name}')" class="text-xs font-bold text-medical-700 mt-3 inline-block hover:underline">BOOK APPOINTMENT</a>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // Populate Select Dropdown in Form
    doctorsList.forEach(doc => {
        const option = document.createElement('option');
        option.value = doc.name;
        option.innerText = `${doc.name} (${doc.dept})`;
        select.appendChild(option);
    });

    renderDoctors();

    // 2. Search Functionality
    document.getElementById('doctorSearch').addEventListener('input', (e) => {
        renderDoctors(e.target.value);
    });

    // 3. Mobile Menu Toggle
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('hidden');
        });
    });

    // 4. Form Handling
    document.getElementById('appointmentForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your appointment request has been sent. Our team will contact you shortly to confirm.');
        e.target.reset();
    });
});

// Helper to pre-select doctor from card click
window.preselectDoctor = function(name) {
    const select = document.getElementById('doctorSelect');
    select.value = name;
}