document.addEventListener('DOMContentLoaded', function() {
    const deals = window.DEMO_DATA.deals;
    const titles = window.DEMO_DATA.titles;
    const chartData = window.DEMO_DATA.chartData;

    // D3.js Interactive Funnel
    function initD3Funnel() {
        const container = document.getElementById('d3-funnel');
        if (!container || typeof d3 === 'undefined') return;

        const funnelData = [
            { stage: 'Prospecting', deals: 5, principles: 'Mostly unknown', color: '#95a5a6', requirement: '0-2 principles' },
            { stage: 'Discovery', deals: 4, principles: 'Gathering signals', color: '#1abc9c', requirement: '2-3 principles' },
            { stage: 'Qualification', deals: 3, principles: 'Assessing fit', color: '#f39c12', requirement: '3-4 principles' },
            { stage: 'Proposal', deals: 3, principles: '5+ confirmed', color: '#3498db', requirement: '5+ principles' },
            { stage: 'Negotiation', deals: 2, principles: '6+ confirmed', color: '#9b59b6', requirement: '6+ principles' },
            { stage: 'Closed Won', deals: 1, principles: '7-8 confirmed', color: '#27ae60', requirement: '7-8 principles' }
        ];

        const legendData = [
            { label: '0-4 principles known', deals: 7, color: '#3498db', percent: 100 },
            { label: '5-6 principles confirmed', deals: 4, color: '#f39c12', percent: 57 },
            { label: '7-8 principles confirmed', deals: 2, color: '#27ae60', percent: 29 }
        ];

        const width = 380;
        const height = 340;
        const margin = { top: 20, right: 20, bottom: 20, left: 20 };
        const innerWidth = width - margin.left - margin.right;
        const innerHeight = height - margin.top - margin.bottom;

        container.innerHTML = '';

        const svg = d3.select(container)
            .append('svg')
            .attr('width', width)
            .attr('height', height)
            .attr('viewBox', `0 0 ${width} ${height}`);

        const g = svg.append('g')
            .attr('transform', `translate(${margin.left}, ${margin.top})`);

        const tooltip = document.getElementById('funnel-tooltip');

        const levelHeight = innerHeight / funnelData.length;
        const maxWidth = innerWidth * 0.95;
        const minWidth = innerWidth * 0.25;
        const widthStep = (maxWidth - minWidth) / (funnelData.length - 1);

        funnelData.forEach((d, i) => {
            const topWidth = maxWidth - (i * widthStep);
            const bottomWidth = maxWidth - ((i + 1) * widthStep);
            const y = i * levelHeight;
            const centerX = innerWidth / 2;

            const points = [
                [centerX - topWidth / 2, y],
                [centerX + topWidth / 2, y],
                [centerX + bottomWidth / 2, y + levelHeight],
                [centerX - bottomWidth / 2, y + levelHeight]
            ];

            const gradient = svg.append('defs')
                .append('linearGradient')
                .attr('id', `gradient-${i}`)
                .attr('x1', '0%')
                .attr('y1', '0%')
                .attr('x2', '100%')
                .attr('y2', '100%');

            gradient.append('stop')
                .attr('offset', '0%')
                .attr('stop-color', d3.color(d.color).darker(0.3));

            gradient.append('stop')
                .attr('offset', '100%')
                .attr('stop-color', d.color);

            const levelGroup = g.append('g')
                .attr('class', 'funnel-level')
                .style('cursor', 'pointer');

            levelGroup.append('polygon')
                .attr('points', points.map(p => p.join(',')).join(' '))
                .attr('fill', `url(#gradient-${i})`)
                .attr('stroke', 'white')
                .attr('stroke-width', 2)
                .attr('opacity', 0)
                .transition()
                .duration(600)
                .delay(i * 100)
                .attr('opacity', 1);

            levelGroup.append('text')
                .attr('x', centerX)
                .attr('y', y + levelHeight / 2 - 6)
                .attr('text-anchor', 'middle')
                .attr('fill', 'white')
                .attr('font-size', '12px')
                .attr('font-weight', '600')
                .attr('opacity', 0)
                .text(d.stage)
                .transition()
                .duration(400)
                .delay(i * 100 + 300)
                .attr('opacity', 1);

            levelGroup.append('text')
                .attr('x', centerX)
                .attr('y', y + levelHeight / 2 + 10)
                .attr('text-anchor', 'middle')
                .attr('fill', 'white')
                .attr('font-size', '10px')
                .attr('opacity', 0)
                .text(d.principles)
                .transition()
                .duration(400)
                .delay(i * 100 + 400)
                .attr('opacity', 0.85);

            levelGroup
                .on('mouseenter', function(event) {
                    d3.select(this).select('polygon')
                        .transition()
                        .duration(200)
                        .attr('filter', 'brightness(1.15)')
                        .attr('transform', 'scale(1.02)');

                    tooltip.innerHTML = `
                        <div class="tooltip-title">${d.stage}</div>
                        <div class="tooltip-stat">${d.deals} deal${d.deals > 1 ? 's' : ''} in stage</div>
                        <div class="tooltip-stat">Requirement: ${d.requirement}</div>
                    `;
                    tooltip.classList.add('visible');
                })
                .on('mousemove', function(event) {
                    const rect = container.getBoundingClientRect();
                    tooltip.style.left = (event.clientX - rect.left + 15) + 'px';
                    tooltip.style.top = (event.clientY - rect.top - 10) + 'px';
                })
                .on('mouseleave', function() {
                    d3.select(this).select('polygon')
                        .transition()
                        .duration(200)
                        .attr('filter', 'none')
                        .attr('transform', 'scale(1)');

                    tooltip.classList.remove('visible');
                });
        });

        // Legend bars
        const legendContainer = document.getElementById('d3-legend-bars');
        if (legendContainer) {
            legendContainer.innerHTML = legendData.map(d => `
                <div class="legend-bar-row">
                    <div class="legend-bar-track">
                        <div class="legend-bar-fill" style="width: 0%; background: ${d.color};" data-width="${d.percent}">
                            ${d.deals} deals
                        </div>
                    </div>
                    <span class="legend-bar-label">${d.label}</span>
                </div>
            `).join('');

            setTimeout(() => {
                document.querySelectorAll('.legend-bar-fill').forEach(bar => {
                    bar.style.width = bar.dataset.width + '%';
                });
            }, 800);
        }
    }

    // Initialize funnel when Principles view is shown
    const principlesNav = document.querySelector('[data-view="principles"]');
    if (principlesNav) {
        principlesNav.addEventListener('click', () => {
            setTimeout(initD3Funnel, 50);
        });
    }

    // Also init if principles is the default view
    if (document.getElementById('view-principles')?.classList.contains('active')) {
        initD3Funnel();
    }

    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const view = item.dataset.view;
            
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            
            document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
            document.getElementById('view-' + view).classList.add('active');
            
            document.getElementById('view-title').textContent = titles[view];
        });
    });

    document.querySelectorAll('.scorecard-tab').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.scorecard-tab').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const view = btn.dataset.view;
            if (view === 'team') {
                document.getElementById('team-scorecard').style.display = 'block';
                document.getElementById('individual-scorecard').style.display = 'none';
            } else {
                document.getElementById('team-scorecard').style.display = 'none';
                document.getElementById('individual-scorecard').style.display = 'block';
            }
        });
    });

    window.openDealModal = function(dealId) {
        const deal = deals[dealId];
        if (!deal) return;
        
        document.getElementById('modal-title').textContent = deal.name;
        
        let principlesHtml = deal.principles.map(p => `
            <div class="principle-row">
                <span class="name">${p.name}</span>
                <span class="principle-status ${p.status}">${p.status}</span>
            </div>
            ${p.note ? `<div style="font-size: 0.75rem; color: var(--gray); padding: 0.25rem 0 0.5rem; margin-left: 0;">${p.note}</div>` : ''}
        `).join('');
        
        const metCount = deal.principles.filter(p => p.status === 'met').length;
        
        document.getElementById('modal-body').innerHTML = `
            <div class="deal-header">
                <div>
                    <div class="deal-value">${deal.value}</div>
                    <div style="color: var(--gray); font-size: 0.9rem;">${deal.vertical}</div>
                </div>
                <div class="deal-meta">
                    <div><strong>${deal.stage}</strong></div>
                    <div>${deal.age} in pipeline</div>
                    <div>Owner: ${deal.owner}</div>
                </div>
            </div>
            
            <div class="card" style="margin-bottom: 1rem;">
                <div class="card-title">Next Step</div>
                <p>${deal.nextStep}</p>
            </div>
            
            <div class="card">
                <div class="card-title">Principles Assessment (${metCount}/8 confirmed)</div>
                <div class="principles-detail">
                    ${principlesHtml}
                </div>
            </div>
        `;
        
        document.getElementById('dealModal').classList.add('active');
    };

    window.closeDealModal = function() {
        document.getElementById('dealModal').classList.remove('active');
    };

    document.getElementById('dealModal').addEventListener('click', (e) => {
        if (e.target.id === 'dealModal') closeDealModal();
    });

    // Content Modal Functions
    window.openContentModal = function(title, content) {
        document.getElementById('content-modal-title').textContent = title;
        document.getElementById('content-modal-body').innerHTML = content;
        document.getElementById('contentModal').classList.add('active');
    };

    window.closeContentModal = function() {
        document.getElementById('contentModal').classList.remove('active');
    };

    document.getElementById('contentModal').addEventListener('click', (e) => {
        if (e.target.id === 'contentModal') closeContentModal();
    });

    // Phase Modal
    window.openPhaseModal = function(phaseNum) {
        const phase = window.DEMO_DATA.phases[phaseNum];
        if (!phase) return;

        let content = `
            <div class="modal-section">
                <h4>📎 Objective</h4>
                <p style="font-size: 0.9rem; color: #444;">${phase.objective}</p>
            </div>
            <div class="modal-section">
                <h4>✅ Exit Criteria</h4>
                <ul>${phase.exitCriteria.map(c => `<li>${c}</li>`).join('')}</ul>
            </div>
            <div class="modal-section">
                <h4>💡 Best Practices</h4>
                <ul>${phase.bestPractices.map(b => `<li>${b}</li>`).join('')}</ul>
            </div>
            <div class="modal-section">
                <h4>⚠️ Common Pitfalls</h4>
                <ul>${phase.pitfalls.map(p => `<li>${p}</li>`).join('')}</ul>
            </div>
        `;
        openContentModal(phase.name, content);
    };

    // Red Flags Modal
    window.openRedFlagsModal = function() {
        const flags = window.DEMO_DATA.redFlags;
        let content = flags.map(f => `
            <div class="red-flag-item">
                <h5>${f.name}</h5>
                <p>${f.description}</p>
                <div class="warning-signs"><strong>Warning Signs:</strong> ${f.warningSigns.join(' • ')}</div>
                <div class="action"><strong>Action:</strong> ${f.action}</div>
            </div>
        `).join('');
        openContentModal('Red Flags: Clients to Avoid', content);
    };

    // Discovery Questions Modal
    window.openDiscoveryModal = function() {
        const questions = window.DEMO_DATA.discoveryQuestions;
        let content = Object.keys(questions).map(category => `
            <div class="question-category">
                <h4>${category}</h4>
                <ul>${questions[category].map(q => `<li>"${q}"</li>`).join('')}</ul>
            </div>
        `).join('');
        openContentModal('Discovery Question Bank', content);
    };

    // Info Modals
    window.openInfoModal = function(type) {
        const info = window.DEMO_DATA.infoModals[type];
        if (!info) return;
        openContentModal(info.title, info.content);
    };

    // Escape key closes modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDealModal();
            closeContentModal();
        }
    });

    const ctx = document.getElementById('trendChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: chartData.labels,
            datasets: [
                {
                    label: 'Pipeline ($M)',
                    data: chartData.pipeline,
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    fill: true,
                    tension: 0.3
                },
                {
                    label: 'Bookings ($M)',
                    data: chartData.bookings,
                    borderColor: '#27ae60',
                    backgroundColor: 'transparent',
                    borderDash: [5, 5],
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    align: 'end'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: '#f0f0f0' }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });
});
