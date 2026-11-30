export const news = [
  {
    date: 'Nov 2026',
    text: 'Preprint "Necessary for What?" on demographic disclosure to LLM synthetic respondents is on arXiv.',
    link: 'https://arxiv.org/abs/2611.20606',
  },
  {
    date: 'Nov 2026',
    text: 'Submitted "Necessary for What?" to FAccT 2027.',
  },
  {
    date: 'Oct 2026',
    text: 'Submitted "How Do Stylistic Rewrites Impact Inference-Time Computation?" to ACL ARR.',
  },
  {
    date: 'Jul 2026',
    text: 'Joined the NLPSA Lab at Academia Sinica as a full-time research assistant.',
  },
  {
    date: 'May 2026',
    text: 'Graduated from Vassar College with an A.B. in Computer Science and a minor in Statistics.',
  },
]

export const publications = [
  {
    title: 'Necessary for What? Auditing Demographic Disclosure to LLM Synthetic Respondents',
    authors: 'Aspen Wang and Lun-Wei Ku.',
    venue: 'Preprint, arXiv:2611.20606.',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2611.20606' },
      { label: 'code', href: 'https://github.com/aspenywang/necessary-for-what' },
    ],
    details:
      'When an LLM already sees a respondent\'s own survey answers, does telling it their demographics make synthetic respondents more faithful? Across eleven open-weight models on ISSP and OpinionQA, disclosure recovers only a small share of real group differences, compresses their magnitudes, and moves estimates mostly in a common direction, while standard average metrics often fail to show which group-level conclusions are right.',
  },
  {
    title: 'How Do Stylistic Rewrites Impact Inference-Time Computation?',
    authors: 'G. Lakshmanan*, A. Taki*, Aspen Wang*, and F. Suya.',
    venue: 'Submitted to ACL ARR (Oct. 2026). *Equal contribution.',
  },
  {
    title: 'Ambiguity Is Not Noise: Calibrating Semi-Supervised Learning Where Annotators Disagree',
    authors: 'A. Taki*, Aspen Wang*, G. Lakshmanan, and F. Suya.',
    venue: 'In revision for ICML 2027. *Equal contribution.',
  },
]

export const ongoing = [
  {
    title: 'Expert vs. crowd LLM forecasting',
    description:
      'When should an LLM forecast a collective outcome as a single expert, and when should it simulate a crowd? Studied on referenda and U.S. ballot measures. (NLPSA Lab)',
  },
  {
    title: 'Authorship of the Chikubashō',
    description:
      'Computational approaches to a disputed authorship question in medieval Japanese didactic writing, with Prof. Pier Carlo Tommasi. (Vassar)',
  },
]

export const experiences = [
  {
    title: 'Research Assistant @ NLPSA Lab, Academia Sinica',
    description: 'Responsible AI and LLMs as synthetic respondents.',
    details: 'Advised by Prof. [Lun-Wei Ku](https://homepage.iis.sinica.edu.tw/pages/lwku/). (Jul 2026 - Present)',
    tags: ['responsible AI', 'LLM evaluation', 'computational social science'],
  },
  {
    title: 'Research Assistant @ ACM Lab, UNC Chapel Hill',
    description: 'Data harmonization for neuroimaging.',
    details: 'At the [ACM Lab](https://www.acmlab.org/), with Prof. [Guorong Wu](https://www.med.unc.edu/psych/people/guorong-wu-phd-2). (Spring 2026 - Summer 2026)',
    tags: ['AI4Science', 'machine learning'],
  },
  {
    title: 'Research Intern @ University of Tennessee, Knoxville',
    description: 'Trustworthy ML and LLM reasoning.',
    details: 'With Prof. [Fnu Suya](https://eecs.utk.edu/people/fnu-suya). (May 2025 - Present)',
    tags: ['trustworthy ML', 'LLM reasoning'],
  },
  {
    title: 'Research Assistant @ Vassar College',
    description: 'Computational analysis of premodern Japanese texts.',
    details: 'With Prof. [Pier Carlo Tommasi](https://www.vassar.edu/faculty/ptommasi). (May 2025 - Present)',
    tags: ['digital humanities', 'NLP'],
  },
  {
    title: 'Summer Intern @ [Depositar Lab](https://lab.depositar.io/), Academia Sinica',
    description: 'Research data infrastructure for digital archives.',
    details: 'On the [depositar](https://data.depositar.io/) research data repository, with Dr. [Tyng-Ruey Chuang](https://homepage.iis.sinica.edu.tw/~trc/public/). (Summer 2024)',
    tags: ['research data', 'digital archives'],
  },
]

export const teaching = [
  {
    title: 'Teaching Assistant @ Vassar College',
    courses: ['CMPU 331 Compilers (2025-2026)', 'CMPU 145 Foundations of Computer Science (2025-2026)'],
  },
]
