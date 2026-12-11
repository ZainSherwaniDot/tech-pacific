export type ProductSpec = {
  label: string;
  value: string;
};

export type Product = {
  slug: string;
  number: string;
  vendor: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  quickSpecs: ProductSpec[];
  highlights: string[];
  specifications: ProductSpec[];
  manufacturerUrl: string;
};

// Illustrative catalog entries used to shape the product experience.
// They do not represent confirmed Tech Pacific listings or current stock.
export const products: Product[] = [
  {
    slug: "pure-storage-flasharray-c50r4-384tb",
    number: "01",
    vendor: "Pure Storage",
    name: "FlashArray//C50R4",
    category: "Enterprise storage",
    summary: "384 TB all-flash NVMe storage configuration",
    description:
      "An example high-capacity FlashArray//C50R4 configuration for database, virtualization, file service, and data protection workloads. The capacity and bundled components below reflect the supplied presentation and should be confirmed against the final offer.",
    quickSpecs: [
      { label: "Raw capacity", value: "384 TB" },
      { label: "Rack space", value: "3U" },
      { label: "Host connectivity", value: "4 × 25GbE iSCSI" },
    ],
    highlights: [
      "16 × 24 TB DirectFlash modules in the example configuration",
      "Dual-controller array in a 3U rack-mount chassis",
      "Example bundle includes 25GbE iSCSI connectivity and spares",
    ],
    specifications: [
      { label: "Model", value: "FlashArray//C50R4 (Release 4)" },
      { label: "Configured raw capacity", value: "384 TB" },
      { label: "Flash modules", value: "16 × 24 TB DirectFlash modules" },
      { label: "Form factor", value: "3U rack mount" },
      { label: "Configured host interface", value: "4 × 25GbE iSCSI" },
      { label: "Availability", value: "Confirm current availability" },
    ],
    manufacturerUrl:
      "https://www.purestorage.com/products/nvme/high-capacity/flasharray-c.html",
  },
  {
    slug: "dell-poweredge-r760",
    number: "02",
    vendor: "Dell",
    name: "PowerEdge R760",
    category: "Rack server",
    summary: "Two-socket rack server for enterprise compute",
    description:
      "A configurable 2U, two-socket server platform for enterprise compute, virtualization, and data-intensive workloads. Processor, storage, memory, and network choices depend on the final build.",
    quickSpecs: [
      { label: "Form factor", value: "2U rack" },
      { label: "CPU sockets", value: "2" },
      { label: "Platform", value: "PowerEdge" },
    ],
    highlights: [
      "Two-socket design in a 2U chassis",
      "Configurable compute, memory, storage, and networking",
      "Designed for enterprise and data center deployments",
    ],
    specifications: [
      { label: "Model", value: "PowerEdge R760" },
      { label: "Form factor", value: "2U rack server" },
      { label: "Processor sockets", value: "Two-socket platform" },
      { label: "Configuration", value: "Options vary by build" },
      { label: "Availability", value: "Confirm current availability" },
    ],
    manufacturerUrl:
      "https://www.dell.com/en-us/shop/servers-storage-and-networking/poweredge-r760/spd/poweredge-r760/pe_r760_tm_vi_vp_sb",
  },
  {
    slug: "lenovo-thinksystem-sr650-v3",
    number: "03",
    vendor: "Lenovo",
    name: "ThinkSystem SR650 V3",
    category: "Rack server",
    summary: "Flexible 2U server for enterprise workloads",
    description:
      "A 2U, two-socket rack server designed to balance performance, reliability, and configuration flexibility for enterprise data centers.",
    quickSpecs: [
      { label: "Form factor", value: "2U rack" },
      { label: "CPU sockets", value: "2" },
      { label: "Memory", value: "TruDDR5" },
    ],
    highlights: [
      "Two-socket 2U enterprise server platform",
      "Lenovo TruDDR5 memory technology",
      "Configurable storage, I/O, and accelerator options",
    ],
    specifications: [
      { label: "Model", value: "ThinkSystem SR650 V3" },
      { label: "Form factor", value: "2U rack server" },
      { label: "Processor sockets", value: "Up to two" },
      { label: "Memory", value: "TruDDR5; speed depends on configuration" },
      { label: "Configuration", value: "Options vary by build" },
    ],
    manufacturerUrl:
      "https://lenovopress.lenovo.com/lp1601-thinksystem-sr650-v3-server",
  },
  {
    slug: "h3c-uniserver-r4900-g6",
    number: "04",
    vendor: "H3C",
    name: "UniServer R4900 G6",
    category: "Rack server",
    summary: "Scalable 2U server for general-purpose computing",
    description:
      "A 2U, two-socket x86 server platform suited to enterprise computing, virtualization, distributed storage, and other general-purpose workloads.",
    quickSpecs: [
      { label: "Form factor", value: "2U rack" },
      { label: "Memory", value: "Up to 8 TB" },
      { label: "GPU options", value: "Available by configuration" },
    ],
    highlights: [
      "Two-socket server with DDR5 memory support",
      "Options for GPU acceleration and high-density storage",
      "Designed for virtualization, cloud, and enterprise applications",
    ],
    specifications: [
      { label: "Model", value: "UniServer R4900 G6" },
      { label: "Form factor", value: "2U, two-socket rack server" },
      { label: "Memory", value: "Up to 8 TB, depending on configuration" },
      { label: "GPU support", value: "Optional GPU configurations" },
      { label: "Configuration", value: "Options vary by build" },
    ],
    manufacturerUrl:
      "https://www.h3c.com/en/Products_and_Solutions/Computing/UniServer_Series/Products_With_Picture/2U/R4900_G6/R4900_G6/",
  },
  {
    slug: "xfusion-fusionserver-2288h-v7",
    number: "05",
    vendor: "xFusion",
    name: "FusionServer 2288H V7",
    category: "Rack server",
    summary: "2U server platform for data center applications",
    description:
      "A flexible 2U, two-socket rack server platform for virtualization, databases, cloud, and other enterprise workloads. Storage and network configurations vary by build.",
    quickSpecs: [
      { label: "Form factor", value: "2U rack" },
      { label: "CPU sockets", value: "1 or 2" },
      { label: "Storage", value: "SAS, SATA, or NVMe options" },
    ],
    highlights: [
      "Supports 4th or 5th Gen Intel Xeon Scalable processors",
      "Flexible hot-swappable drive configurations",
      "Designed for virtualization, databases, cloud, and AI inference",
    ],
    specifications: [
      { label: "Model", value: "FusionServer 2288H V7" },
      { label: "Form factor", value: "2U rack server" },
      { label: "Processors", value: "One or two supported processors" },
      { label: "Storage", value: "SAS, SATA, and NVMe options" },
      { label: "Configuration", value: "Options vary by build" },
    ],
    manufacturerUrl:
      "https://www.xfusion.com/en/product/rack-server/fusionserver-2288h-v7",
  },
  {
    slug: "huawei-cloudengine-5885-48t8ys",
    number: "06",
    vendor: "Huawei",
    name: "CloudEngine 5885-48T8YS",
    category: "Data center switch",
    summary: "Access switch with 25GE uplink options",
    description:
      "A fixed Ethernet switch designed for flexible networking, including data center management network deployments. Port configuration and optics depend on the selected model and build.",
    quickSpecs: [
      { label: "Downlinks", value: "48 × GE" },
      { label: "Uplinks", value: "8 × 25GE" },
      { label: "Use", value: "Data center networking" },
    ],
    highlights: [
      "48 × 10/100/1000BASE-T ports",
      "8 × 25GE SFP28 uplink ports",
      "VXLAN and BGP EVPN capabilities in the CloudEngine 5800 series",
    ],
    specifications: [
      { label: "Model", value: "CloudEngine 5885-48T8YS" },
      { label: "Downlink ports", value: "48 × 10/100/1000BASE-T" },
      { label: "Uplink ports", value: "8 × 25GE SFP28" },
      { label: "Use case", value: "Data center network management" },
      { label: "Configuration", value: "Optics and accessories vary" },
    ],
    manufacturerUrl:
      "https://e.huawei.com/marketingcloud/pep/asset/20000001/Material/27f7f92fbc0f4c72910479ccb493d738/M3T1A590N1245373269731266833/Huawei%20CloudEngine%205885-48T8YS%20Series%20Switches%20Datasheet.pdf",
  },
  {
    slug: "nvidia-h200-tensor-core-gpu",
    number: "07",
    vendor: "NVIDIA",
    name: "H200 Tensor Core GPU",
    category: "GPU compute",
    summary: "Data center GPU for AI and high-performance computing",
    description:
      "An accelerator built for data-intensive AI and high-performance computing workloads. H200 systems and compatible server configurations depend on the selected platform.",
    quickSpecs: [
      { label: "GPU memory", value: "141 GB HBM3e" },
      { label: "Bandwidth", value: "4.8 TB/s" },
      { label: "Architecture", value: "NVIDIA Hopper" },
    ],
    highlights: [
      "141 GB of HBM3e GPU memory",
      "4.8 TB/s memory bandwidth",
      "Available in supported SXM and PCIe platforms",
    ],
    specifications: [
      { label: "Model", value: "NVIDIA H200 Tensor Core GPU" },
      { label: "GPU memory", value: "141 GB HBM3e" },
      { label: "Memory bandwidth", value: "4.8 TB/s" },
      { label: "Architecture", value: "NVIDIA Hopper" },
      { label: "Platform", value: "SXM or PCIe, by system configuration" },
    ],
    manufacturerUrl: "https://www.nvidia.com/en-sg/data-center/h200/",
  },
  {
    slug: "netapp-aff-c-series",
    number: "08",
    vendor: "NetApp",
    name: "AFF C-Series",
    category: "All-flash storage",
    summary: "Capacity-optimized all-flash storage platform",
    description:
      "A family of capacity-focused all-flash systems for general-purpose data, backup, archive, and development or test workloads. Specific model and capacity depend on the final configuration.",
    quickSpecs: [
      { label: "Storage", value: "All-flash" },
      { label: "Focus", value: "Capacity optimized" },
      { label: "Data services", value: "ONTAP" },
    ],
    highlights: [
      "Capacity-focused all-flash storage family",
      "Designed for general-purpose, backup, archive, and DevTest data",
      "Block, file, and object protocols on the AFF platform",
    ],
    specifications: [
      { label: "Product family", value: "NetApp AFF C-Series" },
      { label: "Storage media", value: "All-flash" },
      { label: "Focus", value: "Capacity-optimized workloads" },
      { label: "Operating system", value: "NetApp ONTAP" },
      { label: "Configuration", value: "Model and capacity vary" },
    ],
    manufacturerUrl: "https://www.netapp.com/aff-series/",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
