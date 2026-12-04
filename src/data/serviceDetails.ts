
import type { LucideIcon } from "lucide-react";
import {
  Factory,
  Wrench,
  Settings,
  RefreshCw,
  FlaskConical,
  Sprout,
  ShieldCheck,
  Flower2,
  Droplets,
} from "lucide-react";

export type ServiceCategory =
  | "bioenergy"
  | "biofertilizers";

export type ServiceArea = {
  title: string;
  description: string;
};

export type Service = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  overview: string[];
  focusAreas: ServiceArea[];
  tags?: string[];
  note?: string;
};

/* =========================================
   BIOENERGY — SIX SERVICES
========================================= */

export const bioenergyServices: Service[] = [
  {
    slug: "incubation",
    number: "01",
    title: "Incubation",
    subtitle: "Early-Stage Bioenergy Project Development",
    description:
      "Supporting the initial planning and development of Bio-CNG projects.",
    icon: Factory,

    tags: ["Faulty", "Proj Prep", "Land", "XD"],

    overview: [
      "Project incubation brings together the early planning activities required to evaluate and prepare a Bio-CNG development opportunity.",
      "The approach considers project feasibility, agricultural resource availability, site requirements, and the coordination needed before detailed engineering and implementation.",
    ],

    focusAreas: [
      {
        title: "Feasibility Assessment",
        description:
          "Preliminary evaluation of project requirements, technical considerations, available resources, and potential implementation challenges.",
      },
      {
        title: "Project Preparation",
        description:
          "Organizing early-stage information, development requirements, and the groundwork needed for subsequent project engineering.",
      },
      {
        title: "Land & Site Assessment",
        description:
          "Reviewing potential site suitability, access, infrastructure needs, and relevant land-related project considerations.",
      },
      {
        title: "Development Coordination",
        description:
          "Connecting relevant planning activities and stakeholders as a project progresses toward detailed design and execution.",
      },
    ],

    note:
      "The client's draft also lists 'Faulty' and 'XD' under Incubation. Their exact meanings are not yet confirmed; the descriptions above should be reviewed before public release.",
  },

  {
    slug: "technology-epc",
    number: "02",
    title: "Technology & EPC",
    subtitle: "Engineering, Procurement & Construction",
    description:
      "Integrated technical planning and EPC approaches for Bio-CNG infrastructure.",
    icon: Wrench,

    overview: [
      "Technology and EPC bring together engineering design, equipment planning, construction, and commissioning activities for renewable biogas and Bio-CNG projects.",
      "The objective is to coordinate the biological and engineering components of a plant into a practical and reliable production system.",
    ],

    focusAreas: [
      {
        title: "Process Engineering",
        description:
          "Planning appropriate biomass preparation, anaerobic digestion, and gas-upgrading processes.",
      },
      {
        title: "Equipment & Procurement",
        description:
          "Identifying equipment specifications, procurement requirements, and integration considerations.",
      },
      {
        title: "Plant Construction",
        description:
          "Coordinating civil, mechanical, electrical, and instrumentation activities during implementation.",
      },
      {
        title: "Commissioning",
        description:
          "Supporting equipment checks, process startup, testing, and readiness for plant operation.",
      },
    ],
  },

  {
    slug: "operations-maintenance",
    number: "03",
    title: "O & M",
    subtitle: "Operations & Maintenance",
    description:
      "Operational support focused on plant reliability, process performance, and maintenance.",
    icon: Settings,

    overview: [
      "Operations and Maintenance activities help keep bioenergy plants operating in a controlled, safe, and consistent manner.",
      "Effective O & M combines biological process awareness, preventive maintenance, technical troubleshooting, and routine operational management.",
    ],

    focusAreas: [
      {
        title: "Plant Operations",
        description:
          "Routine operational oversight and coordination of key bioenergy plant activities.",
      },
      {
        title: "Preventive Maintenance",
        description:
          "Planning maintenance activities for mechanical, electrical, and process equipment.",
      },
      {
        title: "Process Optimization",
        description:
          "Reviewing operational conditions and identifying opportunities to improve process consistency.",
      },
      {
        title: "Technical Support",
        description:
          "Assessing equipment or process-related difficulties and supporting corrective action planning.",
      },
    ],
  },

  {
    slug: "revamp-existing-plants",
    number: "04",
    title: "Revamp Existing Plants",
    subtitle: "Plant Improvement & Modernization",
    description:
      "Assessing existing bioenergy plants for technical improvements and modernization.",
    icon: RefreshCw,

    overview: [
      "Plant revamping focuses on understanding the technical and operational limitations of an existing biogas or Bio-CNG facility.",
      "Following an assessment, suitable improvement options may involve changes to biological processes, equipment, integration, or operating practices.",
    ],

    focusAreas: [
      {
        title: "Plant Assessment",
        description:
          "Reviewing plant configuration, equipment condition, and operational challenges.",
      },
      {
        title: "Performance Evaluation",
        description:
          "Assessing process consistency, feedstock handling, and gas production performance.",
      },
      {
        title: "Technology Upgrades",
        description:
          "Identifying suitable process, equipment, or control-system improvements.",
      },
      {
        title: "Improvement Planning",
        description:
          "Developing a practical approach to possible modernization and performance enhancement.",
      },
    ],
  },

  {
    slug: "bio-enzymes",
    number: "05",
    title: "Bio Enzymes",
    subtitle: "Biological Process Support",
    description:
      "Exploring enzyme-based approaches that support biological conversion and organic matter processing.",
    icon: FlaskConical,

    overview: [
      "Bio-enzymes are biologically active substances associated with the breakdown of complex organic materials.",
      "Within bioenergy research, enzyme-related approaches may be studied as part of biomass pretreatment and biological conversion processes.",
    ],

    focusAreas: [
      {
        title: "Biomass Pretreatment",
        description:
          "Investigating approaches that support the breakdown of complex plant-based materials.",
      },
      {
        title: "Biological Conversion",
        description:
          "Understanding how enzyme activity can contribute to organic matter processing.",
      },
      {
        title: "Research & Development",
        description:
          "Exploring suitable enzyme-related applications for renewable Bio-Matter resources.",
      },
      {
        title: "Process Compatibility",
        description:
          "Evaluating how biological treatment approaches may interact with existing digestion processes.",
      },
    ],
  },

  {
    slug: "bio-nutrients",
    number: "06",
    title: "Bio Nutrients",
    subtitle: "Nutrient Recovery & Resource Utilization",
    description:
      "Connecting bioenergy processing with the recovery and responsible use of valuable organic nutrients.",
    icon: Sprout,

    overview: [
      "Bioenergy systems can produce nutrient-containing organic outputs alongside renewable biogas.",
      "Bio-nutrient development focuses on understanding and utilizing these resources within appropriate agricultural and soil-enrichment applications.",
    ],

    focusAreas: [
      {
        title: "Organic Nutrient Recovery",
        description:
          "Identifying useful nutrient streams associated with biological processing.",
      },
      {
        title: "Resource Characterization",
        description:
          "Considering organic matter characteristics and nutrient-related properties.",
      },
      {
        title: "Soil Enrichment",
        description:
          "Exploring appropriate ways to support soil fertility and organic nutrient management.",
      },
      {
        title: "Circular Agriculture",
        description:
          "Connecting renewable fuel production with responsible agricultural resource reuse.",
      },
    ],
  },
];

/* =========================================
   BIOFERTILIZERS — FOUR SERVICES
========================================= */

export const biofertilizerServices: Service[] = [
  {
    slug: "fermented-organic-matter",
    number: "01",
    title: "Fermented Organic Matter (FOM)",
    subtitle: "Organic Soil Enrichment",
    description:
      "Nutrient-containing organic material associated with bio-methanation and soil nutrient recycling.",
    icon: Sprout,

    overview: [
      "Fermented Organic Matter (FOM), also described as Fermented Organic Manure, can be obtained from biological digestion processes.",
      "Its agricultural use is connected with organic matter management, nutrient recycling, and practices intended to support long-term soil health.",
    ],

    focusAreas: [
      {
        title: "Organic Matter",
        description:
          "Supporting the responsible return of organic material to agricultural soil.",
      },
      {
        title: "Nutrient Recycling",
        description:
          "Recovering useful nutrients from bio-methanation processes.",
      },
      {
        title: "Soil Health",
        description:
          "Encouraging practices that support soil quality and beneficial biological activity.",
      },
      {
        title: "Agricultural Integration",
        description:
          "Connecting renewable energy production with sustainable nutrient management.",
      },
    ],
  },

  {
    slug: "bio-pesticides",
    number: "02",
    title: "Bio Pesticides",
    subtitle: "Biologically Based Crop Protection",
    description:
      "Biological crop-protection approaches within sustainable agricultural management.",
    icon: ShieldCheck,

    overview: [
      "Bio-pesticides are crop-protection inputs derived from or based on biological sources, depending on their formulation.",
      "They may form part of integrated pest management practices when the specific product, crop, target pest, and permitted usage are appropriate.",
    ],

    focusAreas: [
      {
        title: "Biological Approaches",
        description:
          "Exploring suitable biological inputs for crop-protection applications.",
      },
      {
        title: "Integrated Pest Management",
        description:
          "Considering bio-pesticides as one component of a wider crop management strategy.",
      },
      {
        title: "Crop Suitability",
        description:
          "Reviewing product-specific suitability for the crop and intended target.",
      },
      {
        title: "Responsible Application",
        description:
          "Emphasizing approved formulations, instructions, and applicable regulatory requirements.",
      },
    ],

    note:
      "Specific bio-pesticide formulations, registrations, and product availability have not been supplied by the client.",
  },

  {
    slug: "bio-stimulants",
    number: "03",
    title: "Bio Stimulants",
    subtitle: "Plant Growth & Soil Biology",
    description:
      "Plant-support inputs intended to influence selected physiological or nutrient-related processes.",
    icon: Flower2,

    overview: [
      "Bio-stimulants are a category of agricultural inputs intended to support particular plant or soil processes, depending on the formulation.",
      "Their intended applications can include nutrient-use efficiency, plant development, or responses to certain environmental conditions.",
    ],

    focusAreas: [
      {
        title: "Plant Development",
        description:
          "Understanding formulation-specific uses related to plant growth processes.",
      },
      {
        title: "Nutrient Efficiency",
        description:
          "Exploring inputs intended to support nutrient-related plant functions.",
      },
      {
        title: "Crop Management",
        description:
          "Considering the role of suitable bio-stimulants in broader crop-care practices.",
      },
      {
        title: "Research & Suitability",
        description:
          "Evaluating product characteristics, crop applicability, and responsible usage.",
      },
    ],

    note:
      "No particular bio-stimulant product, formulation, or performance claim has been confirmed.",
  },

  {
    slug: "bio-nutrients",
    number: "04",
    title: "Bio Nutrients",
    subtitle: "Biological Nutrient Solutions",
    description:
      "Organic and biologically oriented nutrient approaches for sustainable soil and crop management.",
    icon: Droplets,

    overview: [
      "Bio-nutrients refer here to organic or biologically oriented nutrient solutions intended for suitable agricultural applications.",
      "Their role is connected with responsible nutrient management, soil quality, and the broader goal of regenerative agriculture.",
    ],

    focusAreas: [
      {
        title: "Nutrient Management",
        description:
          "Considering suitable nutrient inputs within crop and soil management practices.",
      },
      {
        title: "Organic Resources",
        description:
          "Understanding the potential value of organic and biologically derived nutrient materials.",
      },
      {
        title: "Soil Regeneration",
        description:
          "Supporting approaches focused on long-term agricultural soil quality.",
      },
      {
        title: "Sustainable Farming",
        description:
          "Integrating responsible nutrient-use practices into agricultural systems.",
      },
    ],

    note:
      "Specific products, nutrient compositions, and application recommendations must be confirmed before publication.",
  },
];

export function getService(
  category: ServiceCategory,
  slug: string | undefined
): Service | undefined {
  const services =
    category === "bioenergy"
      ? bioenergyServices
      : biofertilizerServices;

  return services.find(
    (service) => service.slug === slug
  );
}
