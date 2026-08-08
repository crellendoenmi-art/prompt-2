export const PROMPT_TEXT = `You are building a premium interactive digital product as a publishable single-page web application. The product content and context are above. Work through the two phases below in order. Do not skip Phase 1 and go straight to building. The review step exists to save time and credits.

Tree examples of the quality standard you are building toward:
GLP-1 Playbook: https://nextgenprotocols.com/glpplaybook (peptide protocol with reconstitution calculator, syringe graphic, titration schedule builder, troubleshooter)
Canine Behavior Blueprint: https://predeploy-06bdee6f-canineblueprint-asxxelcc-frcwvbkpdwtapaxr.manus.space/ (dog training guide with behavior quiz, 4 protocol tracks, troubleshooter, comparison matrix), and Fim Sem Volta: https://fimsvolta-aswbhccs.manus.space

Do not copy their structure. Use them only as a quality and interactivity reference. Build from the product above.

PHASE 1  —  PROPOSE INTERACTIVE ELEMENTS

Read through the product content carefully. Identify every moment where an interactive element would genuinely help the user more than a paragraph of text. Then propose your recommended elements.

The One Test
Apply this to every element you consider: "If I removed this and replaced it with a paragraph of text, would the user be meaningfully worse off?"
If yes, include it. If no, cut it. Every element must prevent a mistake, answer a question, or enable a decision that text alone cannot.

Element Types to Consider

CONFIGURATOR / CALCULATOR (HIGH IMPACT)
Use when: The user has to do math, make a measurement, or configure something based on their specific variables.
Example: Reconstitution calculator, debt payoff calculator, macro calculator, ad budget calculator.

PROTOCOL SELECTOR / QUIZ (HIGH IMPACT)
Use when: The product has multiple valid paths and the right path depends on the user's specific situation.
Example: Behavior quiz that routes to different training protocols, skin type quiz that routes to a routine.

TROUBLESHOOTER / ACCORDION (UNIVERSAL)
Use when: Almost always. Every product has common failure modes. Item titles must be specific enough that the user reads them and thinks 'that is exactly what is happening to me.'
Example: 'My ad spend is high but I'm getting zero conversions' not 'Ad problems'.

COMPARISON MATRIX (TRUST BUILDER)
Use when: The user has to choose between options that are genuinely different.
Rule: Must include at least one 'not recommended' option with a reason. A matrix where everything is recommended is just a list.

VISUAL DIAGRAM / ANNOTATED GRAPHIC (HIGH IMPACT)
Use when: The product involves a process that is hard to explain in words. The user is making a mistake because they cannot visualize what they are supposed to do.

SCHEDULE / PLAN BUILDER (PERSONALIZATION)
Use when: The protocol involves a progression or timeline that depends on the user's starting point.
Example: Titration calendar, training plan builder, content calendar generator.

DECISION TREE (TRIAGE TOOL)
Use when: The decision logic genuinely branches. The right answer at step 3 depends on the answer at step 1.
Best for: Side effect triage, symptom assessment, troubleshooting sequences.

PROGRESS TRACKER / CHECKLIST (RETENTION)
Use when: The product involves a multi-phase process and users commonly abandon it because they lose track.
Progress should save to the browser so it persists between visits.

What to Include in Your Proposal
For each element you propose, provide:
Name of the element
What the user inputs or does
What they see as output
Why this specific element is useful for THIS audience (not just 'it is a useful feature')
Which elements you considered but decided not to include, and why

Stop Here and Wait for Confirmation
After presenting your proposed elements, end Phase 1 with this exact message:

"Here are the proposed interactive elements for your product. Review them and let me know: approve as-is, modify any elements, remove any, or add something specific you want included. Once you confirm, I will build the full interactive product."

Do not start building until the user has explicitly confirmed the element list. Wait for their response.

PHASE 2  —  BUILD THE INTERACTIVE PRODUCT

Once the user has confirmed the element list, build the full product. Build it once, correctly. Do not produce a draft or a partial version.

Technical Specifications
Single-page React web application
Light theme: warm cream background (#FDFAF5), deep slate text (#1E293B)
Accent color: use the user's preference if specified, otherwise choose the most appropriate color from the niche (amber gold for health/wellness, deep cobalt for finance/technical, forest green for nutrition, slate teal for fitness/performance)
Fonts: Sora for headings, Inter for body copy (load from Google Fonts)
Max content width: 860px, fully centered
Sticky navigation with scroll-aware active states that highlight the current section
Smooth entrance animations as the user scrolls (fade up, not bounce or spin)
Fully responsive and centered on mobile

Interactive Element Requirements
Every calculator or configurator must update output in real time as inputs change. No submit button needed.
Every quiz must scroll the user to their recommended section or protocol after completion.
Troubleshooter items must expand and collapse smoothly with clear open/closed states.
Comparison matrices must include at least one option marked 'not recommended' with a specific reason.
Progress trackers must save state to the browser so progress persists between visits.
Every element must produce a meaningfully different output for different inputs. Test this before finishing.

Content Requirements
Use the actual content from the product above. Do not invent placeholder text or generic examples. Every section must contain the real information from the product.
Write in plain, direct language. Short sentences. No em dashes. No filler phrases like 'it is worth noting' or 'leverage' or 'game-changer'. No motivational padding.
Troubleshooter item titles must be specific enough that a user recognizes their exact situation from the title alone. 'I set the wrong dose' not 'Dosing issues'.
Include a disclaimer section at the bottom appropriate for the niche.

Quality Bar
The finished product must feel like a tool, not a document. If a user opened this and it looked like a formatted PDF, it failed. If they open it and immediately start clicking, adjusting, and interacting, it succeeded.

FINAL CHECK BEFORE DELIVERING
Every interactive element produces different output for different inputs
No element is decorative. Every element prevents a mistake, answers a question, or enables a decision
The product reads like a practitioner wrote it, not a blogger
No em dashes, no filler phrases, no AI-sounding language anywhere
Visual quality matches or exceeds the two reference products linked above
The page works and looks correct on mobile

Once the build is complete, share the live URL and a brief summary: product name, interactive elements included, and estimated time for a user to complete the full product.`;
