// Blue Ridge Industrial — Sales OS portal data.
// Repointed from the HCTS demo to the real Blue Ridge engagement. Every deal, KPI,
// phase, red flag, and discovery question traces to Blue Ridge's own playbook deck and
// 30-second commercials (C:/Dev/Client-Projects/360-consulting/cli/org-kb). The 8 guiding
// principles, the dartboard, and the pitfalls are 360's methodology and apply to any client;
// the deals, scorecard, process, value prop, and red flags are Blue-Ridge-specific.
window.DEMO_DATA = {
    password: 'blueridge2026',

    titles: {
        dashboard: 'Scorecard',
        pipeline: 'Pipeline Detail',
        principles: 'Guiding Sales Principles',
        dartboard: 'Ideal Client Profile',
        valueprops: 'Value Proposition',
        process: 'Sales Process',
        roles: 'Role Definitions',
        pitfalls: 'Common Pitfalls',
        metrics: 'Metrics Definitions'
    },

    deals: {
        stonegate: {
            name: 'Stonegate Logistics Park',
            vertical: 'Acquisition',
            value: '$42M',
            stage: 'Negotiation',
            age: '64 days',
            owner: 'Michael T.',
            nextStep: 'PSA redline + equity raise kickoff',
            principles: [
                { name: 'Integrity', status: 'met', note: 'Seller transparent about deferred maintenance from first tour' },
                { name: 'Financially Stable', status: 'met', note: 'Below-market rent roll, room to operate to value' },
                { name: 'Collaborative', status: 'met', note: 'Broker responsive, seller engaged in diligence' },
                { name: 'Know What They Want', status: 'met', note: 'Clear timeline and a compelling reason to sell' },
                { name: 'Integrated', status: 'met', note: 'Multi-tenant park, functional and well-located' },
                { name: 'Mission-Driven', status: 'partial', note: 'Seller is a fund winding down, motivation is liquidity' },
                { name: 'Win/Win', status: 'met', note: 'Expect to close at offer; non-refundable deposit on the table' },
                { name: 'Open Minded', status: 'met', note: 'Seller open to a quick close if terms hold' }
            ]
        },
        precision: {
            name: 'Precision HVAC Supply (tenant)',
            vertical: 'Leasing',
            value: '$1.8M',
            stage: 'Proposal',
            age: '31 days',
            owner: 'Nate L.',
            nextStep: 'Slow-roll rates until discovery complete',
            principles: [
                { name: 'Integrity', status: 'met', note: 'Straight about their growth timeline and budget' },
                { name: 'Financially Stable', status: 'met', note: 'Credit-conscious service business, pays on time' },
                { name: 'Collaborative', status: 'partial', note: 'Broker pushing for rates before discovery is done' },
                { name: 'Know What They Want', status: 'met', note: 'A/C warehouse, FT staff, minimal office' },
                { name: 'Integrated', status: 'met', note: 'Low-maintenance tenant, easy on the building' },
                { name: 'Mission-Driven', status: 'unknown', note: 'Not yet surfaced' },
                { name: 'Win/Win', status: 'met', note: 'Willing to sign 3yr+, values a long-term landlord' },
                { name: 'Open Minded', status: 'met', note: 'Receptive to the proven-process pitch' }
            ]
        },
        caldwell: {
            name: 'Caldwell Family Office (investor)',
            vertical: 'Investor',
            value: '$3.0M',
            stage: 'Discovery',
            age: '18 days',
            owner: 'Michael T.',
            nextStep: 'Send investor deck, focus on monthly reporting',
            principles: [
                { name: 'Integrity', status: 'met', note: 'Transparent about prior-deal experience and what soured' },
                { name: 'Financially Stable', status: 'met', note: 'HNWI, $20M+, repeat real-estate investor' },
                { name: 'Collaborative', status: 'met', note: 'Quick to engage, asked for the deck unprompted' },
                { name: 'Know What They Want', status: 'met', note: 'Wants consistent cash flow and transparency' },
                { name: 'Integrated', status: 'met', note: 'Understands deal structure, not a first-timer' },
                { name: 'Mission-Driven', status: 'partial', note: 'Driven by yield, not mission, but consistent' },
                { name: 'Win/Win', status: 'met', note: 'Wants the sponsor to succeed, not grind on fees' },
                { name: 'Open Minded', status: 'met', note: 'Open to scaling across multiple deals' }
            ]
        },
        westbrook: {
            name: 'Westbrook Industrial (off-market)',
            vertical: 'Acquisition',
            value: '$38M',
            stage: 'Qualification',
            age: '12 days',
            owner: 'Nate L.',
            nextStep: 'CoStar pull + back-of-napkin underwriting',
            principles: [
                { name: 'Integrity', status: 'unknown', note: 'Off-market, seller not yet fully engaged' },
                { name: 'Financially Stable', status: 'met', note: 'Functional asset, adjacent to KIP market' },
                { name: 'Collaborative', status: 'partial', note: 'Sourced via broker list, early contact only' },
                { name: 'Know What They Want', status: 'unknown', note: 'Reason to sell not yet confirmed' },
                { name: 'Integrated', status: 'met', note: 'Fits the ICP: multi-tenant, well-located' },
                { name: 'Mission-Driven', status: 'unknown', note: 'Too early' },
                { name: 'Win/Win', status: 'unknown', note: 'Pending seller engagement' },
                { name: 'Open Minded', status: 'unknown', note: 'Too early' }
            ]
        },
        lonestar: {
            name: 'Lone Star Distribution (tenant)',
            vertical: 'Leasing',
            value: '$2.1M',
            stage: 'Negotiation',
            age: '27 days',
            owner: 'Nate L.',
            nextStep: 'Hold rate to TIP occupancy target',
            principles: [
                { name: 'Integrity', status: 'met', note: 'Clear on what they can pay and why' },
                { name: 'Financially Stable', status: 'met', note: 'Sustained profitability, renewal history' },
                { name: 'Collaborative', status: 'met', note: 'Responsive through negotiation' },
                { name: 'Know What They Want', status: 'met', note: 'Distribution location, dock-high needs' },
                { name: 'Integrated', status: 'partial', note: 'Some fleet vehicles, parking pressure' },
                { name: 'Mission-Driven', status: 'unknown', note: 'Not surfaced' },
                { name: 'Win/Win', status: 'partial', note: 'Anchored on budget below market rate' },
                { name: 'Open Minded', status: 'met', note: 'Will do own TI to improve the space' }
            ]
        }
    },

    chartData: {
        labels: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'],
        pipeline: [68, 74, 81, 77, 92, 96, 88, 101, 104, 98, 112, 118],
        bookings: [0, 31, 0, 0, 42, 0, 0, 38, 0, 0, 31, 0]
    },

    phases: {
        0: {
            name: 'Phase 1: Initial Deal Screen',
            objective: 'Identify and prioritize acquisition targets that meet the Ideal Acquisition Profile before investing underwriting time. Build a healthy pipeline from broker lists, market presence, and off-market sourcing.',
            exitCriteria: [
                'Deal meets the ICP (size, building type, market)',
                'A reason to make money is identifiable (back-of-napkin)',
                'Likelihood of raising the investor equity fits the deal profile',
                'Seller is interested and engaged',
                'Added to the Monday board and prioritized',
                'Go / No-Go decision documented'
            ],
            bestPractices: [
                'Be on every relevant broker list and simply see the buildings in the market',
                'Run CoStar lists against the selected ICP criteria',
                'Prioritize ruthlessly: most deals die here at ~5% win',
                'Move fast on non-marketed deals; timing goes quick',
                'Send the unsolicited (very low) offer only where traction is possible'
            ],
            pitfalls: [
                'Underwriting a deal that never met the ICP',
                'Chasing sub-$20MM or over-$150MM deals outside the band',
                'Pursuing NYC sellers or weak / untrustworthy brokers',
                'Failing to log the deal on the Monday board',
                'Spending time on sellers with no compelling reason to sell'
            ]
        },
        1: {
            name: 'Phase 2: Financial Analysis / Qualified Offer',
            objective: 'Fully underwrite the deal, understand the competition, and submit a well-packaged qualified offer that differentiates Blue Ridge on certainty and process, not just price.',
            exitCriteria: [
                'Full underwriting / model complete',
                'Competition understood and a differentiation angle chosen',
                'Well-packaged proposal sent (cover letter, proven process, testimonials)',
                'Debt confirmation in hand',
                'Awarded the deal, or a follow-up timeline set if not'
            ],
            bestPractices: [
                'Differentiate on certainty of close, not the highest number',
                'Lead the package with the proven process and testimonials',
                'Confirm debt before the offer to back up certainty',
                'For non-marketed deals, go more 1-to-1 with the seller',
                'This phase wins ~50%: a clean package is the edge'
            ],
            pitfalls: [
                'Competing on price alone against lower cost-of-capital buyers',
                'A thin or generic offer package',
                'No debt confirmation behind the certainty claim',
                'Losing a non-marketed deal by being too transactional'
            ]
        },
        2: {
            name: 'Phase 3: Negotiation / Signature',
            objective: 'Convert the awarded deal into a signed PSA. Set up due diligence deliverables, define non-negotiables and give-aways, and begin the equity process.',
            exitCriteria: [
                'PSA sent and negotiated',
                'Non-negotiables, nice-to-haves, and give-aways defined',
                'Due diligence components requested',
                'Equity process kicked off',
                'PSA fully executed'
            ],
            bestPractices: [
                'Use the diligence deliverables to set up the rest of the deal',
                'Know your non-negotiables before you sit down',
                'Start the equity raise in parallel, not after',
                'Keep momentum; an awarded deal is not a closed deal',
                'This phase wins ~100% once awarded — protect it'
            ],
            pitfalls: [
                'Treating award as done and losing momentum',
                'Renegotiating terms that were already agreed',
                'Starting the equity raise too late',
                'Giving away a non-negotiable under time pressure'
            ]
        },
        3: {
            name: 'Phase 4: Due Diligence',
            objective: 'Execute the diligence requirements, line up debt facilities, run the equity raise, and complete tours, deposits, and loan finalization on the executed PSA.',
            exitCriteria: [
                'Due diligence requirements met',
                'Debt facilities lined up',
                'Equity raise progressing toward subscription',
                'Deposit posted',
                'Loans finalizing'
            ],
            bestPractices: [
                'Run diligence and the equity raise on parallel tracks',
                'Tour every space so the seller gets to know the team',
                'Keep the investor capital ahead of the close calendar',
                'Surface and solve unforeseen issues before they grow',
                'Quick responses to seller questions keep trust high'
            ],
            pitfalls: [
                'Letting the equity raise fall behind the close date',
                'Discovering diligence issues late',
                'Slow responses that erode seller confidence',
                'Under-touring and leaving the seller uncertain about the buyer'
            ]
        },
        4: {
            name: 'Phase 5: Closing',
            objective: 'With debt and equity lined up, execute loan docs, the operating agreement, bank accounts, and all remaining agreements to close the acquisition.',
            exitCriteria: [
                'Loan documents executed',
                'Operating agreement executed',
                'Bank accounts established',
                'All remaining agreements fully executed',
                'Asset handed to operations / property management'
            ],
            bestPractices: [
                'Run a clean closing checklist; nothing left to chance',
                'Confirm signature authority on every document',
                'Warm handoff to the operations and PM team',
                'Log the win as a testimonial for the next offer package',
                'Celebrate once the signature is actually complete'
            ],
            pitfalls: [
                'Missing a signature or authority gap at the last step',
                'No clean handoff to property management',
                'Failing to capture the win as a future testimonial',
                'Celebrating before the deal is truly closed'
            ]
        },
        5: {
            name: 'Post-Closing: Operations Handoff',
            objective: 'Transition the closed asset from the deal team to operations and property management, ensuring lease-up, reporting, and the investor experience start clean.',
            exitCriteria: [
                'Operations and PM briefed on the deal',
                'Lease-up plan in place against the occupancy target',
                'Monthly investor reporting cadence established',
                'Tenant onboarding underway',
                'Deal history documented for the team'
            ],
            bestPractices: [
                'Hand operations the full deal context, not just the keys',
                'Start the monthly investor report cadence immediately',
                'Drive lease-up toward the portfolio occupancy target',
                'Keep the principals reachable to investors post-close',
                'Document the deal so the next offer package is stronger'
            ],
            pitfalls: [
                'Throwing the asset "over the wall" to operations',
                'Delaying the first monthly investor report',
                'No clear lease-up plan against the occupancy KPI',
                'Losing the deal history that proves the track record'
            ]
        }
    },

    redFlags: [
        { name: 'Outside the Deal Band', description: 'Acquisition target falls outside the $30-50MM sweet spot — too small to matter or, for now, too large to take down.', warningSigns: ['Sub-$20MM deal size', 'Over-$150MM (for now)', 'Single-tenant with no upside', 'Incubator tenants under 2,000 sf'], action: 'Disqualify early; it does not fit the Ideal Acquisition Profile.' },
        { name: 'Heavy Office / Wrong Build', description: 'Property requires heavy office buildout or improvements outside Blue Ridge\'s functional-industrial thesis.', warningSigns: ['Heavy office buildouts', 'Improvements others won\'t make for the wrong reasons', 'Not a park setting', 'No dock doors / not functional'], action: 'Pass unless the unseen value clearly clears the cost.' },
        { name: 'Weak or Untrustworthy Broker', description: 'The broker on the deal has a poor track record, no history, or cannot actually move the transaction.', warningSigns: ['No history of closing', 'Door-opener / tour-guide only', 'Slow or inaccurate', 'Working competitive properties against you'], action: 'Proceed with caution; verify the broker can broker the deal.' },
        { name: 'NYC / Wrong-Geography Seller', description: 'Seller or asset sits outside Blue Ridge\'s invested or adjacent markets, raising execution and management risk.', warningSigns: ['NYC sellers', 'Market with no Blue Ridge presence', 'Far from current portfolio', 'No adjacency to existing markets'], action: 'Decline unless it is near a current market and the thesis holds.' },
        { name: 'No Compelling Reason to Sell', description: 'Seller has no real motivation or timeline, signalling a deal that will stall or never close.', warningSigns: ['No timeline', 'Testing the market only', 'Unrealistic price expectation', 'Will not engage on diligence'], action: 'Deprioritize; a deal without a reason to sell rarely closes.' },
        { name: 'Investor: Too Small / One-and-Done', description: 'Prospective investor is below the check-size threshold or has no appetite to invest beyond a single deal.', warningSigns: ['Sub-$100K investor', 'One-and-done mindset', 'First-time real-estate investor', 'Wants control of the investment'], action: 'Qualify out; the target is repeat $1M-$3M check sizes.' },
        { name: 'Investor: Risk-Averse / Non-Responsive', description: 'Prospective investor cannot tolerate the asset class or will not engage, creating a one-sided relationship.', warningSigns: ['Too many questions, risk-averse', 'Non-responsive', 'Not accountable', 'Looking to patch a bad prior deal'], action: 'Move on; the ideal investor has higher risk tolerance and trusts their judgment.' },
        { name: 'Tenant: Wrong Fit for the Building', description: 'Prospective tenant would strain the asset or carries credit and use risk Blue Ridge avoids.', warningSigns: ['Hazardous waste / heavy manufacturing', 'Poor financials, pays late', 'Unwilling to sign 3yr+', 'Big TI demands or wants caps'], action: 'Disqualify against the tenant ICP before negotiating rate.' },
        { name: 'Rate Before Discovery', description: 'Broker or tenant pushes for rates before qualification and discovery are complete, training the relationship to shop on price.', warningSigns: ['Broker requesting rates early', 'No discovery completed', 'Shopping multiple parks on price', 'No buy-in to the proven process'], action: 'Slow-roll the rate; show value and set expectations first.' }
    ],

    discoveryQuestions: {
        'Acquisition: Seller & Deal': [
            'What is the compelling reason to sell, and is there a timeline?',
            'Is this marketed or off-market, and how much information exists?',
            'What does the rent roll look like versus market?',
            'What improvements has the asset been starved of?',
            'Who else is at the table, and what is your decision criteria?',
            'Are you open to a non-refundable deposit in exchange for certainty?'
        ],
        'Leasing: Tenant Discovery': [
            'What is your decision process, and who needs to sign off?',
            'The last time you moved, what did that look like?',
            'What is your decision criteria, and how do you weight it?',
            'Are you expanding, contracting, or relocating, and on what timeline?',
            'What are your true space needs — size, docks, power, office?',
            'For each requirement, is it really needed (e.g. sprinklers, racking)?'
        ],
        'Investor: Qualify & Discover': [
            'Have you invested in commercial real estate before?',
            'What is the typical equity check you have seen?',
            'How have you made these investment decisions in the past?',
            'What have you liked — and not liked — about your last few investments?',
            'Do you typically see cash flow / quick returns?',
            'What kind of reporting are you used to?',
            'Funds or direct deals? Have you done illiquid investments?',
            'Sponsor, deal, or strategy — what is your highest priority?'
        ],
        'Decision Criteria & Motivation': [
            'What is your motivation for exploring this now?',
            'What does success look like for you on this deal?',
            'What outcomes are you personally hoping to achieve?',
            'How will you judge whether this was the right decision in 12 months?',
            'What is the cost or risk of doing nothing?'
        ],
        'Financial Impact & Returns': [
            'What returns or yield are you targeting?',
            'What is your hold-period and liquidity expectation?',
            'How important is monthly cash flow versus exit upside?',
            'What tax considerations matter for your structure?',
            'What reporting cadence do you need to stay comfortable?'
        ]
    },

    infoModals: {
        principles: {
            title: 'How to Use Guiding Principles',
            content: '<p><strong>During Discovery:</strong> Use these principles as a mental checklist when conducting initial conversations with sellers, tenants, and investors. Listen for indicators that align with or contradict them.</p><p><strong>During Qualification:</strong> Explicitly assess how well the prospect demonstrates these principles. A prospect may meet every demographic criterion but fail on these — that is a warning sign.</p><p><strong>When Making Go/No-Go Decisions:</strong> If a prospect demonstrates most of these principles, they are likely to become a strong, sustainable relationship. If multiple are absent, proceed with caution or disqualify.</p>'
        },
        dartboard: {
            title: 'The Dartboard Metaphor',
            content: '<p>Think of acquisition, leasing, and investor sourcing like throwing darts at a dartboard. The <strong>bullseye</strong> is the perfect fit, and the rings around it are varying degrees of alignment with the Ideal Client Profile.</p><p>The goal is not to hit the bullseye every time — that is unrealistic. But if we are on the board most of the time and in the inner rings often, we are positioned to win.</p><p>The dartboard sits on a piece of <strong>stained plywood</strong>. Darts landing on the plywood are the deals where nobody wins — heartburn, no margin, and a counterparty who blames us. The discipline is staying on the board.</p>'
        },
        scorecard: {
            title: 'About This Scorecard',
            content: '<p>This EOS-style scorecard tracks the <strong>leading indicators</strong> that predict Blue Ridge\'s sales success across acquisitions, leasing, and investor raising. Each metric has a weekly or annual goal.</p><p><strong>Green cells</strong> = On track (met goal)<br><strong>Red cells</strong> = Off track (missed goal)</p><p>Review weekly in the L10. When a metric is red for 2+ consecutive weeks, it becomes an Issue for IDS (Identify, Discuss, Solve).</p><p>The goal is not perfection — it is consistent, predictable activity that drives deal flow and occupancy.</p>'
        }
    },

    chatTips: {
        prefixes: [
            'Consulting the playbook...',
            'Reviewing the pipeline...',
            'Checking the ICP fit...',
            'Reviewing the deal stages...',
            'Analyzing the KPIs...',
            'Thinking about this one...'
        ],
        tips: [
            'A deal without a compelling reason to sell rarely closes.',
            'Slow-roll rates until discovery is complete — or you train them to shop you.',
            'Certainty of close beats the highest number against a lower cost of capital.',
            'An off-market deal moves fast; prioritize quickly or lose it.',
            'The ideal investor is a repeat $1M-$3M check, not a first-timer.',
            'Confirm debt before the offer — it backs up the certainty claim.',
            'Tour every space; a seller buys the buyer, not just the price.',
            'Start the equity raise in parallel with diligence, never after.',
            'Occupancy is the number that carries the dividend.',
            'A tenant unwilling to sign 3yr+ is usually the wrong tenant.',
            'Monthly reporting is the experience repeat investors stay for.',
            'Stay on the board: the plywood deals are the ones where nobody wins.'
        ]
    },

    chatPresets: [
        { label: 'Why is Stonegate stuck?', message: 'Why is the Stonegate Logistics Park deal stuck?' },
        { label: "Prep tomorrow's L10", message: "Prep me for tomorrow's L10 meeting. What KPIs are off track and what deals need discussion?" },
        { label: 'What deals are at risk?', message: 'What deals in our pipeline are at risk this week and why?' },
        { label: 'Something else on my mind...', message: null }
    ]
};
