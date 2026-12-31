/**
 * Journal articles, from the client's editorial package of December 30, 2026.
 * They are the starting set: edit and add articles in /admin under Blog.
 * In a paragraph, "- " starts a bullet and "| a | b" is a table row.
 */
export type Link = { label: string; href: string };

export type Article = {
  slug: string;
  title: string;
  /** Title for search results and browser tabs. */
  seoTitle: string;
  description: string;
  standfirst: string;
  image: { src: string; alt: string };
  sections: { h: string; p: string[] }[];
  references: Link[];
  cta: Link;
  links: Link[];
};

export const published = "2026-12-31";

export const articles: Article[] = [
  {
    "slug": "crystalline-silica-countertops",
    "title": "Crystalline Silica in Countertops: Why Material Selection Matters",
    "seoTitle": "Crystalline Silica in Countertops: Porcelain vs Quartz",
    "description": "Understand crystalline silica in countertop materials, how porcelain compares with conventional quartz, and why professional exposure controls remain essential.",
    "standfirst": "A practical resource for designers, fabricators and everyone involved in responsible surface specification.",
    "image": {
      "src": "/img/kitchen-worktop.jpg",
      "alt": "Porcelain countertop with cooktop and faucet"
    },
    "sections": [
      {
        "h": "",
        "p": [
          "Choosing a countertop often begins with color, finish and price. But another question deserves a place in the conversation: what does the material contain, and what does that mean for the people who cut, shape and install it? Crystalline silica is a naturally occurring mineral present in many building materials. The occupational concern arises when dust from processing these materials can be inhaled. Design professionals and suppliers can support informed decisions by making accurate material information available at the earliest stage."
        ]
      },
      {
        "h": "What is respirable crystalline silica?",
        "p": [
          "Crystalline silica occurs in several mineral forms, including quartz. Fabricating a slab can generate dust as tools cut, grind, drill or polish it. Some particles are small enough to reach deep into the lungs. Exposure can cause serious illness, including silicosis, a progressive lung disease that cannot be cured. The updated 2026 OSHA/NIOSH countertop hazard alert emphasizes the risk for people working in manufacturing, fabrication and installation.",
          "The distinction between an intact countertop and the processing of a slab is important. Normal use of a finished surface is not the dust-generating process discussed in the alert. Repairs, modifications and demolition, however, can create new dust hazards. This is why material specification should never be separated from professional fabrication planning."
        ]
      },
      {
        "h": "How does composition differ?",
        "p": [
          "Florim publishes indicative ranges for several materials. Its general ceramic production data lists 15–25% crystalline silica, compared with 85–100% for conventional recomposed quartz in the same reference. These figures describe material composition, not the amount workers breathe.",
          "| Material | Indicative crystalline silica content",
          "| Conventional recomposed quartz | 85–100%",
          "| Florim ceramic products (general production) | 15–25%",
          "| Granite | 15–35%",
          "| Marble | 0–5%"
        ]
      },
      {
        "h": "Interpreting the numbers responsibly",
        "p": [
          "The comparison demonstrates why porcelain is worth evaluating alongside conventional high-silica engineered quartz. It does not establish that all porcelain contains the same amount of silica, that all engineered quartz has high silica content, or that a lower percentage always produces a lower exposure. Newer engineered products may use different compositions. Request the current safety data sheet for the exact product under consideration.",
          "FLORIM stone is not silica-free. Fabricators must evaluate dust exposure and use the controls required by the applicable OSHA standards and manufacturer instructions. Appropriate methods can include engineering controls, wet processing, ventilation, exposure assessment, training and respiratory protection where required. A material substitution cannot replace a professional exposure-control program."
        ]
      },
      {
        "h": "Making the conversation part of every project",
        "p": [
          "Architects and designers can ask for current safety information during material selection. Fabricators can evaluate their processes, document controls and verify which technical guidance applies. Builders and kitchen showrooms can coordinate decisions before slabs arrive, so the selected surface, planned installation and worksite practices are aligned.",
          "At Atelier Surfaces, we believe beautiful materials and transparent information belong together. If you are comparing porcelain with conventional quartz, request the relevant FLORIM stone documentation and discuss the specific application with your qualified fabrication partner.",
          "Explore FLORIM stone porcelain slabs and request product-specific technical information from our team. This article is educational and does not replace an occupational exposure assessment or applicable safety requirements."
        ]
      }
    ],
    "references": [
      {
        "label": "OSHA/NIOSH 2026 countertop hazard alert",
        "href": "https://www.cdc.gov/niosh/publications/numbered/2026-101.html"
      },
      {
        "label": "Florim crystalline silica guidance and safety sheets",
        "href": "https://www.florim.com/en/products/guides-and-technical-information/basic-information-on-crystalline-silica"
      },
      {
        "label": "OSHA 2026 silica controls summary",
        "href": "https://www.osha.gov/quicktakes/072226"
      }
    ],
    "cta": {
      "label": "Request technical information",
      "href": "/contact"
    },
    "links": [
      {
        "label": "FLORIM stone slabs",
        "href": "/florim-slabs"
      },
      {
        "label": "Porcelain slab collection",
        "href": "/porcelain-slabs"
      },
      {
        "label": "Why choose FLORIM stone",
        "href": "/blog/why-florim-stone"
      },
      {
        "label": "Technical downloads",
        "href": "/resources"
      }
    ]
  },
  {
    "slug": "why-florim-stone",
    "title": "Why Choose FLORIM Stone? A Different Approach to Architectural Surfaces",
    "seoTitle": "Why Choose FLORIM Stone Porcelain Slabs?",
    "description": "Explore seven reasons to consider FLORIM stone, from Italian design and large-format versatility to material transparency, maintenance and project specification.",
    "standfirst": "Italian porcelain, design flexibility and a more transparent approach to material selection.",
    "image": {
      "src": "/hero/golden-marble-kitchen.jpg",
      "alt": "Cooking on a golden marble-effect countertop"
    },
    "sections": [
      {
        "h": "",
        "p": [
          "A surface should do more than complement a room. It must work within the architecture, meet the demands of daily use and support a realistic fabrication plan. FLORIM stone brings a sophisticated interpretation of natural materials together with the versatility of large-format porcelain. For projects where the surface itself is central to the design, that combination can make it a compelling choice."
        ]
      },
      {
        "h": "1. Material composition and transparency",
        "p": [
          "Porcelain is made from mineral-based raw materials through ceramic manufacturing. Florim reports an indicative crystalline silica range of 15–25% for its ceramic products, substantially below the 85–100% range it cites for conventional recomposed quartz. These are general composition comparisons; product-specific safety documents and exposure assessment remain essential. FLORIM stone is not silica-free and requires appropriate dust controls during fabrication."
        ]
      },
      {
        "h": "2. Large format and design continuity",
        "p": [
          "The FLORIM stone collection is designed for design flexibility across worktops, furniture and other approved applications. Broad slab formats can make a dramatic pattern visible across a kitchen island or extend a quieter surface from a countertop into a backsplash. The design opportunity comes from planning the whole layout, including seams, veining and edge details, before material is cut."
        ]
      },
      {
        "h": "3. A wide architectural palette",
        "p": [
          "Marble-inspired designs can offer expressive veins, while stone looks and quieter contemporary finishes lend themselves to more minimal spaces. The practical starting point is not the most dramatic image in a catalog; it is the relationship between the slab, cabinetry, lighting, flooring and the intended atmosphere. View full-slab photography as well as samples."
        ]
      },
      {
        "h": "4. Performance in everyday use",
        "p": [
          "Florim describes its porcelain surfaces as resistant to stains, heat and scratching, with straightforward routine maintenance. No surface is indestructible. Finishes and edges should be handled appropriately, and users should follow the manufacturer’s care instructions rather than relying on assumptions about durability."
        ]
      },
      {
        "h": "5. Indoor and outdoor possibilities",
        "p": [
          "A thoughtfully chosen porcelain product can make an indoor kitchen feel connected to an outdoor entertaining space. Specify only products and assemblies approved for the exposure and conditions of the project. Supporting structure, installation and movement need to be considered by the design and installation team."
        ]
      },
      {
        "h": "6. Professional specification and fabrication",
        "p": [
          "Surface success depends on more than the slab. Appropriate equipment, qualified fabricators, seam layout, substrate support and edge design can all influence the quality of the completed work. The manufacturer provides technical resources for fabricators and designers. Review them early, rather than waiting until the material is on the cutting table."
        ]
      },
      {
        "h": "7. Access to the material and the right information",
        "p": [
          "The most beautiful specification is useful only if the selected material can be procured on time and suits the intended use. Atelier Surfaces helps professionals explore FLORIM stone designs, request samples, discuss product information and verify availability for their projects. Whether a kitchen is being planned in Georgia or a designer is researching slabs from another market, the first step is a specific project inquiry.",
          "When comparing porcelain with other materials, consider appearance, expected use, care, fabrication and total project requirements. FLORIM stone is a distinctive option, not a universal solution for every application.",
          "Discover our FLORIM stone porcelain slabs and share the details of your project with Atelier Surfaces. Our team can confirm eligible supply options, product information and current availability."
        ]
      }
    ],
    "references": [
      {
        "label": "Florim crystalline silica guidance and safety sheets",
        "href": "https://www.florim.com/en/products/guides-and-technical-information/basic-information-on-crystalline-silica"
      },
      {
        "label": "OSHA/NIOSH 2026 countertop hazard alert",
        "href": "https://www.cdc.gov/niosh/publications/numbered/2026-101.html"
      },
      {
        "label": "FLORIM stone official brand page",
        "href": "https://www.florim.com/en/company/brand/florim-stone"
      },
      {
        "label": "FLORIM stone collection information",
        "href": "https://www.florim.com/en/products/all-collections/stone"
      },
      {
        "label": "Florim cleaning and technical guides",
        "href": "https://www.florim.com/en/products/guides-and-technical-information/cleaning-and-maintenance"
      },
      {
        "label": "Florim technical downloads",
        "href": "https://www.florim.com/en/download"
      },
      {
        "label": "Florim fabricator resources",
        "href": "https://www.florim.com/en/services-for-professionals/solutions-for/stonemasons"
      }
    ],
    "cta": {
      "label": "Explore FLORIM slabs",
      "href": "/florim-slabs"
    },
    "links": [
      {
        "label": "Crystalline silica in countertops",
        "href": "/blog/crystalline-silica-countertops"
      },
      {
        "label": "Specifying large-format porcelain",
        "href": "/blog/specifying-porcelain-slabs"
      },
      {
        "label": "Porcelain slab collection",
        "href": "/porcelain-slabs"
      }
    ]
  },
  {
    "slug": "specifying-porcelain-slabs",
    "title": "The Architect’s Guide to Specifying Large-Format Porcelain Slabs",
    "seoTitle": "How to Specify Large-Format Porcelain Slabs",
    "description": "A practical guide to specifying porcelain slabs: application, thickness, finish, vein layout, fabrication, project coordination and product availability.",
    "standfirst": "A specification-first approach for architects, interior designers, builders and fabricators.",
    "image": {
      "src": "/img/kitchen-tall.jpg",
      "alt": "Stone-effect porcelain kitchen"
    },
    "sections": [
      {
        "h": "",
        "p": [
          "Large-format porcelain can simplify the material palette of an interior while expanding the scale at which designers can work. The best results begin long before installation, with a coordinated specification that addresses application, appearance, technical requirements and procurement. This guide outlines the questions to resolve with the manufacturer and fabrication team before committing to a slab."
        ]
      },
      {
        "h": "Start with the application and exact product",
        "p": [
          "A countertop, shower wall, exterior panel and dining table place different demands on their materials and supporting systems. Identify the intended application first. Confirm that the selected product, thickness and finish are suitable for the intended use. Consult the current manufacturer technical documentation, not simply a generic description of porcelain.",
          "Dimension and thickness influence layout, weight, handling, support and fabrication. For Atelier’s 12mm slab inventory, verify the actual dimensions and thickness for each color and finish. Do not extrapolate a countertop specification to an unrelated wall or flooring product."
        ]
      },
      {
        "h": "Design seams before selecting slab quantities",
        "p": [
          "A digital rendering may show uninterrupted veining, but a real installation is governed by individual slab dimensions, cutting orientation and usable material. Consider the length and width of the island, panel or wall; where openings occur; and whether a waterfall edge or continuous backsplash is important. Ask the fabricator to review seam position and slab yield while the design can still be adjusted.",
          "Where bookmatching or vein continuity is part of the concept, verify the manufacturer’s available patterns and inventory. Full-slab images help the team see how adjacent pieces are likely to relate. A small sample is useful for finish and color, but it cannot communicate the entire pattern."
        ]
      },
      {
        "h": "Evaluate the finish in the actual design context",
        "p": [
          "A surface that looks luminous in studio lighting may behave differently next to a south-facing window, dark cabinet or warm artificial lighting. Examine samples with the project’s other materials. Consider cleaning, visibility of fingerprints and reflections, and application-specific requirements. For wet floors or other demanding locations, verify applicable performance requirements with the manufacturer and project professionals."
        ]
      },
      {
        "h": "Coordinate fabrication, safety and installation",
        "p": [
          "Specify edges, cutouts, openings, support and substrate conditions with an experienced fabricator. The chosen system and installation details must be consistent with product documentation. Use professional handling and installation practices appropriate to the slab and its dimensions.",
          "Review occupational dust hazards in planning. Product composition provides one piece of information; actual exposure and controls must be evaluated by the responsible employer. Manufacturer documentation and the applicable OSHA requirements remain essential."
        ]
      },
      {
        "h": "Confirm lead times before final approval",
        "p": [
          "A well-documented specification should identify the exact product and finish, quantity, anticipated delivery window and project destination. Ask whether matching slabs or replacement material can be sourced. The fabrication partner should determine slab quantities using actual layouts, tolerances and yield.",
          "Keep approvals coordinated: design intent, verified slab identification, fabricator review, product documentation, site readiness and procurement schedule. A change in slab or finish should prompt a check of technical and visual requirements before substitution."
        ]
      },
      {
        "h": "A project checklist",
        "p": [
          "- Exact material, color, finish and product identifier; verified thickness and dimensions.",
          "- Intended application, substrate and support reviewed by qualified professionals.",
          "- Full-slab imagery, approved seam layout and quantity confirmed.",
          "- Current technical and safety documentation; delivery and handling coordination.",
          "Atelier Surfaces welcomes product and specification inquiries from architects, designers, builders and fabricators. Share the drawings or project outline with our team so we can help identify relevant FLORIM stone options and documentation."
        ]
      }
    ],
    "references": [
      {
        "label": "Florim technical downloads",
        "href": "https://www.florim.com/en/download"
      },
      {
        "label": "Florim cleaning and technical guides",
        "href": "https://www.florim.com/en/products/guides-and-technical-information/cleaning-and-maintenance"
      },
      {
        "label": "Florim fabricator resources",
        "href": "https://www.florim.com/en/services-for-professionals/solutions-for/stonemasons"
      },
      {
        "label": "OSHA/NIOSH 2026 countertop hazard alert",
        "href": "https://www.cdc.gov/niosh/publications/numbered/2026-101.html"
      },
      {
        "label": "Florim crystalline silica guidance and safety sheets",
        "href": "https://www.florim.com/en/products/guides-and-technical-information/basic-information-on-crystalline-silica"
      }
    ],
    "cta": {
      "label": "Request specification support",
      "href": "/contact"
    },
    "links": [
      {
        "label": "Porcelain slab collection",
        "href": "/porcelain-slabs"
      },
      {
        "label": "FLORIM stone slabs",
        "href": "/florim-slabs"
      },
      {
        "label": "Trade accounts",
        "href": "/trade/apply"
      },
      {
        "label": "Crystalline silica in countertops",
        "href": "/blog/crystalline-silica-countertops"
      },
      {
        "label": "Why choose FLORIM stone",
        "href": "/blog/why-florim-stone"
      }
    ]
  },
  {
    "slug": "choosing-a-porcelain-slab-supplier",
    "title": "How to Choose a Porcelain Slab Supplier for Your Next Project",
    "seoTitle": "How to Choose a Porcelain Slab Supplier | Trade Guide",
    "description": "What to ask a porcelain slab supplier about inventory, technical data, samples, procurement and delivery coordination for US residential and commercial projects.",
    "standfirst": "A procurement guide for design and construction professionals across the United States.",
    "image": {
      "src": "/img/home-marble-table.jpg",
      "alt": "Marble-effect porcelain island seen from above"
    },
    "sections": [
      {
        "h": "",
        "p": [
          "The right slab supplier can make the difference between a smooth material selection process and a project slowed by uncertainty. For architects, builders, fabricators and kitchen and bath showrooms, selecting a supplier is not simply a matter of comparing products. It is about knowing what can be sourced, when it can arrive and whether the information needed for professional specification is readily available."
        ]
      },
      {
        "h": "Ask about real inventory",
        "p": [
          "An attractive online catalog does not necessarily mean every color, finish or thickness is available. Ask which products are currently held in stock, which are special order and how frequently availability is updated. If a project requires multiple slabs, verify that suitable quantities can be reserved and that visual variation is considered.",
          "A useful supplier can explain what is verified today and what must be confirmed with the manufacturer or warehouse. For interstate projects, share the destination ZIP code and delivery schedule early in the conversation; supply territory, freight and handling arrangements may affect the available options."
        ]
      },
      {
        "h": "Evaluate the quality of product information",
        "p": [
          "Look for exact collection names, color and finish identification, full-slab photography, dimensions, thickness and manufacturer resources. Clear product information reduces the chances of designers and fabricators working from different assumptions. Ask for care guidance, relevant technical sheets and current safety documentation for the specific material."
        ]
      },
      {
        "h": "Understand the distinction between supplier and fabricator",
        "p": [
          "A slab distributor supplies materials and coordinates procurement. The fabricator brings specialized equipment and fabrication expertise to turn those slabs into installed components. Depending on the project, these services may be offered by separate companies. Before choosing a supplier, identify who is responsible for drawings, templates, fabrication, delivery, site installation and warranty communication.",
          "Do not assume that a slab’s apparent suitability for a photograph guarantees an approved installation. Successful work requires the right product, substrate, supports and installation system."
        ]
      },
      {
        "h": "Consider sample access and project support",
        "p": [
          "Small samples are helpful for finish and color approval, but full-slab imagery becomes important when a design has pronounced veining or directional patterns. Ask whether the supplier can provide images of the actual product or current inventory, when available. Review the selected slab with the fabrication team before cuts are approved."
        ]
      },
      {
        "h": "Compare the total procurement experience",
        "p": [
          "A purchase decision should consider availability, delivery options, communication, special-order requirements, slab quantities and technical information. Clarify which delivery and handling services are included before finalizing a project schedule. A reliable relationship becomes especially valuable when several projects are being specified at once."
        ]
      },
      {
        "h": "Five questions for a trade supplier",
        "p": [
          "- Can you confirm the exact product, finish, thickness and quantity available?",
          "- Can I review current technical and safety documents and request samples?",
          "- How do you handle reservations, delivery estimates and special orders?",
          "- What information does my fabricator need before procurement?",
          "- Can you confirm whether the project location is in an eligible supply market?",
          "Atelier Surfaces focuses on supporting professionals who specify and work with architectural surfaces. Starting with our FLORIM stone selection, we help customers explore available porcelain slab designs and coordinate project-specific material inquiries.",
          "For your next project, share the intended application, desired look, estimated quantity, ZIP code and timing. We can then confirm appropriate products and discuss eligible supply options. Contact Atelier Surfaces to request samples, verify availability or inquire about a trade account."
        ]
      }
    ],
    "references": [
      {
        "label": "Florim technical downloads",
        "href": "https://www.florim.com/en/download"
      },
      {
        "label": "Florim fabricator resources",
        "href": "https://www.florim.com/en/services-for-professionals/solutions-for/stonemasons"
      }
    ],
    "cta": {
      "label": "Open a trade account",
      "href": "/trade/apply"
    },
    "links": [
      {
        "label": "Trade program",
        "href": "/trade"
      },
      {
        "label": "Porcelain slab collection",
        "href": "/porcelain-slabs"
      },
      {
        "label": "FLORIM stone slabs",
        "href": "/florim-slabs"
      },
      {
        "label": "Contact us",
        "href": "/contact"
      },
      {
        "label": "Specifying large-format porcelain",
        "href": "/blog/specifying-porcelain-slabs"
      }
    ]
  },
  {
    "slug": "italian-design-florim-stone",
    "title": "Made in Italy: The Design Philosophy Behind FLORIM Stone",
    "seoTitle": "Italian Design & Craftsmanship Behind FLORIM Stone",
    "description": "Discover the Italian material design philosophy behind FLORIM stone and how large-format porcelain translates stone-inspired aesthetics into architectural interiors.",
    "standfirst": "A closer look at the aesthetic heritage and ceramic craftsmanship shaping architectural porcelain.",
    "image": {
      "src": "/img/florim-italy.jpg",
      "alt": "Florim production site in Italy"
    },
    "sections": [
      {
        "h": "",
        "p": [
          "Italian design has long treated materials as part of a building’s identity. The surface is not merely a finish: it shapes how light moves through a room, how different elements relate and how a space feels over time. FLORIM stone brings that attention to material expression into large-format porcelain, interpreting natural stone and contemporary surface effects through ceramic design."
        ]
      },
      {
        "h": "From natural inspiration to ceramic design",
        "p": [
          "Marble and natural stone have distinctive visual characteristics: the orientation of veins, the transitions between colors and the way texture interacts with light. FLORIM stone’s collections reinterpret those characteristics in porcelain. Rather than reproducing the uniqueness of geological stone, these designs offer a curated visual language that can be applied across the architectural palette.",
          "A designer might use an expressive marble-inspired surface as the visual center of a kitchen, or select a quiet stone look for a composition in which furniture and light take the lead. The result depends on the specific material and the relationships between all of the finishes."
        ]
      },
      {
        "h": "Why scale changes the result",
        "p": [
          "Large-format slabs make it possible to experience a pattern at architectural scale. A vein may travel visibly across a kitchen island or provide direction across a vertical wall. A muted design may create continuity between components that would otherwise be visually separate. The quality of the final composition depends on how the slabs are laid out, cut and assembled.",
          "Reviewing full-size images and samples together can help designers understand both the broad composition and the detail. Plan where transitions, seams and edges will be visible before the project reaches fabrication."
        ]
      },
      {
        "h": "A material made through ceramic technology",
        "p": [
          "Porcelain surfaces begin with mineral-based raw materials and ceramic production processes. Florim describes its Italian porcelain offerings as designed and produced in Italy. The combination of technical manufacturing and aesthetic development allows designers to choose among different interpretations of stone, color and texture."
        ]
      },
      {
        "h": "Designing for the way spaces are used",
        "p": [
          "In a kitchen, a surface is part of an everyday working environment. In a reception area, it introduces a first impression. In a bathroom, it can create a sense of quiet continuity. Different settings invite different surface decisions, and the appropriate material is the one that supports the intended function as well as the aesthetic brief.",
          "Florim’s porcelain technical information describes resistance to stains and heat, ease of maintenance and a range of possible applications. Always refer to the selected product’s current specifications and care requirements. Consider practical needs such as edge impact, surface cleaning, installation conditions and suitability for the intended environment."
        ]
      },
      {
        "h": "An informed material choice",
        "p": [
          "Responsible specification means being clear about composition, available documents, limitations and installation needs. Florim publishes technical resources and material information, including crystalline silica guidance. Designers and fabricators should evaluate these alongside the aesthetic qualities of a chosen surface.",
          "Atelier Surfaces brings this material-focused approach to the architectural surface selection process. We view the slab as the starting point for a conversation about the entire project: the cabinetry, the architectural details, the intended use and how the design will translate into fabricated elements.",
          "Explore our FLORIM stone porcelain collection and discover the surface character that best complements your project. Our team welcomes sample requests and product inquiries."
        ]
      }
    ],
    "references": [
      {
        "label": "FLORIM stone official brand page",
        "href": "https://www.florim.com/en/company/brand/florim-stone"
      },
      {
        "label": "FLORIM stone collection information",
        "href": "https://www.florim.com/en/products/all-collections/stone"
      },
      {
        "label": "Florim US product and design site",
        "href": "https://usa.florim.com/"
      },
      {
        "label": "Florim crystalline silica guidance and safety sheets",
        "href": "https://www.florim.com/en/products/guides-and-technical-information/basic-information-on-crystalline-silica"
      },
      {
        "label": "Florim cleaning and technical guides",
        "href": "https://www.florim.com/en/products/guides-and-technical-information/cleaning-and-maintenance"
      }
    ],
    "cta": {
      "label": "Discover the FLORIM collection",
      "href": "/collection"
    },
    "links": [
      {
        "label": "FLORIM stone slabs",
        "href": "/florim-slabs"
      },
      {
        "label": "Why choose FLORIM stone",
        "href": "/blog/why-florim-stone"
      },
      {
        "label": "Specifying large-format porcelain",
        "href": "/blog/specifying-porcelain-slabs"
      },
      {
        "label": "Porcelain slab collection",
        "href": "/porcelain-slabs"
      }
    ]
  },
  {
    "slug": "porcelain-commercial-hospitality",
    "title": "Beyond the Home: Porcelain Slabs in Hospitality, Retail and Commercial Architecture",
    "seoTitle": "Porcelain Slabs for Hospitality & Commercial Architecture",
    "description": "Explore large-format porcelain for hospitality, retail and commercial interiors, including reception desks, feature walls and coordinated architectural surfaces.",
    "standfirst": "Designing memorable spaces with coordinated materials and project-specific performance.",
    "image": {
      "src": "/img/home-dining-table.jpg",
      "alt": "Dining table on a marble-effect porcelain floor"
    },
    "sections": [
      {
        "h": "",
        "p": [
          "Commercial interiors reveal the importance of materials at a different scale. A hotel lobby can communicate its identity before a guest checks in. A restaurant can set the tone for an experience through the relationship between lighting, texture and furniture. A retail environment can give its products a distinct backdrop. Large-format porcelain offers architects and designers a versatile surface option for these settings."
        ]
      },
      {
        "h": "Reception desks and hospitality spaces",
        "p": [
          "A reception desk is often the first physical point of contact with a hotel or commercial environment. A large-format porcelain surface can give the desk a sculptural appearance or help it relate to surrounding walls and furniture. Carefully planned details, slab layouts and coordinated finishes are what make these elements read as part of the architecture.",
          "In guest suites, the appearance of a vanity or adjoining wall can support the design theme without introducing an entirely different material palette. Coordinate with the fabricator and installation team before specifying particular horizontal and vertical uses."
        ]
      },
      {
        "h": "Restaurant and lounge interiors",
        "p": [
          "A bar, service counter or feature wall can help define a restaurant’s atmosphere. Bold veining may provide visual movement in an otherwise restrained room, while darker stone-inspired finishes can make a lounge feel more intimate. In a functional setting, confirm appropriate product performance, cleaning requirements and installation details for the exact application.",
          "For surfaces associated with food preparation or specialized commercial use, verify the project’s hygiene, regulatory and material requirements with the responsible professionals rather than assuming that a residential worktop specification is sufficient."
        ]
      },
      {
        "h": "Retail and workplace environments",
        "p": [
          "Retail spaces need materials that complement merchandise and reinforce brand character. Porcelain may be considered for selected display counters, wall accents and reception elements. A workplace can benefit from continuity in a reception area, conference room or shared amenity. Design the complete assembly so the surface is supported and detailed for expected use."
        ]
      },
      {
        "h": "Why project coordination matters",
        "p": [
          "A commercial project may involve many decision-makers: an owner, architect, interior designer, contractor, fabricator and procurement team. Material selections need to be accurately communicated throughout the project. Review dimensions, finish, quantity and intended applications; confirm requirements for slip resistance, wet areas, fire performance, structural support and other relevant conditions with the project professionals where applicable.",
          "For repeated installations, such as multiple guest bathrooms or reception areas, coordinate slab yield, visual variation and procurement timing. Request current product documentation and a realistic delivery plan. Where the intended application is outside the material’s documented suitability, seek an appropriate alternative."
        ]
      },
      {
        "h": "Build a consistent material palette",
        "p": [
          "Think about where an architectural surface will be seen, how it will meet adjoining elements and what the space needs from the material. Use full-slab imagery and physical samples in design development. Coordinate seam locations and repeated patterns so that material transitions are intentional.",
          "Atelier Surfaces welcomes inquiries from architects, interior designers, commercial contractors and fabricators seeking large-format porcelain for distinctive projects. Share project scope, intended application, target schedule and delivery location so our team can review products, documentation and eligible supply options.",
          "Discover our FLORIM stone selection and explore how porcelain can contribute to a unified architectural design."
        ]
      }
    ],
    "references": [
      {
        "label": "FLORIM stone official brand page",
        "href": "https://www.florim.com/en/company/brand/florim-stone"
      },
      {
        "label": "Florim US product and design site",
        "href": "https://usa.florim.com/"
      },
      {
        "label": "FLORIM stone collection information",
        "href": "https://www.florim.com/en/products/all-collections/stone"
      },
      {
        "label": "Florim technical downloads",
        "href": "https://www.florim.com/en/download"
      },
      {
        "label": "Florim cleaning and technical guides",
        "href": "https://www.florim.com/en/products/guides-and-technical-information/cleaning-and-maintenance"
      },
      {
        "label": "Florim fabricator resources",
        "href": "https://www.florim.com/en/services-for-professionals/solutions-for/stonemasons"
      }
    ],
    "cta": {
      "label": "Discuss commercial project requirements",
      "href": "/contact"
    },
    "links": [
      {
        "label": "Porcelain slab collection",
        "href": "/porcelain-slabs"
      },
      {
        "label": "FLORIM stone slabs",
        "href": "/florim-slabs"
      },
      {
        "label": "Trade program",
        "href": "/trade"
      },
      {
        "label": "Specifying large-format porcelain",
        "href": "/blog/specifying-porcelain-slabs"
      }
    ]
  }
];
