import Index from "../../../components/BlogDetails/Index";
import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";

// ✅ FAQ data keyed by slug — add more slugs here as needed
const FAQ_SCHEMAS: Record<string, { name: string; text: string }[]> = {
  "warehouse-and-industrial-lighting-in-dubai-how-to-reduce-energy-costs": [
    {
      name: "How can industrial lighting solutions reduce energy costs?",
      text: "Industrial lighting solutions reduce energy costs by combining advanced fixtures with optimised system design. LED lighting consumes significantly less power while delivering higher output. In addition, zoning, occupancy sensors, and daylight integration ensure lighting is used only where needed, lowering electricity and maintenance costs.",
    },
    {
      name: "Why are LED industrial lighting solutions preferred in warehouses?",
      text: "LED industrial lighting solutions are widely preferred because they are designed for continuous operation in demanding environments. They offer longer lifespans, consistent light output, and minimal maintenance compared to traditional systems. LEDs also generate less heat, which reduces cooling loads in large warehouses. Their ability to provide uniform illumination across high ceilings and wide spaces makes them ideal for improving visibility.",
    },
    {
      name: "What role does lighting project management play in industrial facilities?",
      text: "Lighting project management ensures that all stages of a lighting upgrade or installation are properly planned and executed. It involves coordinating design, procurement, installation, and testing to ensure systems meet operational requirements. Effective project management helps avoid delays and prevents cost overruns.",
    },
    {
      name: "What factors affect the industrial lighting systems?",
      text: "Performance is influenced by layout planning, fixture quality, environmental conditions, and maintenance schedules. Poorly planned layouts can result in uneven illumination, while low-quality fixtures shorten system lifespan. In UAE facilities specifically, heat, dust, and humidity are additional variables that must be addressed through appropriate industrial LED lighting UAE specifications. Regular maintenance and proper system design are essential to maintain consistent lighting output.",
    },
  ],
  "lighting-solutions-uae-architects-interior-designers": [
    {
      name: "What are lighting solutions in the UAE?  ",
      text: "Lighting solutions encompass the design, planning, and implementation of lighting systems developed to meet the architectural, functional, and regulatory requirements of a specific project or building type.",
    },
    {
      name: "Why are lighting consultants important in UAE projects?",
      text: "Lighting consultants bring specialist knowledge of design methodology, local compliance requirements, energy performance standards, and product specification that generalist teams often lack. Their involvement typically results in better outcomes at lower long-term cost. ",
    },
    {
      name: "What are the latest lighting trends in the UAE?  ",
      text: "Smart and automated systems, sustainable lighting solutions, human-centric design, and BIM integration are among the most significant trends shaping the sector in 2025 and 2026. ",
    },
    {
      name: "How do I choose a lighting design company in the UAE? ",
      text: "Evaluate UAE-specific experience, portfolio breadth, technical and creative capability, and the company's approach to collaboration with wider project teams. References from comparable projects are the most reliable basis for comparison. ",
    },
  ],
  "architectural-lighting-design-uae-projects": [
    {
      name: "What is the difference between lighting design and architectural lighting design?",
      text: "General lighting design addresses illumination requirements. Architectural lighting design integrates light as a deliberate design element, coordinated with the architecture, interiors, and building systems to enhance the spatial experience and long-term performance of the project.",
    },
    {
      name: "How does architectural lighting design impact user experience?",
      text: "Light shapes how people perceive and move through a space, how comfortable they feel, and the overall impression the environment creates. Spaces with considered lighting feel coherent and purposeful. Those without it rarely do, regardless of how well other design elements have been executed.",
    },
    {
      name: "Is architectural lighting design important for small projects or only large developments? ",
      text: "The principles apply at every scale. A poorly lit small space is often more noticeable than a poorly lit large one. Even modest residential or commercial projects benefit from structured lighting planning, particularly where energy performance and quality of finish matter to the client.",
    },
    {
      name: "Can poor lighting design affect energy consumption?",
      text: "Directly and measurably. Over-specified systems, inefficient fixture selection, and the absence of lighting controls all contribute to unnecessary energy use. A professionally designed system, built around energy performance as a core objective, consistently delivers lower consumption and more manageable operating costs over its lifetime.",
    },
  ],
  "lighting-trends-2026-uae": [
    {
      name: "What are the biggest lighting trends in 2026?",
      text: "Smart automation, human-centric design, sustainable LED systems, AI integration, and architectural lighting design as a defining element of luxury spaces are the key trends shaping the sector this year.",
    },
    {
      name: "Why are smart lighting solutions becoming popular in Dubai?",
      text: "Smart lighting solutions deliver significant energy savings, greater user flexibility, and integration with wider building management platforms, aligning directly with both operational efficiency objectives and premium experience expectations.",
    },
    {
      name: "What makes sustainable lighting solutions important in the UAE?",
      text: "Rising energy costs, green building certification requirements, and national sustainability targets all drive demand for sustainable lighting solutions UAE projects must deliver to meet regulatory and client expectations.",
    },
    {
      name: "How does architectural lighting design improve luxury spaces?",
      text: "Architectural lighting design transforms light from a background utility into a deliberate design element that enhances textures, defines spatial hierarchy, and creates a visual identity that elevates the overall quality of the environment.",
    },
    {
      name: "What is human-centric lighting?",
      text: "Human-centric lighting refers to indoor lighting solutions UAE designers specify to support occupants' natural circadian rhythms by varying colour temperature and intensity across the day, improving comfort, wellbeing, and productivity.",
    },
    {
      name: "How do lighting consultants support modern projects?",
      text: "Lighting consultancy Dubai services provide technical design expertise, energy performance analysis, cross-discipline coordination, and commissioning support, ensuring that the final outcome matches the original design intent.",
    },
    {
      name: "What are the benefits of indoor and outdoor lighting solutions UAE?",
      text: "Indoor lighting solutions UAE projects deliver improved comfort, energy efficiency, and compliance with green building standards. Outdoor lighting solutions UAE developers specify enhance architectural identity, extend the usability of exterior spaces, and are built to perform reliably under the region's demanding environmental conditions.",
    },
  ],
  "why-lighting-project-management-matters": [
    {
      name: "What is lighting project management?",
      text: "Lighting project management is the structured process of planning, coordinating, and overseeing all stages of a lighting project, from initial design through procurement and installation to final commissioning and handover.",
    },
    {
      name: "What does a lighting project manager do?",
      text: "A lighting project manager is responsible for aligning design intent with on-site execution, coordinating between all project stakeholders, managing timelines and budgets, and ensuring that quality standards are maintained throughout the project lifecycle.",
    },
    {
      name: "What are the key responsibilities in lighting project management?",
      text: "Core responsibilities include project planning and scheduling, procurement coordination, contractor management, on-site supervision, quality control, risk identification, and progress reporting throughout each stage of the project.",
    },
    {
      name: "When should you involve a lighting project manager in a project?",
      text: "The earlier the better. Involving a lighting project manager at the planning stage, rather than during or after design, allows risks to be identified early, timelines to be set realistically, and the full scope of coordination to be established before construction begins.",
    },
  ],
  "why-businesses-need-lighting-solutions-provider-uae": [
    {
      name: "What does a lighting solutions company actually do?",
      text: "A professional lighting solutions company covers strategy, design, product specification, smart controls integration, energy optimisation, installation coordination, commissioning, and ongoing maintenance planning. It is a full-service engagement, not simply the supply of fixtures, and the scope of involvement typically spans the entire project lifecycle from initial brief to post-handover support.",
    },
    {
      name: "Why should a business hire a professional provider instead of a general contractor?",
      text: "A specialist lighting provider brings technical depth in photometrics, compliance, controls, and energy performance that general contractors do not carry as a core competency. The result is better-specified products, fewer installation problems, and a lighting environment that performs as designed rather than requiring correction after handover. "
    },
    {
      name: "How do I know if a lighting provider is compliant with UAE regulations?",
      text: "Confirm that products meet UAE.S 5015 minimum energy efficiency standards and carry ESMA energy labelling. Ask the provider for evidence of DEWA-compliant installations on comparable projects and verify that they are familiar with any green building requirements applicable to your development.."
    },
    {
      name: "Is it worth paying more for an experienced lighting provider?",
      text: "Yes, consistently. When energy savings, fixture lifespan, reduced maintenance, and the avoided cost of rework are factored into the total, an experienced provider with properly specified products typically costs less over the life of a project than a cheaper alternative that underdelivers on performance or compliance."
    },
    {
      name: "What industries need lighting solutions in the UAE?",
      text: "Retail, F&B, hospitality, commercial offices, residential and mixed-use developments, healthcare facilities, and industrial and warehousing environments all depend on professional lighting for compliance, safety, energy cost control, and the quality of experience they deliver to customers, guests, patients, and employees."
    },
    {
      name: "Are LED lighting solutions suitable for commercial buildings?",
      text: "LED is the standard specification for commercial projects across the UAE, offering measurable energy savings, longer fixture lifespans, and direct alignment with ESG commitments and green building certification requirements. Most UAE regulatory frameworks either mandate or strongly incentivise LED adoption across commercial and public developments."
    }
  ],
  "how-weather-effects-outdoor-lighting-uae": [
    {
      name: "What weather conditions affect outdoor lighting the most in the UAE?",
      text: "Sustained extreme heat, airborne dust and sand, and coastal humidity are the three primary stressors for outdoor lighting systems in the UAE. Heat accelerates driver degradation and lumen depreciation. Dust can infiltrate poorly sealed housings and reduce light output, while humidity and salt-laden coastal air can cause corrosion and condensation-related failures. Fixtures specified without accounting for all three conditions may underperform their rated lifespans in the UAE environment."
    },
    {
      name: "What IP rating is best for outdoor lighting in the UAE?",
      text: "IP65 is the recommended minimum for most UAE outdoor applications, providing full dust protection and resistance to low-pressure water jets. For exposed locations, coastal projects, and areas subject to high-pressure cleaning, IP66 or IP67 provides more appropriate protection. Ground-recessed and poolside fixtures should be specified at IP67 or above. The right rating depends on the specific exposure level and use of each location within the project."
    },
    {
      name: "Can extreme heat reduce the lifespan of outdoor LED lighting?",
      text: "Yes, significantly. LED drivers are particularly sensitive to heat, and sustained operating temperatures above manufacturer assumptions can accelerate component degradation, reduce electrical efficiency, and shorten the point at which fixtures reach the end of their useful life. Proper thermal management through heat sink design, fixture placement, and, where necessary, remote driver housing can help mitigate this, but heat remains one of the most significant factors affecting LED lifespan in the UAE climate."
    },
    {
      name: "What materials are best for weatherproof outdoor lighting fixtures?",
      text: "Powder-coated or marine-grade aluminium housings, tempered glass lenses, UV-stabilised polycarbonate where plastic is required, and stainless-steel fixings and hardware provide a strong combination of durability against heat, UV, dust, and moisture exposure. Each material addresses specific environmental challenges, and the right combination depends on the site location, exposure level, and aesthetic requirements of the installation."
    },
    {
      name: "Does humidity affect outdoor lighting performance in coastal areas like Dubai?",
      text: "Yes. Salt-laden coastal air accelerates corrosion on connectors, fixings, and external hardware, while day-to-night temperature variations can create condensation inside fixture housings. Coastal projects in Dubai and Abu Dhabi require fixtures specified with marine-grade materials, appropriate IP ratings, and breather valves or fully sealed housings to manage these conditions effectively throughout the installation's operational life."
    }
  ],
  "indoor-lighting-mistakes-dubai": [
    {
      name: "What is the 3-lighting rule?",
      text: "The 3-lighting rule combines ambient, task, and accent lighting in every room instead of relying on a single source. It creates depth, flexibility, and comfort that one fixture alone cannot provide, and it is the foundation of every well-considered interior lighting scheme."
    },
    {
      name: "What is the 5'7\" lighting rule?",
      text: "The 5'7\" rule suggests centering wall-mounted fixtures at approximately eye level, around 5 feet 7 inches from the floor, for balanced and flattering light. It is a practical guideline that should be adjusted based on ceiling height and the specific function of the room."
    },
    {
      name: "What is bad lighting called?",
      text: "Harsh, unbalanced, or uncomfortable lighting is commonly referred to as glare or visual discomfort lighting. It is typically caused by undiffused bulbs, excessive brightness, or light reflecting off hard and glossy surfaces that are common in Dubai interiors."
    },
    {
      name: "What are common failures for light fixtures?",
      text: "Common failures include flickering from loose connections or dimmer incompatibility, premature bulb burnout, LED driver failure, and corrosion in humid environments. In Dubai, heat and humidity make these failures significantly more frequent in low-quality components than in milder climates."
    },
    {
      name: "What are common interior design mistakes to avoid?",
      text: "Beyond lighting, common mistakes include poor furniture scale for the room, ignoring natural light and traffic flow, and inconsistent colour temperature across connected spaces. Lighting mistakes are among the most common and most fixable issues in Dubai home interiors."
    },
    {
      name: "What is the 3-5-7 rule in interior design?",
      text: "The 3-5-7 rule places fixtures at three height bands: around 30 inches for task lighting, 50 inches for ambient wall lighting, and 70 inches for accent or decorative fixtures. Used alongside the 3-lighting rule, it creates visual balance and spatial depth across a room."
    },
    {
      name: "How can I fix harsh overhead lighting in a Dubai villa?",
      text: "Add diffusers or shades to reduce direct glare, introduce layered ambient, task, and accent lighting rather than relying on the overhead fixture alone, and install a dimmer for brightness control across different times of day and different uses of the space."
    },
    {
      name: "Where can I find indoor lighting consultants in Dubai?",
      text: "Microlights offers indoor lighting consultation across Dubai and the UAE, covering room-by-room lighting plans, fixture selection, and energy efficiency assessments for residential and commercial projects of every scale."
    }
  ],
  "lighting-design-dubai-before-concept-stage": [
    {
      name: "When should a lighting designer be appointed on a Dubai project?",
      text: "A lighting designer should be appointed at concept stage, before ceiling layouts, MEP coordination, and power distribution are fixed. Involvement at this stage allows the designer to influence the decisions that determine what is possible later. Appointing a lighting designer after concept freeze significantly limits the scope and increases the likelihood of compromises at handover."
    },
    {
      name: "What is the difference between a lighting designer and a lighting supplier?",
      text: "A lighting designer plans how light will function within a space: the layout, the control strategy, the lux levels, the colour temperature, and the relationship between natural and artificial sources. A lighting supplier provides the products that deliver the design. Microlights provides both, with an in-house design team working alongside the supply and project management function. The two roles are complementary but not interchangeable."
    },
    {
      name: "How long does lighting design take for a commercial fit-out in the UAE?",
      text: "The timeline depends on the project scale, the number of zones, and the complexity of the control strategy. Smaller fit-outs with straightforward briefs move faster than large multi-zone or mixed-use developments. The client review and approval process between stages is typically the most significant variable. Contact the Microlights design team for an estimated timeline based on your specific project scope."
    },
    {
      name: "What information should I give a lighting designer at the start?",
      text: "The most useful starting information is the project brief, the floor plan with ceiling heights, the interior design concept and material palette, the applicable compliance framework, the budget range, and the programme. If the MEP consultant has already issued preliminary drawings, sharing these at the start avoids duplication of effort and helps the designer identify ceiling and power constraints early."
    },
    {
      name: "Which colour temperature is best for retail and restaurants?",
      text: "For retail, a colour temperature between 3000K and 4000K with a CRI of 90 or above is generally recommended to render product colours accurately under artificial light. For restaurants and F&B environments, warmer tones between 2700K and 3000K with dimmable controls suit the day to evening transition most formats require. These are general guidelines. The right choice for a specific project depends on the brand, the interior palette, and the operational pattern of the space."
    },
    {
      name: "Do lighting products in the UAE need certification?",
      text: "Yes. Products installed in the UAE must meet MoIAT energy efficiency requirements. For projects pursuing green building certification under Al Sa'fat, Estidama, or LEED, there are additional lighting performance requirements that affect product selection and system design. Specifying products that carry the appropriate certification protects the project at the approval stage and the client post-handover."
    }
  ],
  "bespoke-lighting-solutions-vs-off-the-shelf-products": [
    {
      name: "What are bespoke lighting solutions?",
      text: "Bespoke lighting solutions are lighting systems designed around the specific spatial, technical, and aesthetic requirements of a project rather than selected from a standard catalogue. The process covers fixture specification, light level calculations, control strategy, and coordination with the architecture and interior design. The starting point is the brief, not a product brochure."
    },
    {
      name: "Is bespoke lighting more expensive than off-the-shelf lighting?",
      text: "The upfront cost per fixture is typically higher for bespoke specification. However, the total cost across the life of the installation, accounting for energy consumption, maintenance intervals, and replacement frequency, generally favours bespoke on projects in demanding conditions or where lighting quality directly affects commercial performance. The relevant comparison is lifetime cost, not unit price."
    },
    {
      name: "Does bespoke lighting mean every fitting is custom-made?",
      text: "Not necessarily. A bespoke lighting solution means that every specification decision is made around the requirements of the project rather than adapted from a standard range. Some fixtures within a bespoke scheme may be drawn from an existing product range; others may be manufactured specifically for the project. The defining characteristic is that the design leads the product selection, not the other way around."
    },
    {
      name: "Which spaces benefit most from bespoke lighting?",
      text: "Retail stores, restaurants, hotel lobbies, hospitality venues, luxury residential developments, and architecturally prominent commercial interiors benefit most from bespoke specification. Any environment where lighting directly affects customer experience, brand perception, or product presentation, and where the installation needs to perform reliably across a long operational life, is a strong candidate for a bespoke approach."
    },
    {
      name: "What is the difference between custom lighting design and off-the-shelf lighting?",
      text: "Custom lighting design is the process of developing a lighting strategy around the specific requirements of a space, covering layout, specifications, controls, and performance targets. Off-the-shelf lighting is the selection of products from a standard range to meet general illumination requirements. The difference is between designing for the space and selecting for availability."
    },
    {
      name: "How do I choose a lighting design company in the UAE?",
      text: "Look for a company with a verifiable portfolio of completed projects in your sector, an in-house design team rather than a reseller model, demonstrated technical expertise in lux calculations and controls, and end-to-end capability from concept through to installation and post-handover support. Experience with UAE-specific conditions, including climate, compliance requirements, and project timelines, is an important differentiator in this market."
    }
  ],
  "outdoor-lighting-hotels-resorts-uae": [
    {
      name: "What colour temperature works best for resort outdoor lighting?",
      text: "Warm colour temperatures between 2700K and 3000K suit most outdoor zones in a hotel or resort, including landscape, pathways, pool surrounds, and dining areas, with facades and canopies extending to 3500K where the architecture benefits from a crisper tone. Consistency across zones is as important as the specific temperature chosen: mixing warm and cool sources across the same property creates a visually fragmented appearance that is immediately noticeable after dark."
    },
    {
      name: "How do you light a hotel pool safely?",
      text: "IP68-rated underwater LED fixtures running on a safety extra-low voltage (SELV) supply provide the safest and most reliable pool illumination. Perimeter deck lighting should be positioned at low angles to minimise glare across the water surface and provide adequate illumination for wet surfaces without creating direct glare for swimmers. Light levels on pool edges and steps should meet the minimum requirements specified for the project jurisdiction."
    },
    {
      name: "Which outdoor fixtures last in the UAE’s coastal climate?",
      text: "Marine-grade or powder-coated aluminium housings, stainless steel fixings, IP65 ingress protection as a minimum (IP66 for exposed facades and IP67 or above for ground-recessed and poolside fittings), and LED drivers specified for high-ambient-temperature operation provide the best combination of durability in UAE coastal conditions. Standard outdoor products rated for temperate climates degrade significantly faster under sustained heat, salt air, and humidity."
    },
    {
      name: "How can hotels reduce outdoor lighting energy costs?",
      text: "Astronomical scheduling, time-based dimming after peak hours, LED retrofit of older installations, and occupancy-linked controls in lower-traffic outdoor areas all deliver measurable reductions in outdoor lighting energy consumption. Smart control systems that allow different scenes across the evening avoid the energy waste of maintaining full output levels throughout the night."
    },
    {
      name: "When should a lighting designer be involved in a hotel project?",
      text: "A lighting designer should be involved before the landscape and hardscape are finalised, ideally at concept stage alongside the architect and interior designer. Early involvement allows pathway and feature lighting to be integrated into the ground plane and planting rather than applied over a completed landscape, which produces better results and avoids the surface-mounted compromises that late involvement typically forces."
    }
  ],
  "outdoor-lighting-regulations-dubai": [
    {
      name: "Do I need approval for outdoor or facade lighting in Dubai?",
      text: "Yes, in most cases. Facade lighting, illuminated signage, and externally visible architectural lighting on commercial and mixed-use developments in Dubai typically require approval as part of the building permit process with Dubai Municipality and, where applicable, the relevant master developer. Dynamic or media facade lighting is subject to additional controls. Confirm the specific requirements for your project type and location at the start of the design process."
    },
    {
      name: "What does Al Sa'fat require for external lighting?",
      text: "Al Sa'fat requires that external lighting uses energy-efficient light sources, operates under automatic controls such as timers, photocells, or dimming systems, and stays within limits on external lighting energy use. Silver Sa'fa has been the minimum standard for all new buildings in Dubai since October 2020. The specific credits and thresholds applicable to a project depend on its classification and the rating level being targeted. Confirm current requirements against the Dubai Municipality Al Sa'fat documentation before finalising the lighting specification."
    },
    {
      name: "Are there light pollution rules in Dubai?",
      text: "Dubai's outdoor lighting guidance addresses glare control, light spill onto neighbouring properties, and the prevention of sky glow through upward-directed light. Shielded, downward-facing fixtures and controlled beam angles are the standard design response. Coastal sites with proximity to beach areas may have additional constraints related to marine wildlife sensitivity, particularly on beachfront resort and residential developments."
    },
    {
      name: "Who approves emergency lighting on outdoor escape routes?",
      text: "Emergency and exit lighting on external escape routes is subject to the UAE Fire and Life Safety Code, administered by Dubai Civil Defence. The specific requirements depend on the building classification, occupancy, and the configuration of escape routes. Dubai Civil Defence approval should be sought during the design stage, with the emergency lighting design submitted as part of the fire and life safety documentation package."
    },
    {
      name: "How can a lighting consultant help with compliance?",
      text: "A lighting consultant familiar with Dubai's regulatory framework identifies the applicable authority requirements at concept stage, prepares the photometric calculations and documentation needed for submission, and ensures that product specifications meet IP, certification, and energy efficiency standards before procurement begins. Early involvement consistently reduces approval delays and avoids the redesign costs that result from compliance requirements being identified after the scheme is developed."
    }
  ],
  "custom-lighting-design-dubai": [
    {
      name: "What is custom lighting design?",
      text: "Custom lighting design plans the lighting around one specific space, its use, and its brand, then selects fittings to match. It covers layout, light levels, colour temperature, fittings, and dimming, and can use standard, adapted, or bespoke fittings."
    },
    {
      name: "How much does custom lighting design cost in Dubai?",
      text: "There is no fixed price. Cost depends on the size of the space, the number of custom fittings, product quality, controls, number of sites, and installation support. A quotation after the design stage sets out the scope clearly."
    },
    {
      name: "Is bespoke lighting more expensive than custom lighting?",
      text: "Often, because bespoke fittings are designed and made for one project. Custom design using standard or adapted fittings usually costs less. The right choice depends on how much the design needs to be unique."
    },
    {
      name: "Can custom outdoor lighting handle the UAE climate?",
      text: "Yes, when specified correctly. Fittings rated IP65 or higher, with finishes and drivers suited to heat, dust, and humidity, perform reliably. Exposed and coastal sites benefit from higher ratings."
      },  {
      name: "Do small shops or restaurants need custom lighting design?",
      text: "Not always. Small or simple spaces can work well with standard products. Custom design is most valuable where lighting shapes product presentation, food appearance, or brand atmosphere."
    },
    {
      name: "How do I choose a custom lighting company in Dubai?",
      text: "Look for in-house designers, a relevant portfolio, a site survey, a clear quotation, project management through to completion, and support after the project."
    }
  ],
  "restaurant-lighting-design-dubai": [
    {
      name: "What is the best lighting for a restaurant?",
      text: " A combination of ambient, accent, task, and decorative layers, with warm colour temperatures, high CRI, and dimming. Relying on ceiling downlights alone rarely gives the depth or atmosphere guests expect."
    },
    {
      name: "What colour temperature is best for restaurant lighting?",
      text: "Fine dining and bars suit 2200K to 2700K. Casual dining and cafes suit 2700K to 3000K. Quick-service restaurants typically use 3000K to 4000K. Keep one colour temperature per zone."
    },
    {
      name: "How bright should restaurant lighting be?",
      text: "It depends on the zone. Dining areas are kept lower and dimmable for comfort and mood, while bars, counters, and service points are brighter. Kitchens need bright, even light, with EN 12464-1 recommending 500 lux."
    },
    {
      name: "How high should pendant lights hang over restaurant tables?",
      text: "Around 75 to 90 cm above the table. This keeps the fitting visible as part of the design without blocking guests’ sightlines or causing glare."
    }, {
      name: "What lighting is needed in a restaurant kitchen?",
      text: "Bright, even light for food preparation and safety, around 500 lux per EN 12464-1, using moisture- and grease-resistant fittings that are easy to clean."
    },
    {
      name: "How do I choose restaurant lighting suppliers in Dubai?",
      text: "Look for design, supply, and installation under one team, F&B project experience, and support after opening. A partner with multi-outlet experience suits franchise rollouts."
    },
    {
      name: "What are the key elements of effective restaurant lighting design?",
      text: "Zone-based planning, layered lighting, warm colour temperature, CRI of 90 or above, dimming and scenes, and careful glare control."
    }
  ],
  "retail-store-lighting-design": [
    {
      name: "What is retail lighting design?",
      text: "Retail lighting design is the planning of light across a store, from the shopfront to the cash desk. It covers layers, zones, colour quality and controls, so lighting guides shoppers and presents products accurately."
    },
    {
      name: "What is the best lighting for a retail store?",
      text: "A layered scheme works best. General light keeps the space comfortable, while focused light highlights products, walls and displays. High colour rendering and flexible track lighting suit most formats."
    },
    {
      name: "Why is track lighting used in retail stores?",
      text: "Spotlights on a track can be moved and re-aimed whenever the layout or collection changes. This avoids rewiring and lets new displays be lit quickly."
    },
    {
      name: "How should fitting rooms be lit?",
      text: "Light should come from the front and sides of the mirror, not only from above. Use the same colour temperature as the sales floor, high colour rendering and no glare in the mirror."
    },
    {
      name: "What is R9 and why does it matter in retail lighting?",
      text: "R9 measures how well a light source renders saturated red. It affects skin tones, red fabrics and packaging, so it matters most in fashion, beauty and food retail."
    },
    {
      name: "How bright should a retail store be?",
      text: "It depends on the store type and positioning. EN 12464-1 gives recommended values for sales and checkout areas. Premium stores often use lower general light with more contrast."
    },
    {
      name: "How do retail brands keep lighting consistent across stores?",
      text: "They set a written specification for each store format, with approved fittings and colour temperatures. Using one supplier keeps product batches consistent, and planned replacement stock protects the look over time."
    }
  ],
  "linear-led-strip-lighting-guide": [
    {
      name: "What is linear lighting?",
      text: "Linear lighting produces a continuous line of light instead of a single point. It uses LED profiles, LED strips or LED neon, and suits coves, shelves, counters and architectural lines."
    },
    {
      name: "What is the difference between LED strip lighting and linear lighting?",
      text: "Linear lighting is the wider category. LED strip is one way to achieve it, using flexible tape in a profile. A linear LED profile is a rigid, complete luminaire."
    },
    {
      name: "What is LED neon flex used for?",
      text: "LED neon flex gives a smooth, dot-free line. It suits bar fronts, feature outlines, signage-style details and damp or outdoor areas, depending on its IP rating."
    },
    {
      name: "How do you avoid dots in LED strip lighting?",
      text: "Use an opal diffuser and a dense LED layout, and allow enough distance between the strip and the diffuser. LED neon flex also gives a smooth line with no visible dots."
    },
    {
      name: "Where should LED strip drivers be placed?",
      text: "24 Vdc strips need remote drivers. Place them where they can be reached for maintenance, with access panels, and keep cable runs short to limit voltage drop."
    },
    {
      name: "Can linear lighting be used outdoors?",
      text: "Yes, with a suitable IP rating. NEONSTRIP 3D1615 is rated IP67 and NEONSTRIP 1616F is rated IP65, and both suit indoor and outdoor use."
    }
  ],
  
};
const BASE_URL = "https://www.microlights.com";

async function getBlogData(slug: string) {
  const response = await fetch(
    `${process.env.BASE_URL}/api/admin/blog?slug=${slug}`,
    { next: { revalidate: 60 } }
  );
  return response.json();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getBlogData(slug);

  const metadataTitle = data?.data?.metaTitle || "Microlights";
  const metadataDescription = data?.data?.metaDescription || "Microlights";

  return {
    title: metadataTitle,
    description: metadataDescription,
    alternates: {
      canonical: `${BASE_URL}/blog-details/${slug}`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getBlogData(slug);

  // ✅ Article schema — rendered for every blog post
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.microlights.com/blog-details/${slug}`,
    },
    headline: data?.data?.metaTitle || data?.data?.title || "Microlights",
    description: data?.data?.metaDescription || "Microlights",
    author: {
      "@type": "Organization",
      name: "Microlights",
    },
    publisher: {
      "@type": "Organization",
      name: "Microlights",
      logo: {
        "@type": "ImageObject",
        url: "https://www.microlights.com/_next/image?url=%2Fassets%2Fimg%2Flogo.svg&w=256&q=75",
      },
    },
    ...(data?.data?.datePublished && {
      datePublished: data.data.datePublished,
    }),
    ...(data?.data?.dateModified && { dateModified: data.data.dateModified }),
    ...(data?.data?.image && {
      image: { "@type": "ImageObject", url: data.data.image },
    }),
  };

  // ✅ FAQ schema — only rendered if this slug has FAQ data defined above
  const faqItems = FAQ_SCHEMAS[slug];
  const faqJsonLd = faqItems
    ? {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.name,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.text,
        },
      })),
    }
    : null;


if(!data.data) return notFound()


  return (
    <>
      {/* Article schema — always present */}
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* FAQ schema — only injected for slugs that have FAQ data */}
      {faqJsonLd && (
        <Script
          id="faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <Index data={data}/>
    </>
  );
}