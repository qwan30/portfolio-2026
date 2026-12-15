import type { SecondaryProjectItem } from './portfolioData';

export const pharma: SecondaryProjectItem = {
  id: 'pharmamatch', title: 'PharmaMatch AI', category: 'Pharmacy procurement',
  statusBadge: 'Synthetic demo', role: 'Solo developer', period: 'Nov – Dec 2026',
  thesis: 'A supplier quotes 650 mg for a 500 mg request. What stops the wrong product from entering an order?',
  representativeImage: '/demos/conflict.webp', techStack: ['Go', 'Python', 'PostgreSQL', 'Qdrant'],
  proofChip: '11 identity checks', githubUrl: 'https://github.com/qwan30/pharmamatch-ai',
  caseStudy: {
    executiveSummary: 'I built a procurement workflow that separates finding a likely product from authorizing a purchase. The demo follows a conflicting quote and a separate verified order.',
    businessContext: 'Pharmacy staff compare supplier descriptions with catalog records before ordering.',
    problemStatement: 'Similar names can hide differences in strength or pack size.',
    systemConstraints: ['Preserve prior revisions', 'Require independent approval', 'Use synthetic data'],
    architecture: 'A Python worker retrieves candidates. A Go service checks the current PostgreSQL revision before accepting a match.',
    architectureHighlights: ['Verified identifiers and hybrid retrieval', 'Eleven identity checks before acceptance'],
    deepDecisions: [{title:'Keep ranking separate from approval', technique:'Revision checks', mechanism:'A correction creates a new revision. The service checks the current record again.', impact:'An earlier recommendation cannot authorize a changed quote.'}],
    failureModesAndTradeoffs: [{failureMode:'A close text match conflicts on strength.', mitigation:'Block the match and route it to review.', tradeOff:'Reviewers handle more ambiguous rows.'}],
    testingAndVerification: [{type:'Synthetic development run', details:'2,400 rows in four groups with stubbed services and score-based acceptance disabled.', result:'760 verified identifier matches and 1,640 rows routed to review.'}],
    deploymentAndObservability: ['Local demonstration with simulated dispatch and no payment processing.'],
    operationalOutcomes: ['The 650 mg quote is blocked. A separate order for 20 packs is reconciled against 2,000 units.'],
    gallery: [{url:'/demos/conflict.webp',title:'Reviewing a strength conflict'}],
  },
};

export const papers = [
  {
    id: '25199018', version: 'v6', date: '14 Dec 2026',
    title: 'When Similar Results Get Swapped: Editing Stale Numerical Claims Against Tables',
    question: 'Can a model correct an outdated score when the same number appears elsewhere in a table?',
    result: 'In 30 information retrieval examples, four local models made 162 incorrect, ambiguous or missing claims out of 240 with stale scores in the draft, compared with 57 out of 240 with placeholders.',
    limit: 'In a separate test on 30 SciGen excerpts, masking two known errors reduced repetitions of the planted values from 53/240 to 6/240 compared with direct editing. The test supplied the error locations. Finding them is a separate problem.',
    artifacts: 'Replay scripts, archived model outputs and analysis tables',
  },
  {
    id: '25198528', version: 'v6', date: '14 Dec 2026',
    title: 'Magnitude resolution in first-return forecasting',
    question: 'After maintenance, how much should a forecast rely on the load seen the last time a machine had the same label?',
    result: 'In a simulation, I scored each forecast against both a returning load and an unfamiliar one. Capping the adjustment reduced mean absolute error on returning loads by 10.6% compared with a calibrated rule that allowed only two adjustment sizes.',
    limit: 'This comparison used 65,536 fresh simulated pairs with magnitudes uniform on [0, 1.5]. Corrections at the cap cost more when the load was unfamiliar. A shift toward larger loads could exceed the error budget.',
    artifacts: 'CPU replay, simulation protocols, saved forecasts and outcomes',
  },
]

export const resumes = [
  ['Software Engineer', 'Backend systems, concurrency and data integrity', '/resumes/TranThanhQuan_SoftwareEngineer_Resume.pdf'],
  ['AI Engineer', 'Retrieval, document processing and model evaluation', '/resumes/TranThanhQuan_AIEngineer_Resume.pdf'],
]
