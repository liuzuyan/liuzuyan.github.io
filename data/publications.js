/* ==========================================================================
   Zuyan Liu — Publications & Research Catalog (Single Source of Truth)
   Update this file to automatically sync both index.html and researches.html.
   ========================================================================== */

window.AUTHOR_LINKS = {
  "Xumin Yu": "https://yuxumin.github.io/",
  "Ziyi Wang": "https://wangzy22.github.io/",
  "Yongming Rao": "https://raoyongming.github.io/",
  "Fangfu Liu": "https://liuff19.github.io/",
  "Ruowen Zhao": "https://zhaorw02.github.io/",
  "Bolin Ni": "https://scholar.google.com/citations?user=uTwM4-gAAAAJ",
  "Han Hu": "https://ancientmooner.github.io/",
  "Zhengyou Zhang": "https://scholar.google.com/citations?user=1I-DKy8AAAAJ",
  "Shunyu Yao": "https://ysymyth.github.io/",
  "Yuhao Dong": "https://scholar.google.com/citations?hl=zh-CN&user=kMui170AAAAJ",
  "Ziwei Liu": "https://liuziwei7.github.io/",
  "Jiwen Lu": "http://ivg.au.tsinghua.edu.cn/Jiwen_Lu/",
  "Hailong Sun": "https://www.lamda.nju.edu.cn/sunhl/",
  "Jingkang Yang": "https://jingkang50.github.io/",
  "Wenliang Zhao": "https://wl-zhao.github.io/",
  "Jie Zhou": "https://scholar.google.com/citations?user=6a79aPwAAAAJ&hl=en&authuser=1",
  "Benlin Liu": "https://liubl1217.github.io/",
  "Guangyi Chen": "https://chengy12.github.io/",
  "Ranjay Krishna": "https://ranjaykrishna.com/index.html/",
  "Shulin Tian": "https://shulin16.github.io/",
  "Yikun Wang": "https://ekonwang.github.io/",
  "Pengfei Liu": "https://plms.ai/",
  "Yanbo Wang": "https://yanbo-23.github.io/",
  "Bohan Zeng": "https://scholar.google.com/citations?user=MHo_d3YAAAAJ",
  "Yuanxing Zhang": "https://longo11070001.github.io/",
  "Pengfei Wan": "https://magicwpf.github.io/",
  "Yi-Fan Zhang": "https://yfzhang114.github.io/",
  "Yushi Hu": "https://yushi-hu.github.io/",
  "Haoning Wu": "https://teowu.github.io/"
};

window.RESEARCH_THEMES = [
  { id: "multimodal-embodied", title: "Multimodal & Embodied Foundation Models" },
  { id: "reasoning-agents", title: "Visual Reasoning, Agentic Systems & Efficient Inference" },
  { id: "unified-vision", title: "Unified Multimodal Representations & Vision Backbones" },
  { id: "3d-vision", title: "3D Vision & Point Cloud Understanding" }
];

window.PUBLICATIONS = [
  // ===================== TECHNICAL REPORTS =====================
  {
    id: "seed21",
    title: "Seed2.1: Advancing AI Productivity",
    orgLine: "ByteDance Seed",
    authors: [],
    venueShort: "Technical Report",
    venueFull: "Technical Report, 2026",
    year: 2026,
    sortDate: "2026-06",
    kind: "report",
    selected: true,
    theme: "multimodal-embodied",
    media: { type: "image", src: "images/seed21.png", alt: "Seed2.1 model overview" },
    links: [
      { label: "Blog", url: "https://seed.bytedance.com/en/blog/seed2-1-officially-released-advancing-ai-productivity" },
      { label: "Overview", url: "https://seed.bytedance.com/en/seed2_1" }
    ],
    summary: "ByteDance Seed's new generation of agent-capable foundation models built for real-world productivity, delivering reliable general agent execution, stable end-to-end coding, and state-of-the-art multimodal and video understanding."
  },
  {
    id: "hy-embodied-vlm-1",
    title: "Hy-Embodied-VLM-1.0: Efficient Physical-World Agents",
    orgLine: "Tencent Robotics X, HY Vision Team, Futian Laboratory",
    authors: [],
    venueShort: "Technical Report",
    venueFull: "Technical Report, 2026",
    year: 2026,
    sortDate: "2026-07",
    kind: "report",
    selected: true,
    theme: "multimodal-embodied",
    media: { type: "image", src: "images/hyembodiedvlm.png", alt: "Hy-Embodied-VLM-1.0 benchmark overview" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2607.12894" },
      { label: "Code", url: "https://github.com/Tencent-Hunyuan/HY-Embodied/tree/master" }
    ],
    summary: "An efficient Mixture-of-Experts embodied foundation model (~3B activated parameters) guided by an action-centric capability taxonomy, achieving state-of-the-art physical-world understanding and reasoning across 38 embodied benchmarks."
  },
  {
    id: "hy-embodied-05",
    title: "HY-Embodied-0.5: Embodied Foundation Models for Real-World Agents",
    authors: [
      "Xumin Yu*", "Zuyan Liu*", "Ziyi Wang*", "He Zhang*", "Yongming Rao",
      "Fangfu Liu", "Yani Zhang", "Ruowen Zhao", "Oran Wang", "Yves Liang",
      "Haitao Lin", "Minghui Wang", "Yubo Dong", "Kevin Cheng", "Bolin Ni",
      "Rui Huang", "Han Hu", "Zhengyou Zhang", "Shunyu Yao"
    ],
    venueShort: "Technical Report",
    venueFull: "Technical Report, 2026",
    year: 2026,
    sortDate: "2026-04",
    kind: "report",
    selected: true,
    theme: "multimodal-embodied",
    media: { type: "video", src: "images/hy-embodied-video-small.mp4", alt: "HY-Embodied-0.5 real-world robot demo" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2604.07430" },
      { label: "Code", url: "https://github.com/Tencent-Hunyuan/HY-Embodied" }
    ],
    summary: "A family of embodied foundation models (MoT-2B & 32B) built for real-world agents with iterative self-evolving post-training and on-policy distillation, achieving SOTA across 22 perception, spatial, and embodied benchmarks."
  },
  {
    id: "ola",
    title: "Ola: Pushing the Frontiers of Omni-Modal Language Model",
    authors: [
      "Zuyan Liu*", "Yuhao Dong*", "Jiahui Wang", "Ziwei Liu", "Winston Hu", "Jiwen Lu", "Yongming Rao"
    ],
    venueShort: "Technical Report",
    venueFull: "Technical Report / arXiv, 2025",
    year: 2025,
    sortDate: "2025-02",
    kind: "report",
    selected: true,
    theme: "multimodal-embodied",
    badges: [
      { label: "Rank 1st on OpenCompass (<15B)", tone: "award", url: "https://rank.opencompass.org.cn/leaderboard-multimodal/?m=REALTIME" }
    ],
    media: { type: "image", src: "images/ola.png", alt: "Ola omni-modal language model results" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2502.04328" },
      { label: "Code", url: "https://github.com/Ola-Omni/Ola" },
      { label: "Project Page", url: "https://ola-omni.github.io/" },
      { label: "中文解读", url: "https://mp.weixin.qq.com/s/N4bjcHOejJudtxTFZVAXmg" }
    ],
    summary: "An open omni-modal language model with progressive modality alignment using video as a cross-modal bridge, achieving competitive performance across image, video, and audio understanding compared to specialized models."
  },

  // ===================== SELECTED PAPERS =====================
  {
    id: "gem",
    title: "GEM: Generative Supervision Helps Embodied Intelligence",
    authors: [
      "Ruowen Zhao", "Bangguo Li", "Zuyan Liu†", "Yinan Liang", "Junliang Ye",
      "Fangfu Liu", "Diankun Wu", "Zhengyi Wang", "Xumin Yu", "Yongming Rao", "Han Hu", "Jun Zhu"
    ],
    venueShort: "ECCV 2026",
    venueFull: "European Conference on Computer Vision (ECCV), 2026",
    year: 2026,
    sortDate: "2026-05",
    kind: "paper",
    selected: true,
    theme: "multimodal-embodied",
    media: { type: "image", src: "images/gem.png", alt: "GEM generative-supervised embodied VLM" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2605.28548" },
      { label: "Code", url: "https://github.com/zhaorw02/GEM" },
      { label: "Project Page", url: "https://zhaorw02.github.io/GEM/" }
    ],
    summary: "A generative-supervised embodied VLM that integrates a depth-map generation objective into pre-training alongside the GEM-4M dataset, substantially boosting semantic reasoning and physical grounding for real-world robot manipulation."
  },
  {
    id: "viq",
    title: "ViQ: Text-Aligned Visual Quantized Representations at Any Resolution",
    authors: [
      "Xumin Yu*", "Zuyan Liu*", "Zhenyu Yang*", "Yuhao Dong", "Shengsheng Qian", "Jiwen Lu", "Han Hu", "Yongming Rao"
    ],
    venueShort: "ECCV 2026",
    venueFull: "European Conference on Computer Vision (ECCV), 2026",
    year: 2026,
    sortDate: "2026-06",
    kind: "paper",
    selected: true,
    theme: "unified-vision",
    media: { type: "image", src: "images/viq.png", alt: "ViQ quantized visual representation framework" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2606.27313" },
      { label: "Code", url: "https://github.com/yuxumin/ViQ" }
    ],
    summary: "A visual quantized representation framework balancing high-level semantics and low-level details in discrete visual codes at native resolutions, matching continuous encoders while keeping high-fidelity reconstruction and 20–70% faster training."
  },
  {
    id: "oryx",
    title: "Oryx MLLM: On-Demand Spatial-Temporal Understanding at Arbitrary Resolution",
    authors: [
      "Zuyan Liu*", "Yuhao Dong*", "Ziwei Liu", "Winston Hu", "Jiwen Lu", "Yongming Rao"
    ],
    venueShort: "ICLR 2025",
    venueFull: "International Conference on Learning Representations (ICLR), 2025",
    year: 2025,
    sortDate: "2025-01",
    kind: "paper",
    selected: true,
    theme: "multimodal-embodied",
    media: { type: "image", src: "images/oryx.png", alt: "Oryx MLLM arbitrary-resolution framework" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2409.12961" },
      { label: "Code", url: "https://github.com/Oryx-mllm/Oryx" },
      { label: "Project Page", url: "https://oryx-mllm.github.io/" },
      { label: "中文解读", url: "https://mp.weixin.qq.com/s/IzRYcoAjb7pGwetimPocIg" }
    ],
    summary: "An on-demand spatial-temporal multimodal framework featuring OryxViT, seamlessly and efficiently processing visual inputs across arbitrary spatial resolutions and temporal video lengths."
  },
  {
    id: "insight-v",
    title: "Insight-V: Exploring Long-Chain Visual Reasoning with Multimodal Large Language Models",
    authors: [
      "Yuhao Dong*", "Zuyan Liu*", "Hailong Sun", "Jingkang Yang", "Winston Hu", "Yongming Rao", "Ziwei Liu"
    ],
    venueShort: "CVPR 2025",
    venueFull: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 2025",
    year: 2025,
    sortDate: "2025-03",
    kind: "paper",
    selected: true,
    theme: "reasoning-agents",
    badges: [
      { label: "Highlight", tone: "award" }
    ],
    media: { type: "image", src: "images/insightv.png", alt: "Insight-V multi-agent visual reasoning system" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2411.14432" },
      { label: "Code", url: "https://github.com/dongyh20/Insight-V" },
      { label: "中文解读", url: "https://mp.weixin.qq.com/s/-8TvvTDa7zeEUlzcbtuPWg" }
    ],
    summary: "A multi-agent long-chain visual reasoning paradigm decoupling a reasoning agent for structured step-by-step thinking and a summary agent trained to verify and distill final conclusions."
  },
  {
    id: "sparsemm",
    title: "SparseMM: Head Sparsity Emerges from Visual Concept Responses in MLLMs",
    authors: [
      "Jiahui Wang*", "Zuyan Liu*", "Yongming Rao", "Jiwen Lu"
    ],
    venueShort: "ICCV 2025",
    venueFull: "IEEE/CVF International Conference on Computer Vision (ICCV), 2025",
    year: 2025,
    sortDate: "2025-06",
    kind: "paper",
    selected: true,
    theme: "reasoning-agents",
    media: { type: "image", src: "images/sparsemm.png", alt: "SparseMM visual attention head sparsity" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/pdf/2506.05344" },
      { label: "Code", url: "https://github.com/CR400AF-A/SparseMM" },
      { label: "Project Page", url: "https://cr400af-a.github.io/SparseMM" },
      { label: "中文解读", url: "https://mp.weixin.qq.com/s/bjSIAkyPL2PbmwDVVBJLJA" }
    ],
    summary: "Reveals strong sparsity among visual attention heads (Visual Heads) in multimodal LLMs and leverages asymmetric KV-cache allocation to achieve lossless pruning and inference acceleration."
  },
  {
    id: "hornet-pami",
    title: "Efficient High-Order Spatial Interactions for Visual Perception",
    authors: [
      "Zuyan Liu", "Yongming Rao", "Wenliang Zhao", "Jie Zhou", "Jiwen Lu"
    ],
    venueShort: "T-PAMI 2025",
    venueFull: "IEEE Transactions on Pattern Analysis and Machine Intelligence (T-PAMI), 2025",
    year: 2025,
    sortDate: "2025-08",
    kind: "paper",
    selected: true,
    theme: "unified-vision",
    media: { type: "image", src: "images/hornet.png", alt: "HorNet family architecture overview" },
    links: [
      { label: "Paper", url: "https://ieeexplore.ieee.org/abstract/document/11142586/" },
      { label: "Code", url: "https://github.com/raoyongming/HorNet" },
      { label: "Project Page", url: "https://hornet.ivg-research.xyz/" }
    ],
    summary: "Introduces the general HorNet family—including HorNet, Hor3D, and HorCLIP—via recursive gated convolutions for explicit high-order spatial interactions with superior accuracy–efficiency trade-offs across 2D, 3D, and multimodal vision."
  },
  {
    id: "elastic-cache",
    title: "Efficient Inference of Vision Instruction-Following Models with Elastic Cache",
    authors: [
      "Zuyan Liu", "Benlin Liu", "Jiahui Wang", "Yuhao Dong", "Guangyi Chen", "Ranjay Krishna", "Yongming Rao", "Jiwen Lu"
    ],
    venueShort: "ECCV 2024",
    venueFull: "European Conference on Computer Vision (ECCV), 2024",
    year: 2024,
    sortDate: "2024-07",
    kind: "paper",
    selected: true,
    theme: "reasoning-agents",
    media: { type: "image", src: "images/elastic.png", alt: "Elastic Cache KV acceleration" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/pdf/2407.18121" },
      { label: "Code", url: "https://github.com/liuzuyan/ElasticCache" },
      { label: "Project Page", url: "https://sites.google.com/view/elastic-cache" }
    ],
    summary: "An adaptive KV-cache merging and eviction strategy tailored for multimodal LLMs that applies distinct acceleration policies to instruction encoding and autoregressive output generation stages."
  },
  {
    id: "chain-of-spot",
    title: "Chain-of-Spot: Interactive Reasoning Improves Large Vision-Language Models",
    authors: [
      "Zuyan Liu*", "Yuhao Dong*", "Yongming Rao", "Jie Zhou", "Jiwen Lu"
    ],
    venueShort: "arXiv 2024",
    venueFull: "arXiv Preprint, 2024",
    year: 2024,
    sortDate: "2024-03",
    kind: "preprint",
    selected: true,
    theme: "reasoning-agents",
    media: { type: "image", src: "images/chainofspot.png", alt: "Chain-of-Spot interactive visual reasoning" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2403.12966" },
      { label: "Code", url: "https://github.com/dongyh20/Chain-of-Spot" },
      { label: "Project Page", url: "https://sites.google.com/view/chain-of-spot/" }
    ],
    summary: "An interactive visual reasoning approach that trains MLLMs to localize and zoom into instruction-relevant regions of interest (ROIs), consistently boosting fine-grained perception and reasoning."
  },
  {
    id: "vpd",
    title: "Unleashing Text-to-Image Diffusion Models for Visual Perception",
    authors: [
      "Wenliang Zhao*", "Yongming Rao*", "Zuyan Liu*", "Benlin Liu", "Jie Zhou", "Jiwen Lu"
    ],
    venueShort: "ICCV 2023",
    venueFull: "IEEE/CVF International Conference on Computer Vision (ICCV), 2023",
    year: 2023,
    sortDate: "2023-10",
    kind: "paper",
    selected: true,
    theme: "unified-vision",
    badges: [
      { label: "Rank 1st on NYUv2 Depth", tone: "award", url: "https://paperswithcode.com/sota/monocular-depth-estimation-on-nyu-depth-v2?p=unleashing-text-to-image-diffusion-models-for-1" }
    ],
    media: { type: "image", src: "images/vpd.png", alt: "VPD visual perception with diffusion models" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2303.02153" },
      { label: "Code", url: "https://github.com/wl-zhao/VPD" },
      { label: "Project Page", url: "https://vpd.ivg-research.xyz/" }
    ],
    summary: "Demonstrates that high-level semantic and low-level geometric priors inside pre-trained text-to-image diffusion models can be effectively transferred to dense visual perception tasks such as depth estimation and referring segmentation."
  },
  {
    id: "dynamic-vit-pami",
    title: "Dynamic Spatial Sparsification for Efficient Vision Transformers and Convolutional Neural Networks",
    authors: [
      "Yongming Rao*", "Zuyan Liu*", "Wenliang Zhao*", "Jie Zhou", "Jiwen Lu"
    ],
    venueShort: "T-PAMI 2023",
    venueFull: "IEEE Transactions on Pattern Analysis and Machine Intelligence (T-PAMI), 2023",
    year: 2023,
    sortDate: "2023-09",
    kind: "paper",
    selected: true,
    theme: "unified-vision",
    media: { type: "image", src: "images/dynamic.png", alt: "Dynamic spatial sparsification framework" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2207.01580" },
      { label: "Code", url: "https://github.com/raoyongming/DynamicViT" },
      { label: "Project Page", url: "https://dynamicvit.ivg-research.xyz/" }
    ],
    summary: "A unified dynamic spatial sparsification framework applicable across Vision Transformers, Swin Transformers, and ConvNeXt for efficient classification, detection, and semantic segmentation."
  },

  // ===================== ADDITIONAL PUBLICATIONS (IN RESEARCHES) =====================
  {
    id: "dexwam",
    title: "DexWAM: Learning General Dexterous World Action Model from Egocentric Human Data",
    authors: [
      "Ruowen Zhao", "Rongxu Cui", "Jingrui Pang", "Zuyan Liu", "Jiangfeng Liu",
      "Jiahui Tian", "Shuhe Huang", "Chengwen Zhang", "Chendong Xiang", "Kai Ma", "Hengkai Tan", "Jun Zhu"
    ],
    venueShort: "arXiv 2026",
    venueFull: "arXiv Preprint, Dec 2026",
    year: 2026,
    sortDate: "2026-12",
    kind: "preprint",
    selected: false,
    theme: "multimodal-embodied",
    media: { type: "image", src: "images/dexwam.png", alt: "DexWAM dexterous world action model overview" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2612.09718" },
      { label: "Code", url: "https://github.com/zhaorw02/DexWAM" },
      { label: "Project Page", url: "https://zhaorw02.github.io/DexWAM/" },
      { label: "Model", url: "https://huggingface.co/zzzrw/DexWAM" }
    ],
    summary: "A general dexterous World Action Model pretrained on 50,000+ hours of curated egocentric human manipulation videos within a unified representation space, transferring seamlessly to real-world dexterous robot control."
  },
  {
    id: "geovista",
    title: "GeoVista: Web-Augmented Agentic Visual Reasoning for Geolocalization",
    authors: [
      "Yikun Wang", "Zuyan Liu", "Ziyi Wang", "Shijie Xia", "Han Hu", "Pengfei Liu", "Yongming Rao"
    ],
    venueShort: "ICML 2026",
    venueFull: "International Conference on Machine Learning (ICML), 2026",
    year: 2026,
    sortDate: "2026-05",
    kind: "paper",
    selected: false,
    theme: "reasoning-agents",
    media: { type: "image", src: "images/geovista.png", alt: "GeoVista agentic geolocalization model" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2511.15705" },
      { label: "Code", url: "https://github.com/ekonwang/GeoVista" },
      { label: "Project Page", url: "https://ekonwang.github.io/geo-vista/" }
    ],
    summary: "An agentic visual reasoning model interleaving image zoom-in and web-search tools with hierarchical RL (CasPO) for geolocalization, matching frontier closed-source models on GeoBench."
  },
  {
    id: "perceptioncomp",
    title: "PerceptionComp: A Video Benchmark for Complex Perception-Centric Reasoning",
    authors: [
      "Shaoxuan Li*", "Zhixuan Zhao*", "Hanze Deng*", "Zirun Ma*", "Shulin Tian",
      "Zuyan Liu", "Yushi Hu", "Haoning Wu", "Yuhao Dong", "Benlin Liu", "Ziwei Liu", "Ranjay Krishna"
    ],
    venueShort: "ECCV 2026",
    venueFull: "European Conference on Computer Vision (ECCV), 2026",
    year: 2026,
    sortDate: "2026-07",
    kind: "paper",
    selected: false,
    theme: "reasoning-agents",
    media: { type: "image", src: "images/perceptioncomp.png", alt: "PerceptionComp video reasoning benchmark" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2603.26653" },
      { label: "Code", url: "https://github.com/hrinnnn/PerceptionComp" },
      { label: "Project Page", url: "https://perceptioncomp.github.io/" }
    ],
    summary: "A manually annotated video benchmark of 1,114 questions across 279 high-complexity videos requiring temporally distributed evidence and compositional reasoning where no single moment suffices."
  },
  {
    id: "realunify",
    title: "RealUnify: Do Unified Models Truly Benefit from Unification? A Comprehensive Benchmark",
    authors: [
      "Yang Shi", "Yuhao Dong", "Yue Ding", "Yuran Wang", "Xuanyu Zhu", "Sheng Zhou",
      "Wenting Liu", "Haochen Tian", "Rundong Wang", "Huanqian Wang", "Zuyan Liu",
      "Bohan Zeng", "Ruizhe Chen", "Qixun Wang", "Zhuoran Zhang", "Xinlong Chen",
      "Chengzhuo Tong", "Bozhou Li", "Qiang Liu", "Haotian Wang", "Wenjing Yang",
      "Yuanxing Zhang", "Pengfei Wan", "Yi-Fan Zhang", "Ziwei Liu"
    ],
    venueShort: "CVPR 2026",
    venueFull: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 2026",
    year: 2026,
    sortDate: "2026-02",
    kind: "paper",
    selected: false,
    theme: "unified-vision",
    media: { type: "image", src: "images/realunify.png", alt: "RealUnify benchmark overview" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2509.24897" },
      { label: "Code", url: "https://github.com/FrankYang-17/RealUnify" }
    ],
    summary: "A comprehensive benchmark evaluating bidirectional capability synergy in unified multimodal models—testing whether architectural unification truly enables understanding and generation to enhance each other."
  },
  {
    id: "protocomp-pp",
    title: "ProtoComp++: Diverse Point Cloud Completion with Controllable Prototype",
    authors: [
      "Xumin Yu*", "Zuyan Liu*", "Yanbo Wang", "Jie Zhou", "Jiwen Lu"
    ],
    venueShort: "T-PAMI 2026",
    venueFull: "IEEE Transactions on Pattern Analysis and Machine Intelligence (T-PAMI), 2026",
    year: 2026,
    sortDate: "2026-03",
    kind: "paper",
    selected: false,
    theme: "3d-vision",
    media: { type: "image", src: "images/protocomp.png", alt: "ProtoComp++ point cloud completion" },
    links: [
      { label: "Paper", url: "https://ieeexplore.ieee.org/abstract/document/11435007/" }
    ],
    summary: "A prototype-based point cloud completion approach that generates and refines prototypes with fine geometric detail, demonstrating strong generalization to unseen categories and real-world scans."
  },
  {
    id: "point2seq",
    title: "Point2Seq: Quantized Serialization Encoding for Object Point Cloud Pretraining",
    authors: [
      "Xumin Yu*", "Zuyan Liu*", "Jie Zhou", "Jiwen Lu"
    ],
    venueShort: "IJCV 2026",
    venueFull: "International Journal of Computer Vision (IJCV), 2026",
    year: 2026,
    sortDate: "2026-06",
    kind: "paper",
    selected: false,
    theme: "3d-vision",
    media: { type: "image", src: "images/point2seq.png", alt: "Point2Seq point cloud pretraining" },
    links: [
      { label: "Paper", url: "https://doi.org/10.1007/s11263-026-02884-2" }
    ],
    summary: "Encodes 3D point clouds via serialized discrete quantization into a grid-based representation, achieving state-of-the-art performance across diverse object-level point cloud benchmarks."
  },
  {
    id: "insight-v-pp",
    title: "Insight-V++: Towards Advanced Long-Chain Visual Reasoning with Multimodal Large Language Models",
    authors: [
      "Yuhao Dong", "Zuyan Liu", "Shulin Tian", "Yongming Rao", "Ziwei Liu"
    ],
    venueShort: "arXiv 2026",
    venueFull: "arXiv Preprint, 2026",
    year: 2026,
    sortDate: "2026-03",
    kind: "preprint",
    selected: false,
    theme: "reasoning-agents",
    media: { type: "image", src: "images/insightvpp.png", alt: "Insight-V++ spatial-temporal visual reasoning" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2603.18118" }
    ],
    summary: "Evolves Insight-V into a generalized spatial-temporal multi-agent reasoning architecture, introducing ST-GRPO and J-GRPO with a self-improving training loop across image and video domains."
  },
  {
    id: "vgm-survey",
    title: "Vision Generalist Model: A Survey",
    authors: [
      "Ziyi Wang", "Yongming Rao", "Shuofeng Sun", "Xinrun Liu", "Yi Wei",
      "Xumin Yu", "Zuyan Liu", "Yanbo Wang", "Hongmin Liu", "Jie Zhou", "Jiwen Lu"
    ],
    venueShort: "IJCV 2025",
    venueFull: "International Journal of Computer Vision (IJCV), 2025",
    year: 2025,
    sortDate: "2025-06",
    kind: "paper",
    selected: false,
    theme: "unified-vision",
    media: { type: "image", src: "images/vgm.png", alt: "Vision Generalist Model survey" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2506.09954" }
    ],
    summary: "A comprehensive survey on vision generalist models, reviewing unified architectures, training paradigms, and benchmarks for handling diverse computer vision tasks within a single model."
  },
  {
    id: "diffswap",
    title: "DiffSwap: High-Fidelity and Controllable Face Swapping via 3D-Aware Masked Diffusion",
    authors: [
      "Wenliang Zhao*", "Yongming Rao*", "Weikang Shi", "Zuyan Liu", "Jie Zhou", "Jiwen Lu"
    ],
    venueShort: "CVPR 2023",
    venueFull: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 2023",
    year: 2023,
    sortDate: "2023-06",
    kind: "paper",
    selected: false,
    theme: "unified-vision",
    media: { type: "image", src: "images/diffswap.png", alt: "DiffSwap face swapping diffusion model" },
    links: [
      { label: "Paper", url: "https://openaccess.thecvf.com/content/CVPR2023/papers/Zhao_DiffSwap_High-Fidelity_and_Controllable_Face_Swapping_via_3D-Aware_Masked_Diffusion_CVPR_2023_paper.pdf" },
      { label: "Code", url: "https://github.com/wl-zhao/DiffSwap" }
    ],
    summary: "A 3D-aware masked diffusion framework for high-fidelity, geometry-consistent, and controllable face swapping."
  },
  {
    id: "pointr",
    title: "PoinTr: Diverse Point Cloud Completion with Geometry-Aware Transformers",
    authors: [
      "Xumin Yu*", "Yongming Rao*", "Ziyi Wang", "Zuyan Liu", "Jiwen Lu", "Jie Zhou"
    ],
    venueShort: "ICCV 2021",
    venueFull: "IEEE/CVF International Conference on Computer Vision (ICCV), 2021",
    year: 2021,
    sortDate: "2021-10",
    kind: "paper",
    selected: false,
    theme: "3d-vision",
    badges: [
      { label: "Oral Presentation", tone: "award" }
    ],
    media: { type: "image", src: "images/PoinTr.gif", alt: "PoinTr geometry-aware point cloud completion" },
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2108.08839" },
      { label: "Code", url: "https://github.com/yuxumin/PoinTr/" },
      { label: "中文解读", url: "https://zhuanlan.zhihu.com/p/401928647" }
    ],
    summary: "Reformulates 3D point cloud completion as a set-to-set translation problem using geometry-aware transformers, setting a foundational benchmark in 3D shape completion."
  }
];
