import type { ImageMetadata } from "astro";
// Import partner logos - add logo files to src/images/partners/ as needed
import neo4jLogo from "../../images/logos/neo4j.png";
import instadeepLogo from "../../images/logos/instadeep.png";
import googleLogo from "../../images/logos/google-white.png";
import didaLogo from "../../images/logos/dida.png";
import semrushLogo from "../../images/logos/semrush.svg";
import quantcoLogo from "../../images/logos/quantco.png";
import jetbrainsLogo from "../../images/logos/jetbrains-white.svg";
import gResearchLogo from "../../images/logos/g-research-dark-bg.svg";
import junaLogo from "../../images/logos/juna-white.svg";
import volkswagenLogo from "../../images/logos/volkswagen-white.svg";

export type WorkshopTag = {
    label: string;
    // Tailwind classes applied to the tag badge (e.g. background + text colors)
    className: string;
}

// Common, reusable tag presets
export const FLINTA_TAG: WorkshopTag = {
    label: "FLINTA* Workshop",
    className: "bg-flinta-muted text-gray-300 border border-gray-900",
};

export const PUB_QUIZ_TAG: WorkshopTag = {
    label: "Pub Quiz",
    className: "bg-sky-950/60 text-gray-300 border border-sky-900",
};

class Workshop {
    constructor(public date: Date, public title: string, public name: string, public affiliation: string, public url: string, public description: string = "", public canceled: boolean = false, public image?: ImageMetadata, public tag?: WorkshopTag, public videoId: string = "") {
    }
}

// --------------------------------------------------
// modify HERE to update workshops

export const workshops = [
    // TODO: add other past workshops (maybe also flinta events or even hackathons?)
    new Workshop(new Date("2025-07-08"), "BLISS x Neo4j: Hands-On with GraphRAG - Powering GenAI with Knowledge Graphs", "Martin", "Neo4j", "https://luma.com/7j77q70m?utm_source=blisswebsite", "A hands-on workshop focused on integrating Knowledge Graphs and Retrieval Augmented Generation (RAG) to enhance Generative AI projects by reducing hallucinations and providing access to reliable data.", false, neo4jLogo),
    new Workshop(new Date("2025-12-11"), "BLISS x InstaDeep: Foundational Models for Genomics: Decoding Genomic Sequences", "Miguel Arbesú, Bernardo Almeida, Jonas Hirsch", "InstaDeep", "https://luma.com/f3yb8zn2?utm_source=blisswebsite", "Genomics foundation models have emerged as powerful tools to decode the human genome and understand how genetic variants affect disease and traits. In this hands-on workshop, we will provide an overview of how these models learn the regulatory code of the genome, discuss specific models and applications, and get hands-on experience implementing them.", false, instadeepLogo),
    new Workshop(new Date("2026-01-07"), "BLISS x dida: Theory Meets Practice #1: Opening the Black Box: A Hands-On Guide to Explainable AI for LLMs", "Reduan Achtibat", "dida and Fraunhofer HHI", "https://luma.com/6n2o37qh?utm_source=blisswebsite", "While Large Language Models have demonstrated unprecedented capabilities in reasoning and retrieval, their internal decision-making processes remain largely opaque. As they grow in complexity, treating these models as 'black boxes' is no longer sufficient for building reliable, safe, and transparent systems.", false, didaLogo, undefined, "H-kTBiuxtaI"),
    new Workshop(new Date("2026-01-21"), "BLISS x dida: Theory Meets Practice #2: Giving Eyes to your AI: Engineering Multimodal Agents with Haystack", "Bilge Yücel", "dida and deepset", "https://luma.com/isat12k0?utm_source=blisswebsite", "Large Language Models are no longer limited to text - modern AI systems can see, reason across modalities, and act on rich, multimodal inputs. With these new capabilities comes increased complexity: how do we design multimodal agents that reliably understand visual information, integrate it with language, and remain controllable in real-world applications? We explore how to give your AI eyes by engineering powerful multimodal agents using Haystack", false, didaLogo),
    new Workshop(new Date("2026-02-03"), "BLISS x Google: Unleash the Power of Agentic AI", "Diana Nanova", "Google", "https://luma.com/sd7cl8ft?utm_source=blisswebsite", "A hands-on workshop on designing and deploying scalable AI agents with the open-source Agent Development Kit (ADK). Learn the \"Holy Agent Trinity\" framework for intelligent agent design and architect sophisticated agents from scratch. Python experience recommended; bring your laptop.", false, googleLogo),
    new Workshop(new Date("2026-04-16"), "BLISS x Semrush: Operating Agentic AI in Production", "Saeid Nobakht", "Semrush", "https://luma.com/nklicoct?utm_source=blisswebsite", "Building reliable agentic systems requires more than evaluating individual LLM outputs — it demands a systems-level approach to testing, observability, and operations.", false, semrushLogo),
    new Workshop(new Date("2026-04-29"), "BLISS x dida: Theory Meets Practice #3: Embedded AI - Deep Learning Models on 5€ microcontrollers", "Elias Trommer", "Infineon", "https://luma.com/q57evozo?utm_source=blisswebsite", "In this workshop, we discuss the unique challenges (and solutions) when deploying Deep Learning models to embedded microcontrollers. We’ll cover key differences between embedded vs. server systems, quantization, embedded application anatomy, inference engines, and a step-by-step deployment walkthrough.", false, didaLogo),
    new Workshop(new Date("2026-04-30"), "BLISS x JetBrains: Building AI Agents", "Ivan Dolgov, Aral de Moor", "JetBrains", "https://luma.com/1rmr2buu?utm_source=blisswebsite", "For women and underrepresented genders in tech. Build your own CLI agent powered by Google's Gemma models via Ollama and the smolagents framework, with reasoning, tool calling, and filesystem access through the Model Context Protocol (MCP). Python proficiency recommended; bring your laptop.", false, jetbrainsLogo, FLINTA_TAG),
    new Workshop(new Date("2026-05-08"), "BLISS x G-Research: Pub Quiz", "", "G-Research", "https://share-eu1.hsforms.com/1GfuPr7ijQl6AKWQbD5qw-A2b8apt?utm_source=blisswebsite", "Take on maths-based brain teasers in our unique take on a pub quiz. Test your skills and learn more about the world of quantitative Finance.", false, gResearchLogo, PUB_QUIZ_TAG),
    new Workshop(new Date("2026-05-27"), "BLISS x dida: Theory Meets Practice #4: Explainable Scientific Discovery with AI Memory", "Lazar Obradović", "dida and cognee.ai", "https://luma.com/1sre8dy7?utm_source=blisswebsite", "While LLMs make hypothesis generation cheap, current systems still struggle to connect evidence across papers, domains, and mechanisms in a structured and reusable way. We use Cognee to ingest scientific literature, construct graph-based representations of papers and claims, and evaluate candidate hypotheses with explicit graph- and vector-based metrics.", false, didaLogo, undefined, "3XmrrA1eAtg"),
    new Workshop(new Date("2026-06-03"), "BLISS x juna.ai: The Heuristic Scientist: Open-Ended Algorithm Discovery with LLMs", "Dr. Nima Siboni", "juna.ai", "https://luma.com/7zfk3orp?utm_source=blisswebsite", "A hands-on workshop on using LLMs as 'heuristic scientists' for open-ended algorithm discovery: generating candidate strategies, turning ideas into executable code, evaluating them with simulations or benchmarks, and refining them through feedback. Participants will build their own small discovery loop and explore the trade-offs between creativity and control, exploration and verification, automation and human judgment.", false, junaLogo),
    new Workshop(new Date("2026-06-10"), "BLISS x QuantCo: Build Your Own AI Agent", "Moritz Wilksch, Pavel Zwerschke", "QuantCo", "https://luma.com/brvtw0jd?utm_source=blisswebsite", "A hands-on session transitioning from theory to practice by building a custom AI agent. Start with language model APIs, then create an agent that automates complex document workflows—equipping a model with tools to write, compile, and iteratively fix layout issues in markup code.", false, quantcoLogo),
    new Workshop(new Date("2026-06-24"), "BLISS x dida: Theory Meets Practice #5: AI for Precision Medicine: From Foundation Models to Tumor Tissue Profiling in Computational Pathology", "Lukas Ruff, Christina Embacher, Jonas Dippel, Maaike Galama", "dida and Aignostics", "https://luma.com/zzuvu98h?utm_source=blisswebsite", "Digital pathology turns stained tissue slides into gigapixel images — a uniquely demanding frontier for machine learning. Aignostics walks you from core ML research to real-world application: digital pathology fundamentals, building robust pathology foundation models, and hands-on tumor microenvironment profiling with OpenTME and TME Studio.", false, didaLogo, undefined, "vvbf_VSNSco"),
    new Workshop(
        new Date("2026-12-09"),
        "BLISS x Volkswagen: AI in Business – Redesigning Work & Human-AI Collaboration",
        "",
        "Volkswagen",
        "https://platform.bliss.berlin/events/volkswagen-x-bliss-workshop-659dd3?utm_source=blisswebsite",
        `Explore how teams share work and make decisions when AI agents join them. Work through practical scenarios with other students and meet the Volkswagen team afterwards.

Applications are open to bachelor’s students in their third semester or later and to master’s students. While the event is in English, German proficiency at B1/B2 level or above is required.`,
        false,
        volkswagenLogo,
    ),
    new Workshop(
        new Date("2027-02-03"),
        "BLISS x QuantCo: Build Your Own AI Agent",
        "Moritz Wilksch, Pavel Zwerschke",
        "QuantCo",
        "https://platform.bliss.berlin/events/bliss-x-quantco-workshop-17a976?utm_source=blisswebsite",
        `Build an AI agent that turns a document mockup into a finished layout. In a live coding session, you’ll use a language model API to write markup, compile it and fix layout errors.

The workshop lasts about two hours, followed by networking at QuantCo. Open to current bachelor’s, master’s and PhD students.`,
        false,
        quantcoLogo,
    ),
];
