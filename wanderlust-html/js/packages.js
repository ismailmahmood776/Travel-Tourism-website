// Packages Page - Search and Filter Logic

document.addEventListener('DOMContentLoaded', function() {
    // Display all packages on page load
    displayPackages(tourPackages);

    // Search button click event
    document.getElementById('searchBtn').addEventListener('click', function() {
        performSearch();
    });

    // Search input enter key event
    document.getElementById('searchInput').addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            performSearch();
        }
    });

    // Real-time search as user types
    document.getElementById('searchInput').addEventListener('input', function() {
        performSearch();
    });
});

/**
 * Perform search and filter packages
 */
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        // If search is empty, display all packages
        displayPackages(tourPackages);
    } else {
        // Filter packages based on search term
        const filteredPackages = tourPackages.filter(package => {
            return (
                package.name.toLowerCase().includes(searchTerm) ||
                package.destination.toLowerCase().includes(searchTerm) ||
                package.country.toLowerCase().includes(searchTerm) ||
                package.description.toLowerCase().includes(searchTerm)
            );
        });

        // Display filtered results or show no results message
        if (filteredPackages.length > 0) {
            displayPackages(filteredPackages);
        } else {
            displayNoResults();
        }
    }
}

/**
 * Display packages in the DOM
 * @param {Array} packages - Array of package objects to display
 */
function displayPackages(packages) {
    const container = document.getElementById('packagesContainer');
    const noResults = document.getElementById('noResults');
    
    // Hide no results message
    noResults.classList.add('d-none');
    
    // Clear container
    container.innerHTML = '';

    // Create and append package cards
    packages.forEach(package => {
        const packageCard = createPackageCard(package);
        container.appendChild(packageCard);
    });
}

/**
 * Create a package card element
 * @param {Object} package - Package object
 * @returns {HTMLElement} - Package card element
 */
function createPackageCard(package) {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4';

    const card = document.createElement('div');
    card.className = 'card package-card h-100';

    // Card header with gradient
    const header = document.createElement('div');
    header.className = 'package-header';
    header.innerHTML = `
        <h5>${package.name}</h5>
        <small>${package.destination}, ${package.country}</small>
    `;

    // Card image
    const img = document.createElement('img');
    img.src = package.image;
    img.alt = package.name;
    img.className = 'card-img-top';
    img.style.height = '200px';
    img.style.objectFit = 'cover';

    // Card body
    const body = document.createElement('div');
    body.className = 'package-body';

    // Price and duration
    const priceDiv = document.createElement('div');
    priceDiv.className = 'mb-2';
    priceDiv.innerHTML = `
        <div class="package-price">${package.price}</div>
        <div class="package-duration">Duration: ${package.duration}</div>
    `;

    // Description
    const description = document.createElement('p');
    description.className = 'text-muted small mb-3';
    description.textContent = package.description;

    // Features list
    const featuresList = document.createElement('ul');
    featuresList.className = 'package-features';
    package.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });

    // Book button
    const bookBtn = document.createElement('a');
    bookBtn.href = 'contact.html';
    bookBtn.className = 'btn btn-primary w-100 mt-3';
    bookBtn.textContent = 'Book Now';

    // Append elements to body
    body.appendChild(priceDiv);
    body.appendChild(description);
    body.appendChild(featuresList);
    body.appendChild(bookBtn);

    // Append all to card
    card.appendChild(header);
    card.appendChild(img);
    card.appendChild(body);

    // Append card to column
    col.appendChild(card);

    return col;
}

/**
 * Display no results message
 */
function displayNoResults() {
    const container = document.getElementById('packagesContainer');
    const noResults = document.getElementById('noResults');
    
    // Clear container
    container.innerHTML = '';
    
    // Show no results message
    noResults.classList.remove('d-none');
}
