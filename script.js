// Theme: light / dark, remembered in this browser
(function () {
    const root = document.documentElement;
    const button = document.getElementById('theme-toggle');
    const key = 'terravantage-theme';
    function apply(theme) {
        root.classList.toggle('dark', theme === 'dark');
        root.classList.toggle('light', theme === 'light');
        button.textContent = theme === 'dark' ? '☀️' : '🌙';
        button.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
        button.setAttribute('aria-label', button.title);
    }
    let saved = null;
    try { saved = localStorage.getItem(key); } catch (e) {}
    apply(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    button.addEventListener('click', () => {
        const next = root.classList.contains('dark') ? 'light' : 'dark';
        apply(next);
        try { localStorage.setItem(key, next); } catch (e) {}
    });
})();

// --- MOCK DATASET OF REALISTIC ACREAGE & LAND LISTINGS ---
let properties = [
    {
        id: 1,
        apn: "APN #309-441-12",
        title: "Bridger Creek Timber & Meadow Ranch",
        location: "Bozeman, Gallatin County, MT",
        region: "Montana",
        acres: 42.5,
        price: 785000,
        type: "Forest/Ranch",
        zoning: "AG-20 Rural",
        topography: "Rolling & Creek",
        elevation: "5,420 ft",
        dateAdded: 8,
        mapX: 28,
        mapY: 32,
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80",
        features: ["Water Access", "Electricity", "Fenced", "Scenic Views"],
        description: "Expansive 42.5-acre mountain-view tract featuring 1,100 feet of year-round Bridger Creek frontage, mature Douglas fir timber stands, and open native grass pastures. Perimeter fenced with power at the county road boundary and two surveyed build sites."
    },
    {
        id: 2,
        apn: "APN #882-104-09",
        title: "Pedernales Live Oak Vista Acreage",
        location: "Fredericksburg, Gillespie County, TX",
        region: "Texas",
        acres: 18.2,
        price: 345000,
        type: "Residential",
        zoning: "Unrestricted Rural",
        topography: "Gentle Limestone Hill",
        elevation: "1,780 ft",
        dateAdded: 7,
        mapX: 52,
        mapY: 64,
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80",
        features: ["Electricity", "Paved Road", "Owner Financing", "Scenic Views"],
        description: "Prime Texas Hill Country acreage studded with century-old Live Oaks and sweeping 20-mile sunset views. Paved FM road frontage, 3-phase electric along the eastern fence line, and agricultural wildlife exemption already in place for ultra-low property taxes."
    },
    {
        id: 3,
        apn: "APN #114-902-77",
        title: "Laikipia Acacia & Mt. Kenya View Estate",
        location: "Nanyuki, Laikipia County, KE",
        region: "Kenya",
        acres: 25.0,
        price: 265000,
        type: "Agricultural",
        zoning: "AG / Eco-Residential",
        topography: "Level Savannah",
        elevation: "6,390 ft",
        dateAdded: 6,
        mapX: 74,
        mapY: 45,
        image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=80",
        features: ["Water Access", "Fenced", "Paved Road", "Scenic Views"],
        description: "Fertile red-loam 25-acre parcel boasting unobstructed morning views of Mount Kenya's snow-capped peaks. Features direct river irrigation rights, solar borehole connection, all-weather murram access road, and full perimeter game-proof fencing."
    },
    {
        id: 4,
        apn: "APN #551-230-18",
        title: "Deschutes High-Desert Irrigated Farm",
        location: "Sisters, Deschutes County, OR",
        region: "Oregon",
        acres: 80.0,
        price: 920000,
        type: "Agricultural",
        zoning: "EFU (Exclusive Farm)",
        topography: "Level Irrigated",
        elevation: "3,180 ft",
        dateAdded: 5,
        mapX: 18,
        mapY: 54,
        image: "https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=1000&q=80",
        features: ["Water Access", "Electricity", "Paved Road", "Fenced"],
        description: "Turnkey 80-acre hay and equine ranch with 68 acres of senior Three Sisters Irrigation District water rights. Includes wheel-line sprinklers, gravel equipment yard, 400-amp power service, and panoramic Cascade mountain views."
    },
    {
        id: 5,
        apn: "APN #709-331-02",
        title: "Silverton Alpine Creekside Homestead",
        location: "Ridgway, Ouray County, CO",
        region: "Colorado",
        acres: 12.5,
        price: 410000,
        type: "Residential",
        zoning: "RR-5 Residential",
        topography: "Aspen Bench",
        elevation: "7,650 ft",
        dateAdded: 4,
        mapX: 39,
        mapY: 22,
        image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1000&q=80",
        features: ["Water Access", "Owner Financing", "Scenic Views"],
        description: "Secluded 12.5-acre aspen and ponderosa pine sanctuary bordering National Forest on two sides. Year-round snowmelt stream traverses the lower meadow, with recorded year-round access easement and approved septic design."
    },
    {
        id: 6,
        apn: "APN #204-812-45",
        title: "Interstate 40 Logistics & Commercial Tract",
        location: "Crossville, Cumberland County, TN",
        region: "Tennessee",
        acres: 15.0,
        price: 495000,
        type: "Commercial",
        zoning: "C-3 Highway Commercial",
        topography: "Cleared & Graded",
        elevation: "1,850 ft",
        dateAdded: 3,
        mapX: 66,
        mapY: 72,
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80",
        features: ["Electricity", "Paved Road", "Water Access"],
        description: "High-visibility 15-acre commercial development parcel located 0.4 miles off I-40 Exit 317. Municipal 8-inch water main, 3-phase industrial electric, natural gas at frontage, and 920 feet of state highway frontage."
    },
    {
        id: 7,
        apn: "APN #912-667-31",
        title: "Cumberland Hardwood Timber & Spring Reserve",
        location: "Sparta, White County, TN",
        region: "Tennessee",
        acres: 65.0,
        price: 389000,
        type: "Forest/Ranch",
        zoning: "Greenbelt Forestry",
        topography: "Wooded Hollows",
        elevation: "1,410 ft",
        dateAdded: 2,
        mapX: 81,
        mapY: 28,
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80",
        features: ["Water Access", "Owner Financing", "Paved Road"],
        description: "Managed 65-acre white oak and hickory timber tract featuring two bold artesian springs, an established internal ATV trail network, and Greenbelt tax status. Ideal for off-grid cabin compound or recreational hunting preserve."
    },
    {
        id: 8,
        apn: "APN #618-009-54",
        title: "Bitterroot Valley Riverfront Estates Lot",
        location: "Hamilton, Ravalli County, MT",
        region: "Montana",
        acres: 6.5,
        price: 295000,
        type: "Residential",
        zoning: "Residential Acreage",
        topography: "Level Meadow",
        elevation: "3,580 ft",
        dateAdded: 1,
        mapX: 44,
        mapY: 48,
        image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80",
        features: ["Water Access", "Electricity", "Paved Road", "Fenced"],
        description: "Rare 6.5-acre buildable parcel with private deeded footpath to the Bitterroot River. Underground fiber internet and electricity stubbed to lot corner, gentle building envelope, and dramatic Bitterroot Range backdrop."
    }
];

// --- APPLICATION STATE ---
let savedIds = new Set([1, 3]); // Pre-save 2 items for immediate demo interactivity
let activeUtilityFilters = new Set();
let currentNav = 'browse'; // 'browse' | 'saved' | 'insights'
let currentViewMode = 'grid'; // 'grid' | 'split'
let activeModalPropertyId = null;

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    updateSavedBadge();
    applyFilters();
});

// --- SIDEBAR & NAVIGATION ---
function toggleSidebar(open) {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (open) {
        sidebar.classList.remove('-translate-x-full');
        backdrop.classList.remove('hidden');
    } else {
        sidebar.classList.add('-translate-x-full');
        backdrop.classList.add('hidden');
    }
}

function switchNav(nav) {
    currentNav = nav;
    toggleSidebar(false);

    // Update active button styling
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('bg-forest-800/90', 'text-white', 'shadow-xs');
        btn.classList.add('text-forest-200', 'hover:bg-forest-900', 'hover:text-white');
    });
    const activeBtn = document.getElementById(`nav-${nav}`);
    if (activeBtn) {
        activeBtn.classList.add('bg-forest-800/90', 'text-white', 'shadow-xs');
        activeBtn.classList.remove('text-forest-200', 'hover:bg-forest-900');
    }

    const listingsView = document.getElementById('view-listings');
    const insightsView = document.getElementById('view-insights');

    if (nav === 'insights') {
        listingsView.classList.add('hidden');
        insightsView.classList.remove('hidden');
    } else {
        insightsView.classList.add('hidden');
        listingsView.classList.remove('hidden');
        
        if (nav === 'saved') {
            document.getElementById('page-heading').textContent = 'Saved Acreage & Watchlist';
            document.getElementById('page-subheading').textContent = 'Parcels you have bookmarked for due diligence, site visits, or financing review.';
        } else {
            document.getElementById('page-heading').textContent = 'Available Acreage & Ranches';
            document.getElementById('page-subheading').textContent = 'Verified land tracts with surveyed boundaries, mineral rights data, and soil profiles.';
        }
        applyFilters();
    }
}

function setViewMode(mode) {
    currentViewMode = mode;
    const gridBtn = document.getElementById('btn-view-grid');
    const splitBtn = document.getElementById('btn-view-split');
    const layout = document.getElementById('listings-layout');
    const propGrid = document.getElementById('property-grid');
    const mapPanel = document.getElementById('split-map-panel');

    if (mode === 'split') {
        splitBtn.classList.add('bg-white', 'text-forest-900', 'shadow-xs');
        splitBtn.classList.remove('text-stone-600');
        gridBtn.classList.remove('bg-white', 'text-forest-900', 'shadow-xs');
        gridBtn.classList.add('text-stone-600');

        layout.classList.remove('grid-cols-1');
        layout.classList.add('grid-cols-1', 'lg:grid-cols-12');
        propGrid.classList.remove('md:grid-cols-2', 'xl:grid-cols-3');
        propGrid.classList.add('lg:col-span-7', 'md:grid-cols-2');
        mapPanel.classList.remove('hidden');
        mapPanel.classList.add('lg:col-span-5');
    } else {
        gridBtn.classList.add('bg-white', 'text-forest-900', 'shadow-xs');
        gridBtn.classList.remove('text-stone-600');
        splitBtn.classList.remove('bg-white', 'text-forest-900', 'shadow-xs');
        splitBtn.classList.add('text-stone-600');

        layout.classList.remove('lg:grid-cols-12');
        layout.classList.add('grid-cols-1');
        propGrid.classList.remove('lg:col-span-7');
        propGrid.classList.add('md:grid-cols-2', 'xl:grid-cols-3');
        mapPanel.classList.add('hidden');
        mapPanel.classList.remove('lg:col-span-5');
    }
}

// --- FILTERING & SORTING ENGINE ---
function updateAcreageLabel(val) {
    const label = document.getElementById('acreage-display');
    label.textContent = Number(val) === 0 ? 'Any Size' : `${val}+ Acres`;
}

function toggleUtilityFilter(btn, utility) {
    if (activeUtilityFilters.has(utility)) {
        activeUtilityFilters.delete(utility);
        btn.classList.remove('bg-amber-500', 'text-forest-950', 'border-amber-400', 'font-semibold');
        btn.classList.add('bg-forest-900/70', 'text-forest-200', 'border-forest-700');
    } else {
        activeUtilityFilters.add(utility);
        btn.classList.add('bg-amber-500', 'text-forest-950', 'border-amber-400', 'font-semibold');
        btn.classList.remove('bg-forest-900/70', 'text-forest-200', 'border-forest-700');
    }
    applyFilters();
}

function resetFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('filter-location').value = 'all';
    document.getElementById('filter-acreage').value = 0;
    updateAcreageLabel(0);
    document.getElementById('filter-min-price').value = '';
    document.getElementById('filter-max-price').value = '';
    document.querySelectorAll('.land-type-cb').forEach(cb => cb.checked = true);
    activeUtilityFilters.clear();
    document.querySelectorAll('.util-pill').forEach(btn => {
        btn.classList.remove('bg-amber-500', 'text-forest-950', 'border-amber-400', 'font-semibold');
        btn.classList.add('bg-forest-900/70', 'text-forest-200', 'border-forest-700');
    });
    applyFilters();
    showToast('All parcel filters reset');
}

function applyFilters() {
    const query = document.getElementById('search-input').value.trim().toLowerCase();
    const region = document.getElementById('filter-location').value;
    const minAcres = parseFloat(document.getElementById('filter-acreage').value) || 0;
    const minPrice = usdFromInput('filter-min-price') || 0;
    const maxPrice = usdFromInput('filter-max-price') || Infinity;
    const sortBy = document.getElementById('sort-select').value;

    const checkedTypes = Array.from(document.querySelectorAll('.land-type-cb:checked')).map(cb => cb.value);

    let filtered = properties.filter(p => {
        if (currentNav === 'saved' && !savedIds.has(p.id)) return false;
        if (region !== 'all' && p.region !== region) return false;
        if (p.acres < minAcres) return false;
        if (p.price < minPrice || p.price > maxPrice) return false;
        if (!checkedTypes.includes(p.type)) return false;

        // Utility filter check (must have all selected utility pills)
        for (let util of activeUtilityFilters) {
            if (!p.features.includes(util)) return false;
        }

        // Search keyword match
        if (query) {
            const haystack = `${p.title} ${p.location} ${p.type} ${p.zoning} ${p.description} ${p.features.join(' ')}`.toLowerCase();
            if (!haystack.includes(query)) return false;
        }

        return true;
    });

    // Sort results
    filtered.sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'acres-desc') return b.acres - a.acres;
        if (sortBy === 'ppa-asc') return (a.price / a.acres) - (b.price / b.acres);
        return b.dateAdded - a.dateAdded; // newest
    });

    renderProperties(filtered);
    renderMapPins(filtered);
    updateSummaryStats(filtered);
}

// --- RENDERING PROPERTY CARDS & MAP PINS ---
function formatCurrency(num) {
    return '$' + Math.round(num).toLocaleString('en-US');
}

function renderProperties(list) {
    const grid = document.getElementById('property-grid');
    const emptyState = document.getElementById('empty-state');
    document.getElementById('nav-total-badge').textContent = properties.length;

    if (list.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    grid.innerHTML = list.map(p => {
        const ppa = Math.round(p.price / p.acres);
        const isSaved = savedIds.has(p.id);
        return `
            <article class="group bg-white rounded-2xl border border-sand-300/90 overflow-hidden shadow-2xs hover:shadow-xl hover:border-forest-300 transition-all duration-300 flex flex-col">
                <!-- Card Image Container -->
                <div class="relative h-56 overflow-hidden bg-forest-900 cursor-pointer" onclick="openDetailModal(${p.id})">
                    <img src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.src='https://placehold.co/800x500/1f3d30/ffffff?text=${p.acres}+Acres'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20"></div>
                    
                    <!-- Top Left Acreage Badge -->
                    <div class="absolute top-3.5 left-3.5 flex items-center gap-1.5">
                        <span class="px-3 py-1 rounded-full bg-amber-400 text-forest-950 font-display font-bold text-xs shadow-md">
                            ${p.acres} Acres
                        </span>
                        <span class="px-2.5 py-1 rounded-full bg-forest-950/80 backdrop-blur-xs text-sand-50 font-medium text-[11px] border border-white/15">
                            ${p.type}
                        </span>
                    </div>

                    <!-- Top Right Favorite Heart Button -->
                    <button onclick="event.stopPropagation(); toggleSave(${p.id})" aria-label="Save property" class="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-md transition-transform active:scale-90">
                        <i data-lucide="heart" class="w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-stone-700'}"></i>
                    </button>

                    <!-- Bottom Overlay Price -->
                    <div class="absolute bottom-3 left-3.5 right-3.5 flex items-baseline justify-between text-white">
                        <span class="font-display font-bold text-2xl tracking-tight drop-shadow-xs">${formatCurrency(p.price)}</span>
                        <span class="text-xs font-medium bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded-md text-amber-200">
                            ${formatCurrency(ppa)} / ac
                        </span>
                    </div>
                </div>

                <!-- Card Body -->
                <div class="p-5 flex-1 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center gap-1.5 text-xs text-stone-500 mb-1">
                            <i data-lucide="map-pin" class="w-3.5 h-3.5 text-forest-700 shrink-0"></i>
                            <span class="truncate">${p.location}</span>
                        </div>
                        <h3 onclick="openDetailModal(${p.id})" class="font-display font-bold text-lg text-forest-950 group-hover:text-forest-700 transition-colors cursor-pointer line-clamp-1">
                            ${p.title}
                        </h3>
                        <p class="text-xs text-stone-500 mt-1.5 line-clamp-2 leading-relaxed">
                            ${p.description}
                        </p>

                        <!-- Key Features Pills -->
                        <div class="flex flex-wrap gap-1.5 mt-4">
                            ${p.features.slice(0, 3).map(feat => `
                                <span class="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-sand-100 text-forest-900 border border-sand-200">
                                    <span class="w-1.5 h-1.5 rounded-full bg-forest-600"></span>
                                    ${feat}
                                </span>
                            `).join('')}
                            ${p.features.length > 3 ? `<span class="text-[11px] font-medium px-2 py-1 rounded-lg bg-sand-100 text-stone-500">+${p.features.length - 3}</span>` : ''}
                        </div>
                    </div>

                    <!-- Card Footer -->
                    <div class="mt-5 pt-4 border-t border-sand-200 flex items-center justify-between">
                        <span class="text-[11px] font-mono text-stone-400">${p.zoning}</span>
                        <button onclick="openDetailModal(${p.id})" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold transition-colors shadow-2xs">
                            <span>View Details</span>
                            <i data-lucide="arrow-up-right" class="w-3.5 h-3.5 text-amber-400"></i>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    lucide.createIcons();
}

function renderMapPins(list) {
    const container = document.getElementById('map-pins-container');
    container.innerHTML = list.map(p => `
        <button onclick="openDetailModal(${p.id})" style="left: ${p.mapX}%; top: ${p.mapY}%;" class="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center focus:outline-none">
            <div class="px-2.5 py-1 rounded-full bg-amber-400 group-hover:bg-white text-forest-950 font-display font-bold text-xs shadow-lg border-2 border-forest-950 transition-transform group-hover:scale-110 whitespace-nowrap">
                ${p.acres} Ac · ${formatCurrency(p.price / 1000)}k
            </div>
            <div class="w-2.5 h-2.5 rotate-45 bg-amber-400 group-hover:bg-white -mt-1.5 border-r border-b border-forest-950"></div>
        </button>
    `).join('');
}

function updateSummaryStats(list) {
    document.getElementById('results-count-pill').textContent = `${list.length} Parcel${list.length === 1 ? '' : 's'}`;
    const totalAcres = list.reduce((sum, p) => sum + p.acres, 0);
    const avgPpa = list.length ? list.reduce((sum, p) => sum + (p.price / p.acres), 0) / list.length : 0;

    document.getElementById('stat-total-acres').textContent = `${totalAcres.toFixed(1)} Acres`;
    document.getElementById('stat-avg-ppa').textContent = formatCurrency(avgPpa);
}

// --- SAVE / FAVORITE LOGIC ---
function toggleSave(id) {
    const prop = properties.find(p => p.id === id);
    if (!prop) return;

    if (savedIds.has(id)) {
        savedIds.delete(id);
        showToast(`Removed "${prop.title}" from saved parcels`);
    } else {
        savedIds.add(id);
        showToast(`Saved "${prop.title}" to your watchlist`);
    }

    updateSavedBadge();
    applyFilters();

    if (activeModalPropertyId === id) {
        updateModalSaveButton(id);
    }
}

function updateSavedBadge() {
    document.getElementById('nav-saved-badge').textContent = savedIds.size;
}

function toggleSaveCurrentModal() {
    if (activeModalPropertyId !== null) {
        toggleSave(activeModalPropertyId);
    }
}

function updateModalSaveButton(id) {
    const btn = document.getElementById('modal-save-btn');
    const isSaved = savedIds.has(id);
    btn.innerHTML = `<i data-lucide="heart" class="w-5 h-5 ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-stone-800'}"></i>`;
    lucide.createIcons();
}

// --- PROPERTY DETAIL MODAL & CALCULATOR ---
function openDetailModal(id) {
    const p = properties.find(item => item.id === id);
    if (!p) return;
    activeModalPropertyId = id;

    document.getElementById('modal-img').src = p.image;
    document.getElementById('modal-acreage-badge').textContent = `${p.acres} Acres`;
    document.getElementById('modal-type-badge').textContent = p.type;
    document.getElementById('modal-parcel-id').textContent = p.apn;
    document.getElementById('modal-title').textContent = p.title;
    document.getElementById('modal-location').querySelector('span').textContent = p.location;
    document.getElementById('modal-price').textContent = formatCurrency(p.price);
    document.getElementById('modal-ppa').textContent = `${formatCurrency(p.price / p.acres)} / acre`;

    document.getElementById('modal-spec-acres').textContent = `${p.acres.toFixed(2)} Acres`;
    document.getElementById('modal-spec-zoning').textContent = p.zoning;
    document.getElementById('modal-spec-topo').textContent = p.topography;
    document.getElementById('modal-spec-elev').textContent = p.elevation;
    document.getElementById('modal-desc').textContent = p.description;

    document.getElementById('modal-features').innerHTML = p.features.map(f => `
        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-forest-50 text-forest-900 border border-forest-200 text-xs font-semibold">
            <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-forest-600"></i>
            ${f}
        </span>
    `).join('');

    updateModalSaveButton(id);
    recalculateLoan();

    document.getElementById('detail-modal').classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    lucide.createIcons();
}

function closeDetailModal() {
    document.getElementById('detail-modal').classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    activeModalPropertyId = null;
}

function recalculateLoan() {
    const p = properties.find(item => item.id === activeModalPropertyId);
    if (!p) return;

    const downPct = parseFloat(document.getElementById('calc-down').value);
    const annualRate = parseFloat(document.getElementById('calc-rate').value);
    const years = parseInt(document.getElementById('calc-term').value, 10);

    document.getElementById('calc-down-label').textContent = `${downPct}% (${formatCurrency(p.price * (downPct / 100))})`;
    document.getElementById('calc-rate-label').textContent = `${annualRate.toFixed(2)}%`;
    document.getElementById('calc-term-label').textContent = `${years} Yrs`;

    const principal = p.price * (1 - downPct / 100);
    const monthlyRate = (annualRate / 100) / 12;
    const totalPayments = years * 12;

    const monthly = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    document.getElementById('calc-monthly-output').textContent = `${formatCurrency(monthly)}/mo`;
}

function handleInquirySubmit(e) {
    e.preventDefault();
    closeDetailModal();
    e.target.reset();
    showToast('Site visit & GIS packet request sent to Garrett Vance, ALC!');
}

// --- SELL YOUR LAND MODAL ---
function openSellModal() {
    toggleSidebar(false);
    document.getElementById('sell-modal').classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
}

function closeSellModal() {
    document.getElementById('sell-modal').classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
}

function handleNewParcelSubmit(e) {
    e.preventDefault();
    const title = document.getElementById('sell-title').value.trim();
    const region = document.getElementById('sell-region').value;
    const loc = document.getElementById('sell-location').value.trim();
    const acres = parseFloat(document.getElementById('sell-acres').value);
    const price = usdFromInput('sell-price');
    const type = document.getElementById('sell-type').value;
    const desc = document.getElementById('sell-desc').value.trim();

    const selectedFeats = Array.from(document.querySelectorAll('input[name="sell-feat"]:checked')).map(cb => cb.value);
    if (selectedFeats.length === 0) selectedFeats.push('Surveyed Corners');

    const newParcel = {
        id: Date.now(),
        apn: `APN #${Math.floor(100 + Math.random() * 899)}-${Math.floor(100 + Math.random() * 899)}-01`,
        title,
        location: `${loc}, ${region}`,
        region,
        acres,
        price,
        type,
        zoning: "Rural / Agricultural",
        topography: "Gentle Rolling",
        elevation: "3,200 ft",
        dateAdded: properties.length + 10,
        mapX: Math.floor(20 + Math.random() * 60),
        mapY: Math.floor(20 + Math.random() * 60),
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80",
        features: selectedFeats,
        description: desc
    };

    properties.unshift(newParcel);
    closeSellModal();
    e.target.reset();
    switchNav('browse');
    showToast(`Published "${title}" (${acres} Acres) to the marketplace!`);
}

// --- CONTACT MODAL ---
function openContactModal() {
    toggleSidebar(false);
    document.getElementById('contact-modal').classList.remove('hidden');
}

function closeContactModal() {
    document.getElementById('contact-modal').classList.add('hidden');
}

function handleContactSubmit(e) {
    e.preventDefault();
    closeContactModal();
    e.target.reset();
    showToast('Consultation request received. A land specialist will call shortly.');
}

// --- TOAST MESSAGE SYSTEM (No alert()) ---
function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'pointer-events-auto flex items-center gap-2.5 bg-forest-950 text-white px-4 py-3 rounded-xl shadow-xl border border-forest-700 text-xs sm:text-sm font-medium transition-all duration-300';
    toast.innerHTML = `
        <i data-lucide="check-circle" class="w-4 h-4 text-amber-400 shrink-0"></i>
        <span>${message}</span>
    `;
    container.appendChild(toast);
    lucide.createIcons();

    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
    }, 3400);
}

// Currency: the app keeps every price in USD; this converts what is shown
const CURRENCIES = {
    USD: { symbol: '$', name: 'US Dollar', rate: 1 },
    KES: { symbol: 'KSh\u00a0', name: 'Kenyan Shilling', rate: 129.5, decimals: 0 },
    EUR: { symbol: '€', name: 'Euro', rate: 0.92 },
    GBP: { symbol: '£', name: 'British Pound', rate: 0.79 },
    AED: { symbol: 'AED\u00a0', name: 'UAE Dirham', rate: 3.67 },
    ZAR: { symbol: 'R\u00a0', name: 'South African Rand', rate: 18.15 }
};
const CURRENCY_KEY = 'terravantage-currency';
let currencyCode = 'USD';
let customRates = {};
try {
    const saved = JSON.parse(localStorage.getItem(CURRENCY_KEY)) || {};
    if (CURRENCIES[saved.code]) currencyCode = saved.code;
    customRates = saved.rates || {};
} catch (e) {}

function activeRate() {
    return customRates[currencyCode] || CURRENCIES[currencyCode].rate;
}
function localAmount(usd) {
    return Math.round(usd * activeRate());
}
function usdFromInput(id) {
    return parseFloat(document.getElementById(id).value) / activeRate();
}

(function () {
    const originals = new WeakMap();
    const money = /\$\s?(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?/g;

    function convertText(node) {
        const current = node.nodeValue;
        let record = originals.get(node);
        if (!record || record.out !== current) {
            if (!current.includes('$')) return;
            record = { src: current };
        }
        const currency = CURRENCIES[currencyCode];
        let out = record.src;
        if (currencyCode !== 'USD') {
            out = out.replace(money, (match, whole, fraction) => {
                const usd = parseFloat(whole.replace(/,/g, '') + (fraction || ''));
                const digits = currency.decimals ?? (fraction ? fraction.length - 1 : 0);
                return currency.symbol + (usd * activeRate()).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
            }).replace(/\(\$\)/g, `(${currency.symbol.trim()})`).replace(/^(\s*)\$(\s*)$/, `$1${currency.symbol.trim()}$2`);
        }
        record.out = out;
        originals.set(node, record);
        if (out !== current) node.nodeValue = out;
    }

    function convertTree(root) {
        if (root.nodeType === Node.TEXT_NODE) return convertText(root);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (!node.parentElement.closest('script, style, #currency-box')) convertText(node);
        }
    }

    const box = document.createElement('div');
    box.id = 'currency-box';
    box.innerHTML = `
        <label for="currency-select">Currency</label>
        <select id="currency-select">${Object.entries(CURRENCIES).map(([code, c]) => `<option value="${code}">${code} - ${c.name}</option>`).join('')}</select>
        <div id="currency-rate-row">1 USD = <input id="currency-rate" type="number" min="0" step="any" aria-label="Exchange rate"> <span id="currency-rate-code"></span> <button type="button" id="currency-reset">Reset</button></div>`;
    document.querySelector('#sidebar > div').after(box);
    const select = box.querySelector('#currency-select');
    const rateInput = box.querySelector('#currency-rate');

    // Typed price fields hold the selected currency
    const priceInputs = ['filter-min-price', 'filter-max-price', 'sell-price', 'calc-tradein']
        .map(id => document.getElementById(id)).filter(Boolean);
    priceInputs.forEach(input => { input.dataset.min = input.min; input.dataset.step = input.step; });
    let shownRate = 1;

    function refresh() {
        const rate = activeRate();
        const symbol = CURRENCIES[currencyCode].symbol.trim();
        select.value = currencyCode;
        rateInput.value = rate;
        box.querySelector('#currency-rate-code').textContent = currencyCode;
        box.querySelector('#currency-rate-row').hidden = currencyCode === 'USD';
        priceInputs.forEach(input => {
            if (input.value !== '' && Number(input.value) !== 0) input.value = Math.round(input.value / shownRate * rate);
            if (input.dataset.min) input.min = Math.floor(input.dataset.min * rate);
            if (input.dataset.step) input.step = currencyCode === 'USD' ? input.dataset.step : 'any';
            const prefix = input.parentElement.querySelector('span');
            if (prefix) input.style.paddingLeft = symbol.length > 1 ? `${symbol.length * 0.55 + 1}rem` : '';
        });
        shownRate = rate;
        convertTree(document.body);
    }

    function save() {
        try { localStorage.setItem(CURRENCY_KEY, JSON.stringify({ code: currencyCode, rates: customRates })); } catch (e) {}
    }
    select.addEventListener('change', () => { currencyCode = select.value; save(); refresh(); });
    rateInput.addEventListener('change', () => {
        const value = parseFloat(rateInput.value);
        if (value > 0) customRates[currencyCode] = value;
        save(); refresh();
    });
    box.querySelector('#currency-reset').addEventListener('click', () => { delete customRates[currencyCode]; save(); refresh(); });

    new MutationObserver(changes => {
        changes.forEach(change => {
            if (change.type === 'characterData') {
                if (!change.target.parentElement?.closest('#currency-box')) convertText(change.target);
            } else {
                change.addedNodes.forEach(added => { if (added.parentElement && !added.parentElement.closest('#currency-box')) convertTree(added); });
            }
        });
    }).observe(document.body, { childList: true, characterData: true, subtree: true });

    document.addEventListener('DOMContentLoaded', refresh);
})();
