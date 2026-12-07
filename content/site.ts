/**
 * NJPAP site content.
 *
 * All journal text and data lives here so it can be updated without touching
 * page layouts. Edit values below and the whole site updates.
 */

export const site = {
  name: "Nigeria Journal of Pure and Applied Physics",
  shortName: "NJPAP",
  host: {
    department: "Department of Physics",
    university: "The Federal University of Technology, Akure",
    short: "Department of Physics, FUTA",
  },
  tagline: "Advancing Physics, Inspiring Innovation, Impacting Society.",
  description:
    "Nigeria Journal of Pure and Applied Physics (NJPAP) publishes papers of the highest quality and significance in specific areas of physics, pure and applied. The journal content reflects core physics disciplines, but is also open to a broad range of topics whose central theme falls within the bounds of physics.",
  about:
    "Nigeria Journal of Pure and Applied Physics (NJPAP) is a peer-reviewed journal dedicated to advancing the frontiers of physics through the publication of high-quality research. The journal promotes the dissemination of innovative theories, methodologies, and findings that contribute to scientific knowledge and technological development.",
  url: "https://njpap.vercel.app",
  submissionUrl: "https://forms.gle/PufTc8qPHDVVwAoc6",
  frequency: "Quarterly",
  publishingModel: {
    name: "Open Access",
    summary:
      "NJPAP is a fully Open Access journal. All published articles are immediately and permanently free to read, download, share, and cite worldwide without subscription barriers.",
    details: [
      "Immediate free global access to all published articles upon online publication.",
      "Authors retain copyright of their work while granting NJPAP the right of first publication.",
      "Open Access publication is supported by the single Article Processing Charge (APC) payable only after peer review and formal acceptance.",
      "Wide dissemination increases visibility, readership, and citation impact for researchers across Nigeria and internationally.",
    ],
  },
  plagiarism: {
    maxSimilarity: "15%",
    summary:
      "NJPAP maintains strict publication ethics and zero tolerance for plagiarism, duplicate publication, or data fabrication. Every submitted manuscript is screened for similarity before peer review.",
    rules: [
      "The overall similarity index must not exceed 15% (excluding references, bibliographic metadata, and standard mathematical equations).",
      "No single source should contribute a disproportionate block of copied text; all borrowed ideas, data, or figures must be properly cited.",
      "Manuscripts with a similarity index above 15% are returned to authors for revision or desk-rejected prior to peer review.",
      "Simultaneous submission to another journal or republication of previously published material (including self-plagiarism) is strictly prohibited.",
    ],
  },
  guidelines: {
    intro:
      "Authors submitting to the Nigeria Journal of Pure and Applied Physics (NJPAP) must ensure their manuscript is original, unpublished, written in clear English, and formatted according to the guidelines below.",
    sections: [
      {
        title: "1. Manuscript Categories",
        items: [
          "Original Research Papers: Full-length reports of novel theoretical, computational, or experimental physics research.",
          "Review Articles: Comprehensive, critical syntheses of current developments in a pure or applied physics topic.",
          "Short Communications: Concise reports of timely, high-impact preliminary or focused findings.",
          "Technical Notes: Descriptions of new instruments, measurement techniques, software, or experimental setups.",
        ],
      },
      {
        title: "2. Title Page, Authors & Affiliations",
        items: [
          "Provide a concise, informative title that accurately reflects the study.",
          "List the full names and institutional affiliations (department, institution, city, and country) of all contributing authors—not only the corresponding author.",
          "Clearly identify the corresponding author with an active email address and phone number.",
          "State the manuscript category (Original Research, Review Article, Short Communication, or Technical Note).",
        ],
      },
      {
        title: "3. Abstract & Keywords",
        items: [
          "Include a standalone abstract of 150–250 words summarizing the objective, methodology, key quantitative findings, and main conclusion.",
          "Avoid citing references or undefined abbreviations inside the abstract.",
          "Provide 4–6 specific keywords immediately below the abstract to aid indexing and discoverability.",
        ],
      },
      {
        title: "4. Manuscript Structure & Formatting",
        items: [
          "Organize research papers into: Introduction, Theory / Materials & Methods, Results & Discussion, Conclusion, Acknowledgements, Conflict of Interest Statement, and References.",
          "Prepare manuscripts in Microsoft Word (.docx) or LaTeX (submitted as a single .zip archive containing the .tex source, .bib file, and all figure files).",
          "Use standard SI units throughout, number all equations sequentially in parentheses on the right margin, and define all symbols at first appearance.",
          "Use 12 pt readable font (e.g., Times New Roman), double line spacing, and numbered pages.",
        ],
      },
      {
        title: "5. Figures & Tables",
        items: [
          "Number figures (Fig. 1, Fig. 2, ...) and tables (Table 1, Table 2, ...) sequentially in the order cited in the text.",
          "Provide clear, self-explanatory captions: above each table and below each figure.",
          "Supply high-resolution figures (at least 300 DPI in PNG, TIFF, or vector EPS/PDF format) with legible axis labels and units.",
          "Where requested during submission, upload the main manuscript text, tables, and high-resolution figures as separate files.",
        ],
      },
      {
        title: "6. References & Citations",
        items: [
          "Cite all references accurately in the text and ensure every in-text citation appears in the reference list (and vice versa).",
          "Use a consistent academic physics reference style (numbered citations or author–year format) with full journal names/standard abbreviations, volume, page numbers, year, and DOI where available.",
          "Verify all URLs, DOIs, and author spellings before submission.",
        ],
      },
      {
        title: "7. Peer Review & Publication Ethics",
        items: [
          "All submissions undergo initial editorial screening (scope, formatting, and plagiarism check within the 15% similarity limit) followed by rigorous peer review.",
          "Authors must disclose all funding sources and any potential conflicts of interest.",
          "By submitting, authors confirm that all co-authors have approved the final manuscript and consented to its submission to NJPAP.",
        ],
      },
    ],
  },
  fees: {
    nigerian: { label: "Nigerian Authors", amount: "₦50,000" },
    international: { label: "International Authors", amount: "US$100" },
    per: "per accepted manuscript",
  },
  contact: {
    editorInChief: "Prof. J. S. Ojo",
    email: "njpap@futa.edu.ng",
    phone: "+234-806-653-2234",
    phoneHref: "+2348066532234",
    website: "www.njpap.futa.edu.ng",
    address: [
      "Nigeria Journal of Pure and Applied Physics (NJPAP)",
      "Department of Physics",
      "The Federal University of Technology, Akure",
      "Ondo State, Nigeria",
    ],
  },
  articleTypes: [
    "Original research papers",
    "Review articles",
    "Short communications",
    "Technical notes",
  ],
  researchAreas: [
    "Quantum physics",
    "Atomic and molecular physics",
    "Statistical physics, thermodynamics",
    "Communication/Atmospheric physics",
    "Nonlinear dynamical systems and modelling",
    "Fluid dynamics",
    "Information theory and computation",
    "Electronics, photonics, device physics",
    "Nanotechnology",
    "Nuclear physics",
    "Plasma physics",
    "Astrophysics and cosmology",
    "Biophysics",
    "Geophysics",
    "Material science and engineering",
    "Instrumentation",
    "Medical physics",
    "Environmental physics",
    "Theoretical and mathematical physics",
    "Condensed Matter Physics",
    "Interdisciplinary studies in physics",
  ],
  /**
   * Downloadable files. Set `href` to a file in /public/downloads (e.g.
   * "/downloads/njpap-template.docx") once available; `null` shows "coming soon".
   */
  downloads: {
    guidelines: null as string | null,
    template: null as string | null,
  },
  /**
   * Editorial board. Entries with `placeholder: true` are shown as
   * "to be announced" until the real list is provided.
   */
  editorialBoard: [
    {
      role: "Editor-in-Chief",
      name: "Prof. J. S. Ojo",
      affiliation:
        "Department of Physics, The Federal University of Technology, Akure",
      placeholder: false,
    },
    {
      role: "Managing Editor",
      name: "To be announced",
      affiliation: "",
      placeholder: true,
    },
    {
      role: "Associate Editor",
      name: "To be announced",
      affiliation: "",
      placeholder: true,
    },
    {
      role: "Associate Editor",
      name: "To be announced",
      affiliation: "",
      placeholder: true,
    },
    {
      role: "Editorial Board Member",
      name: "To be announced",
      affiliation: "",
      placeholder: true,
    },
    {
      role: "Editorial Board Member",
      name: "To be announced",
      affiliation: "",
      placeholder: true,
    },
  ],
} as const

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/research-areas", label: "Research Areas" },
  { href: "/call-for-papers", label: "Call for Papers" },
  { href: "/author-guidelines", label: "Author Guidelines" },
  { href: "/publication-fees", label: "Fees" },
  { href: "/editorial-board", label: "Editorial Board" },
  { href: "/contact", label: "Contact" },
] as const
