/* Site lists. Edit this file when you add a page or an experience. */

/* Buttons in the bottom bar, in order. id = file name without .html */
const PAGES = [
  { id: "index",        name: "Home" },
  { id: "experiences",  name: "Experiences" },
  { id: "competencies", name: "Competencies" },
  { id: "contact",      name: "Contact" },
];

/* Experiences, in order. id = file name in experiences/ without .html
   Cover photo = images/<id>-1.jpg, or add cover: "name.jpg" */
const EXPERIENCES = [
  { id: "faem", file: "faem_research", title: "Failure-Aware Episodic Memory", tag: "Research" },
  { id: "suas", file: "suas_competition", title: "Autonomous Aircraft for SUAS", tag: "Competition" },
  { id: "pqc", file: "post_quantum_crypto", title: "Post-Quantum Cryptography", tag: "Research" },
  { id: "c2pa", file: "c2pa_revocation", title: "C2PA Certificate Revocation", tag: "Research" },
  { id: "thrust-stand", file: "thrust_stand", title: "Dynamic Thrust Test Stand", tag: "Hardware" },
  { id: "enes101", file: "enes101_teaching", title: "Teaching ENES 101", tag: "Teaching", cover: "ENES101Class.jpg" },
];

/* Program area popups on Home. List the experience ids to show in each one.
   An empty list [] shows "Coming soon". */
const AREAS = [
  { id: "research",          name: "Research",            show: ["faem", "pqc", "c2pa"] },
  { id: "global",            name: "Global Perspectives", show: [] },
  { id: "interdisciplinary", name: "Interdisciplinarity", show: [] },
  { id: "service",           name: "Service",             show: [] },
  { id: "entrepreneurship",  name: "Entrepreneurship",    show: [] },
];
