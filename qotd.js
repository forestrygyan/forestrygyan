// ===============================
// QUESTION OF THE DAY (DATE-WISE)
// ===============================

const questions = [
    {
        date: "2026-01-13",
        text: "Explain the concept of sustainable yield in forest management."
    },
    {
        date: "2026-01-14",
        text: "Why is mangrove conservation crucial for coastal climate resilience?"
    },
    {
        date: "2026-01-15",
        text: "Which is the only floating national park in the world, and why is it ecologically significant?"
    },
    {
        date: "2026-01-16",
        text: "What is Silvics and how it is diffrenet from Silviculture?"
    },
    {
    date: "2026-01-17",
    text: "Differentiate between natural regeneration and artificial regeneration in forestry."
},
{
    date: "2026-01-18",
    text: "What is the concept of sustained yield and why is it important in forest management?"
},
{
    date: "2026-01-19",
    text: "Explain the difference between reserved forests, protected forests, and unclassed forests."
},
{
    date: "2026-01-20",
    text: "What is agroforestry? Discuss its ecological and economic benefits."
},
{
    date: "2026-01-21",
    text: "What is forest fragmentation and how does it affect biodiversity?"
},
{
    date: "2026-01-22",
    text: "Explain crown density and its significance in forest survey and assessment."
},
{
    date: "2026-01-23",
    text: "What are invasive alien species? Mention their impact on Indian forests."
},
{
    date: "2026-01-24",
    text: "Define carbon sequestration and explain the role of forests in climate change mitigation."
},
{
    date: "2026-01-25",
    text: "What is social forestry? How is it different from farm forestry?"
},
{
    date: "2026-01-26",
    text: "Explain the concept of working plan in forestry."
},
{
    date: "2026-01-27",
    text: "What is forest fire? Distinguish between surface fire, crown fire, and ground fire."
},
{
    date: "2026-01-28",
    text: "Define biodiversity hotspots. Why are they important for conservation planning?"
},
{
    date: "2026-01-29",
    text: "What is the importance of mangrove forests in coastal ecosystem stability?"
},
{
    date: "2026-01-30",
    text: "Explain the term growing stock and its relevance in forest inventory."
},
{   date: "2026-02-01",
    text: "What is carbon sequestration? Explain the role of forests as carbon sinks."
},
{
    date: "2026-02-02",
    text: "Define agroforestry. Discuss its significance in climate-resilient agriculture."
},
{
    date: "2026-02-03",
    text: "What is biodiversity offsetting? Critically examine its effectiveness."
},
{
    date: "2026-02-04",
    text: "Explain the concept of ecological restoration with reference to degraded forest lands."
},
{
    date: "2026-02-05",
    text: "What are invasive alien species (IAS)? Discuss their ecological impacts in India."
},
{
    date: "2026-02-06",
    text: "Discuss the objectives and limitations of the Forest Conservation Act, 1980."
},
{
    date: "2026-02-07",
    text: "What is REDD+? Examine India’s approach towards REDD+ implementation."
},
{
    date: "2026-02-08",
    text: "Explain the concept of wildlife corridors and their importance in conservation."
},
{
    date: "2026-02-09",
    text: "What is the difference between ex-situ and in-situ conservation? Give examples."
},
{
    date: "2026-02-10",
    text: "Discuss the role of mangroves in coastal protection and climate change mitigation."
},
{
    date: "2026-02-11",
    text: "What is ecosystem services approach? Explain its relevance in forest management."
},
{
    date: "2026-02-12",
    text: "Explain the causes and consequences of forest fragmentation."
},
{
    date: "2026-02-13",
    text: "What are Biosphere Reserves? How are they different from National Parks?"
},
{
    date: "2026-02-14",
    text: "Discuss the impact of climate change on forest phenology and productivity."
},
{
    date: "2026-02-15",
    text: "What is community forestry? Evaluate its role in sustainable forest management."
},
{
    date: "2026-02-16",
    text: "Explain the concept of landscape-level conservation with suitable examples."
},
{
    date: "2026-02-17",
    text: "What is the National Forest Policy, 1988? Discuss its major objectives."
},
{
    date: "2026-02-18",
    text: "Discuss the importance of forest fire management in the context of climate change."
},
{
    date: "2026-02-19",
    text: "What are non-timber forest products (NTFPs)? Explain their socio-economic importance."
},
{
    date: "2026-02-20",
    text: "Explain the role of forests in achieving India’s Nationally Determined Contributions (NDCs)."
},
{
    date: "2026-02-21",
    text: "What is sustainable forest management (SFM)? Discuss its key principles."
},
{
    date: "2026-02-22",
    text: "Discuss the ecological significance of wetlands with special reference to Ramsar sites."
},
{
    date: "2026-02-23",
    text: "What is environmental impact assessment (EIA)? Examine its relevance for forestry projects."
},
{
    date: "2026-02-24",
    text: "Explain the concept of green accounting and its relevance to environmental governance."
},
{
    date: "2026-02-25",
    text: "What are sacred groves? Discuss their role in biodiversity conservation."
},
{
    date: "2026-02-26",
    text: "Discuss the challenges in conservation of endangered forest-dwelling species in India."
},
{
    date: "2026-02-27",
    text: "What is climate-smart forestry? Explain its significance in the Indian context."
},
{
    date: "2026-02-28",
    text: "Explain the interlinkages between forests, livelihoods, and sustainable development."
},
{
    date: "2026-03-01",
    text: "Discuss the significance of the Green Credit Programme in promoting sustainable forest management in India."
},
{
    date: "2026-03-02",
    text: "What are invasive alien species? Examine their impact on forest ecosystems with suitable examples."
},
{
    date: "2026-03-03",
    text: "Explain the concept of ecosystem services. Classify them with reference to forest ecosystems."
},
{
    date: "2026-03-04",
    text: "Critically analyze the role of Joint Forest Management (JFM) in conservation and livelihood security."
},
{
    date: "2026-03-05",
    text: "What is REDD+? Evaluate its potential in mitigating climate change and conserving forests in developing countries."
},
{
    date: "2026-03-06",
    text: "Discuss the causes and consequences of forest fires in India and suggest mitigation strategies."
},
{
    date: "2026-03-07",
    text: "Explain the importance of mangrove ecosystems in coastal protection and biodiversity conservation."
},
{
    date: "2026-03-08",
    text: "What are biodiversity hotspots? Identify the hotspots in India and explain their ecological significance."
},
{
    date: "2026-03-09",
    text: "Discuss the impact of climate change on forest types and distribution in India."
},
{
    date: "2026-03-10",
    text: "What is agroforestry? Examine its role in enhancing farmers’ income and ecological sustainability."
},
{
    date: "2026-03-11",
    text: "Explain the objectives and key features of the Forest Rights Act, 2006. Evaluate its implementation challenges."
},
{
    date: "2026-03-12",
    text: "What is the significance of wildlife corridors in conservation? Discuss with examples from India."
},
{
    date: "2026-03-13",
    text: "Discuss the role of urban forestry in improving environmental quality in cities."
},
{
    date: "2026-03-14",
    text: "What are Ramsar sites? Highlight their importance in wetland conservation with Indian examples."
},
{
    date: "2026-03-15",
    text: "Examine the causes of human-wildlife conflict in India and suggest sustainable solutions."
},
{
    date: "2026-03-16",
    text: "Discuss the role of National Afforestation Programme (NAP) in increasing forest cover in India."
},
{
    date: "2026-03-17",
    text: "What is carbon sequestration? Explain the role of forests in carbon storage and climate regulation."
},
{
    date: "2026-03-18",
    text: "Explain the concept of sustainable forest management. What are its key principles?"
},
{
    date: "2026-03-19",
    text: "Discuss the importance of Non-Timber Forest Products (NTFPs) in tribal livelihoods."
},
{
    date: "2026-03-20",
    text: "What are wildlife sanctuaries and national parks? Differentiate between them with examples."
},
{
    date: "2026-03-21",
    text: "Examine the role of Forest Survey of India (FSI) in forest resource assessment."
},
{
    date: "2026-03-22",
    text: "What is eco-restoration? Discuss its importance in degraded forest landscapes."
},
{
    date: "2026-03-23",
    text: "Explain the causes and impacts of desertification in India."
},
{
    date: "2026-03-24",
    text: "Discuss the significance of Biosphere Reserves in biodiversity conservation."
},
{
    date: "2026-03-25",
    text: "What are sacred groves? Highlight their ecological and cultural importance."
},
{
    date: "2026-03-26",
    text: "Examine the role of environmental impact assessment (EIA) in forest conservation."
},
{
    date: "2026-03-27",
    text: "Discuss the objectives and significance of Project Tiger in India."
},
{
    date: "2026-03-28",
    text: "What is climate resilience in forestry? Explain strategies to enhance it."
},
{
    date: "2026-03-29",
    text: "Explain the role of wetlands in maintaining ecological balance."
},
{
    date: "2026-03-30",
    text: "Discuss the challenges in implementation of Compensatory Afforestation Fund (CAMPA)."
},
{
    date: "2026-03-31",
    text: "What is participatory forest management? Analyze its effectiveness in India."
},
{
    date: "2026-04-01",
    text: "Examine the impact of mining activities on forest ecosystems."
},
{
    date: "2026-04-02",
    text: "Discuss the importance of ecological corridors in wildlife conservation."
},
{
    date: "2026-04-03",
    text: "What are endangered species? Explain the criteria used by IUCN for classification."
},
{
    date: "2026-04-04",
    text: "Analyze the role of community reserves in biodiversity conservation."
},
{
    date: "2026-04-05",
    text: "Discuss the impact of shifting cultivation on forest ecosystems."
},
{
    date: "2026-04-06",
    text: "What is social forestry? Evaluate its success in India."
},
{
    date: "2026-04-07",
    text: "Explain the role of forests in the hydrological cycle."
},
{
    date: "2026-04-08",
    text: "Discuss the causes and consequences of habitat fragmentation."
},
{
    date: "2026-04-09",
    text: "What are biodiversity conservation strategies? Explain in-situ and ex-situ methods."
},
{
    date: "2026-04-10",
    text: "Examine the role of National Green Tribunal (NGT) in environmental governance."
},
{
    date: "2026-04-11",
    text: "Discuss the importance of forest certification in sustainable forestry."
},
{
    date: "2026-04-12",
    text: "What is eco-tourism? Evaluate its benefits and challenges in forest areas."
},
{
    date: "2026-04-13",
    text: "Discuss the role of forests in achieving India’s climate commitments under the Paris Agreement."
},
{
    date: "2026-04-14",
    text: "What are keystone species? Explain their importance in ecosystem stability."
},
{
    date: "2026-04-15",
    text: "Examine the causes of biodiversity loss in forest ecosystems."
},
{
    date: "2026-04-16",
    text: "Discuss the importance of World Environment Day and its relevance to forest conservation."
},
{
    date: "2026-04-17",
    text: "What are climate-induced forest disturbances? Explain with examples."
},
{
    date: "2026-04-18",
    text: "Analyze the role of technology (GIS, remote sensing) in forest management."
},
{
    date: "2026-04-19",
    text: "Discuss the importance of soil conservation in forest ecosystems."
},
{
    date: "2026-04-20",
    text: "What is wildlife conservation? Explain its significance in maintaining ecological balance."
},
{
    date: "2026-04-21",
    text: "Examine the causes and impacts of poaching on biodiversity."
},
{
    date: "2026-04-22",
    text: "Discuss the role of forests in disaster risk reduction."
},
{
    date: "2026-04-23",
    text: "What are protected areas? Classify them and explain their importance."
},
{
    date: "2026-04-24",
    text: "Analyze the impact of infrastructure development on forest ecosystems."
},
{
    date: "2026-04-25",
    text: "Discuss the significance of genetic diversity in forest species."
},
{
    date: "2026-04-26",
    text: "What is ecosystem restoration? Explain global initiatives related to it."
},
{
    date: "2026-04-27",
    text: "Examine the role of forests in maintaining biodiversity."
},
{
    date: "2026-04-28",
    text: "Discuss the impact of climate change on wildlife migration patterns."
},
{
    date: "2026-04-29",
    text: "What are buffer zones? Explain their importance in protected area management."
},
{
    date: "2026-04-30",
    text: "Analyze the role of NGOs in forest conservation in India."
},
{
    date: "2026-05-01",
    text: "Discuss the concept of ecological footprint and its relevance to forest conservation."
},
{
    date: "2026-05-02",
    text: "What are forest-based industries? Examine their impact on sustainability."
},
{
    date: "2026-05-03",
    text: "Explain the importance of environmental ethics in forest conservation."
},
{
    date: "2026-05-04",
    text: "Discuss the role of indigenous knowledge in sustainable forest management."
},
{
    date: "2026-05-05",
    text: "What is habitat degradation? Explain its causes and consequences."
},
{
    date: "2026-05-06",
    text: "Analyze the role of international conventions in biodiversity conservation."
},
{
    date: "2026-05-07",
    text: "Discuss the challenges of balancing development and forest conservation in India."
},
{
    date: "2026-05-08",
    text: "What are ecosystem-based adaptation strategies? Explain with examples."
},
{
    date: "2026-05-09",
    text: "Examine the importance of forest policies in India’s environmental governance."
},
{
    date: "2026-05-10",
    text: "Discuss the role of afforestation and reforestation in combating climate change."
},
{
    date: "2026-05-11",
    text: "What are wildlife protection laws in India? Evaluate their effectiveness."
},
{
    date: "2026-05-12",
    text: "Summarize the key challenges and future prospects of forest conservation in India."
},
{
    date: "2026-05-13",
    text: "Discuss the role of National Biodiversity Authority (NBA) in conservation efforts."
},
{
    date: "2026-05-14",
    text: "What are climate refugia? Explain their significance in biodiversity conservation."
},
{
    date: "2026-05-15",
    text: "Analyze the role of eco-sensitive zones (ESZs) in environmental protection."
},
{
    date: "2026-05-16",
    text: "Discuss the importance of forest fire early warning systems in India."
},
{
    date: "2026-05-17",
    text: "What are payment for ecosystem services (PES)? Evaluate their applicability in India."
},
{
    date: "2026-05-18",
    text: "Examine the role of afforestation in land degradation neutrality."
},
{
    date: "2026-05-19",
    text: "Discuss the impact of linear infrastructure on wildlife habitats."
},
{
    date: "2026-05-20",
    text: "What are biodiversity registers? Explain their role in conservation."
},
{
    date: "2026-05-21",
    text: "Analyze the role of climate finance in forest conservation."
},
{
    date: "2026-05-22",
    text: "Discuss the importance of transboundary conservation initiatives."
},
{
    date: "2026-05-23",
    text: "What is assisted natural regeneration? Explain its significance."
},
{
    date: "2026-05-24",
    text: "Examine the role of mangroves in blue carbon ecosystems."
},
{
    date: "2026-05-25",
    text: "Discuss the impact of urbanization on peri-urban forests."
},
{
    date: "2026-05-26",
    text: "What are flagship species? Explain their role in conservation awareness."
},
{
    date: "2026-05-27",
    text: "Analyze the importance of soil biodiversity in forest ecosystems."
},
{
    date: "2026-05-28",
    text: "Discuss the role of community participation in forest fire management."
},
{
    date: "2026-05-29",
    text: "What are ecological restoration corridors? Explain their importance."
},
{
    date: "2026-05-30",
    text: "Examine the challenges in implementing biodiversity offsetting."
},
{
    date: "2026-05-31",
    text: "Discuss the role of forest-based carbon markets in climate mitigation."
},
{
    date: "2026-06-01",
    text: "What are nature-based solutions (NbS)? Explain their relevance in climate change mitigation."
},
{
    date: "2026-06-02",
    text: "Analyze the role of forest governance in achieving sustainable development goals (SDGs)."
},
{
    date: "2026-06-03",
    text: "Discuss the importance of wildlife genetics in conservation biology."
},
{
    date: "2026-06-04",
    text: "What is ecological succession? Explain its stages in forest ecosystems."
},
{
    date: "2026-06-05",
    text: "Examine the role of forests in regulating microclimate."
},
{
    date: "2026-06-06",
    text: "Discuss the significance of environmental education in forest conservation."
},
{
    date: "2026-06-07",
    text: "What are biodiversity corridors? Explain their importance in fragmented landscapes."
},
{
    date: "2026-06-08",
    text: "Analyze the role of satellite monitoring in forest conservation."
},
{
    date: "2026-06-09",
    text: "Discuss the impact of climate change on phenology of forest species."
},
{
    date: "2026-06-10",
    text: "What are forest ecosystem thresholds? Explain their significance."
},
{
    date: "2026-06-11",
    text: "Examine the role of international agreements like CBD in forest conservation."
},
{
    date: "2026-06-12",
    text: "Discuss the importance of watershed management in forest areas."
},
{
    date: "2026-06-13",
    text: "What are conservation reserves? Explain their role in India’s protected area network."
},
{
    date: "2026-06-14",
    text: "Analyze the role of biodiversity informatics in conservation planning."
},
{
    date: "2026-06-15",
    text: "Discuss the significance of pollinators in forest ecosystems."
},
{
    date: "2026-06-16",
    text: "What are forest rights committees? Explain their role under FRA, 2006."
},
{
    date: "2026-06-17",
    text: "Examine the impact of climate extremes on forest productivity."
},
{
    date: "2026-06-18",
    text: "Discuss the role of green infrastructure in urban forestry."
},
{
    date: "2026-06-19",
    text: "What are ecosystem tipping points? Explain with examples."
},
{
    date: "2026-06-20",
    text: "Analyze the importance of forest landscape restoration (FLR)."
},
{
    date: "2026-06-21",
    text: "Discuss the role of youth and local communities in conservation efforts."
},
{
    date: "2026-06-22",
    text: "What are biodiversity credits? Explain their emerging role in conservation finance."
},
{
    date: "2026-06-23",
    text: "Examine the role of wetlands in carbon sequestration."
},
{
    date: "2026-06-24",
    text: "Discuss the importance of ecological economics in forest resource management."
},
{
    date: "2026-06-25",
    text: "What are forest degradation drivers? Analyze their impact in India."
},
{
    date: "2026-06-26",
    text: "Examine the role of participatory GIS in forest management."
},
{
    date: "2026-06-27",
    text: "Discuss the challenges of implementing sustainable forest certification in India."
},
{
    date: "2026-06-28",
    text: "What are climate-smart landscapes? Explain their relevance."
},
{
    date: "2026-06-29",
    text: "Analyze the role of biodiversity mainstreaming in policy-making."
},
{
    date: "2026-06-30",
    text: "Discuss the future of forest conservation in the context of climate change and development pressures."
},
    
    // JULY 2026 — SILVICULTURE
    { date: "2026-07-01", text: "Explain the objectives and scope of silviculture in sustainable forest management." },
    { date: "2026-07-02", text: "Differentiate between silvics and silviculture with suitable examples." },
    { date: "2026-07-03", text: "Discuss the ecological factors influencing natural regeneration of forests." },
    { date: "2026-07-04", text: "Explain the shelterwood system and its suitability for Indian forests." },
    { date: "2026-07-05", text: "Compare clear felling and selection systems of forest management." },
    { date: "2026-07-06", text: "Describe the principles and applications of the coppice system." },
    { date: "2026-07-07", text: "Discuss the advantages and limitations of artificial regeneration." },
    { date: "2026-07-08", text: "Explain the role of seed provenance in successful forest plantations." },
    { date: "2026-07-09", text: "Describe methods used to break seed dormancy in forest tree species." },
    { date: "2026-07-10", text: "Discuss the importance of nursery management in forestry." },
    { date: "2026-07-11", text: "Explain the factors affecting seedling survival after transplantation." },
    { date: "2026-07-12", text: "Describe thinning and its objectives in forest stands." },
    { date: "2026-07-13", text: "Differentiate between cleaning, weeding and thinning operations." },
    { date: "2026-07-14", text: "Explain pruning and its effects on timber quality." },
    { date: "2026-07-15", text: "Discuss the concept and significance of rotation in forestry." },
    { date: "2026-07-16", text: "Compare biological rotation and economic rotation." },
    { date: "2026-07-17", text: "Explain the causes and management implications of forest succession." },
    { date: "2026-07-18", text: "Discuss the characteristics and management of uneven-aged forests." },
    { date: "2026-07-19", text: "Describe the silvicultural requirements of Pinus roxburghii." },
    { date: "2026-07-20", text: "Explain the ecological and economic importance of Cedrus deodara." },
    { date: "2026-07-21", text: "Discuss regeneration challenges in Himalayan oak forests." },
    { date: "2026-07-22", text: "Explain the role of mycorrhizae in forest tree growth." },
    { date: "2026-07-23", text: "Describe the causes and consequences of forest fragmentation." },
    { date: "2026-07-24", text: "Discuss the significance of mixed-species plantations." },
    { date: "2026-07-25", text: "Explain the importance of stand density in forest productivity." },
    { date: "2026-07-26", text: "Describe site quality assessment in forest management." },
    { date: "2026-07-27", text: "Discuss the impact of grazing on forest regeneration." },
    { date: "2026-07-28", text: "Explain assisted natural regeneration and its applications." },
    { date: "2026-07-29", text: "Describe the role of fire in shaping pine forest ecosystems." },
    { date: "2026-07-30", text: "Discuss strategies for restoring degraded hill forests." },
    { date: "2026-07-31", text: "Evaluate the role of silviculture in climate-resilient forestry." },

    // AUGUST 2026 — AGROFORESTRY & SOCIAL FORESTRY
    { date: "2026-08-01", text: "Define agroforestry and explain its major components." },
    { date: "2026-08-02", text: "Differentiate between agrisilviculture and silvopastoral systems." },
    { date: "2026-08-03", text: "Discuss the benefits of homegardens as an agroforestry system." },
    { date: "2026-08-04", text: "Explain alley cropping and its suitability for smallholders." },
    { date: "2026-08-05", text: "Describe the role of windbreaks and shelterbelts in agriculture." },
    { date: "2026-08-06", text: "Discuss tree-crop interactions in agroforestry systems." },
    { date: "2026-08-07", text: "Explain competition and complementarity in agroforestry." },
    { date: "2026-08-08", text: "Describe the importance of nitrogen-fixing trees in farming systems." },
    { date: "2026-08-09", text: "Discuss the role of agroforestry in soil conservation." },
    { date: "2026-08-10", text: "Explain how agroforestry contributes to carbon sequestration." },
    { date: "2026-08-11", text: "Describe opportunities and constraints of agroforestry in Himachal Pradesh." },
    { date: "2026-08-12", text: "Discuss the significance of the National Agroforestry Policy, 2014." },
    { date: "2026-08-13", text: "Explain the role of multipurpose tree species in rural livelihoods." },
    { date: "2026-08-14", text: "Describe suitable agroforestry models for rainfed farming." },
    { date: "2026-08-15", text: "Discuss fodder trees and their importance in mountain agriculture." },
    { date: "2026-08-16", text: "Explain the concept of social forestry and its objectives." },
    { date: "2026-08-17", text: "Differentiate between farm forestry and community forestry." },
    { date: "2026-08-18", text: "Discuss the role of joint forest management in local participation." },
    { date: "2026-08-19", text: "Explain the concept of participatory forest management." },
    { date: "2026-08-20", text: "Describe the importance of non-timber forest products in rural economies." },
    { date: "2026-08-21", text: "Discuss sustainable harvesting practices for medicinal plants." },
    { date: "2026-08-22", text: "Explain Good Agricultural and Collection Practices for medicinal plants." },
    { date: "2026-08-23", text: "Describe the role of bamboo in livelihood-oriented forestry." },
    { date: "2026-08-24", text: "Discuss the potential of trees on farms for biodiversity conservation." },
    { date: "2026-08-25", text: "Explain the benefits and challenges of integrating fruit trees with crops." },
    { date: "2026-08-26", text: "Describe the concept of ecosystem services in agroforestry." },
    { date: "2026-08-27", text: "Discuss the role of agroforestry in reducing land degradation." },
    { date: "2026-08-28", text: "Explain the challenges of measuring carbon stocks in agroforestry." },
    { date: "2026-08-29", text: "Describe how agroforestry can support climate adaptation." },
    { date: "2026-08-30", text: "Discuss policy barriers to agroforestry adoption in India." },
    { date: "2026-08-31", text: "Design a suitable agroforestry model for a mid-hill village." },

    // SEPTEMBER 2026 — FOREST ECOLOGY & WILDLIFE
    { date: "2026-09-01", text: "Define forest ecology and explain the structure of a forest ecosystem." },
    { date: "2026-09-02", text: "Discuss energy flow and trophic levels in forest ecosystems." },
    { date: "2026-09-03", text: "Explain nutrient cycling with reference to forest litter." },
    { date: "2026-09-04", text: "Describe primary and secondary succession in forests." },
    { date: "2026-09-05", text: "Discuss ecological pyramids and their limitations." },
    { date: "2026-09-06", text: "Explain the role of decomposers in forest soil fertility." },
    { date: "2026-09-07", text: "Describe the hydrological functions of forests." },
    { date: "2026-09-08", text: "Discuss the influence of altitude on Himalayan vegetation." },
    { date: "2026-09-09", text: "Explain ecotones and edge effects in fragmented forests." },
    { date: "2026-09-10", text: "Describe ecological niches with examples from forest ecosystems." },
    { date: "2026-09-11", text: "Discuss the role of keystone species in biodiversity conservation." },
    { date: "2026-09-12", text: "Explain alpha, beta and gamma diversity." },
    { date: "2026-09-13", text: "Describe the importance of genetic diversity in forest trees." },
    { date: "2026-09-14", text: "Discuss invasive alien species and their impacts on native forests." },
    { date: "2026-09-15", text: "Explain the causes of human-wildlife conflict in India." },
    { date: "2026-09-16", text: "Describe in-situ and ex-situ biodiversity conservation." },
    { date: "2026-09-17", text: "Discuss the role of wildlife corridors in landscape connectivity." },
    { date: "2026-09-18", text: "Explain the concept of carrying capacity in wildlife management." },
    { date: "2026-09-19", text: "Describe methods of wildlife population estimation." },
    { date: "2026-09-20", text: "Discuss the ecological importance of wetlands." },
    { date: "2026-09-21", text: "Explain the role of mangroves in coastal protection." },
    { date: "2026-09-22", text: "Describe the conservation importance of sacred groves." },
    { date: "2026-09-23", text: "Discuss ecosystem restoration versus ecological rehabilitation." },
    { date: "2026-09-24", text: "Explain the impact of forest fires on soil and biodiversity." },
    { date: "2026-09-25", text: "Describe the role of pollinators in forest regeneration." },
    { date: "2026-09-26", text: "Discuss the importance of deadwood in forest ecosystems." },
    { date: "2026-09-27", text: "Explain the concept of ecological resilience." },
    { date: "2026-09-28", text: "Describe how climate change affects species distribution ranges." },
    { date: "2026-09-29", text: "Discuss the role of protected areas in biodiversity conservation." },
    { date: "2026-09-30", text: "Evaluate community participation in wildlife conservation." },

    // OCTOBER 2026 — MENSURATION, GIS & MANAGEMENT
    { date: "2026-10-01", text: "Define forest mensuration and discuss its importance." },
    { date: "2026-10-02", text: "Explain the principles of diameter measurement in standing trees." },
    { date: "2026-10-03", text: "Describe methods of measuring tree height in the field." },
    { date: "2026-10-04", text: "Differentiate between form factor and form quotient." },
    { date: "2026-10-05", text: "Explain the use of volume tables in forestry." },
    { date: "2026-10-06", text: "Discuss the concept of basal area and its applications." },
    { date: "2026-10-07", text: "Describe methods of estimating stand volume." },
    { date: "2026-10-08", text: "Explain current annual increment and mean annual increment." },
    { date: "2026-10-09", text: "Discuss the relationship between CAI and MAI in rotation decisions." },
    { date: "2026-10-10", text: "Explain sampling methods used in forest inventories." },
    { date: "2026-10-11", text: "Differentiate between systematic and stratified random sampling." },
    { date: "2026-10-12", text: "Describe the importance of permanent sample plots." },
    { date: "2026-10-13", text: "Discuss sources of error in forest inventory measurements." },
    { date: "2026-10-14", text: "Explain biomass estimation using allometric equations." },
    { date: "2026-10-15", text: "Describe methods of estimating forest carbon stocks." },
    { date: "2026-10-16", text: "Discuss the use of remote sensing in forest cover assessment." },
    { date: "2026-10-17", text: "Explain the differences between spatial and spectral resolution." },
    { date: "2026-10-18", text: "Describe the role of GIS in forest resource planning." },
    { date: "2026-10-19", text: "Discuss applications of GPS and GNSS in forest surveys." },
    { date: "2026-10-20", text: "Explain supervised and unsupervised image classification." },
    { date: "2026-10-21", text: "Describe the use of NDVI in vegetation monitoring." },
    { date: "2026-10-22", text: "Discuss the role of LiDAR in forest canopy assessment." },
    { date: "2026-10-23", text: "Explain how drones can support forest monitoring." },
    { date: "2026-10-24", text: "Describe the objectives of forest working plans." },
    { date: "2026-10-25", text: "Discuss the principles of sustained yield in forest management." },
    { date: "2026-10-26", text: "Explain normal forest and its theoretical significance." },
    { date: "2026-10-27", text: "Describe the concept of growing stock in forest assessment." },
    { date: "2026-10-28", text: "Discuss the limitations of remote sensing for biomass estimation." },
    { date: "2026-10-29", text: "Explain the role of forest inventory data in management decisions." },
    { date: "2026-10-30", text: "Describe uncertainty in forest carbon accounting." },
    { date: "2026-10-31", text: "Evaluate how technology can improve forest monitoring in India." },

    // NOVEMBER 2026 — POLICY, LAWS & GOVERNANCE
    { date: "2026-11-01", text: "Discuss the objectives of India's National Forest Policy, 1988." },
    { date: "2026-11-02", text: "Explain the significance of the Indian Forest Act, 1927." },
    { date: "2026-11-03", text: "Describe the key provisions of the Wildlife (Protection) Act, 1972." },
    { date: "2026-11-04", text: "Discuss the purpose of the Forest (Conservation) Act, 1980." },
    { date: "2026-11-05", text: "Explain the role of the Forest Rights Act, 2006 in forest governance." },
    { date: "2026-11-06", text: "Differentiate between national parks and wildlife sanctuaries." },
    { date: "2026-11-07", text: "Discuss conservation reserves and community reserves in India." },
    { date: "2026-11-08", text: "Explain the objectives of the Biological Diversity Act, 2002." },
    { date: "2026-11-09", text: "Describe the functions of the National Biodiversity Authority." },
    { date: "2026-11-10", text: "Discuss the role of the National Green Tribunal in environmental governance." },
    { date: "2026-11-11", text: "Explain environmental impact assessment for development projects." },
    { date: "2026-11-12", text: "Describe the principles of sustainable forest management." },
    { date: "2026-11-13", text: "Discuss the concept of ecosystem-based forest management." },
    { date: "2026-11-14", text: "Explain the role of the Forest Survey of India." },
    { date: "2026-11-15", text: "Describe the importance of the India State of Forest Report." },
    { date: "2026-11-16", text: "Discuss the role of forest certification in responsible timber trade." },
    { date: "2026-11-17", text: "Explain the concept of payment for ecosystem services." },
    { date: "2026-11-18", text: "Describe the opportunities and limitations of forest carbon markets." },
    { date: "2026-11-19", text: "Discuss REDD+ and its relevance for developing countries." },
    { date: "2026-11-20", text: "Explain the role of the UNFCCC in climate governance." },
    { date: "2026-11-21", text: "Describe the objectives of the Convention on Biological Diversity." },
    { date: "2026-11-22", text: "Discuss the significance of the Kunming-Montreal Global Biodiversity Framework." },
    { date: "2026-11-23", text: "Explain the role of CITES in regulating wildlife trade." },
    { date: "2026-11-24", text: "Describe the purpose of the Ramsar Convention." },
    { date: "2026-11-25", text: "Discuss the role of local institutions in forest governance." },
    { date: "2026-11-26", text: "Explain the importance of gender inclusion in forest management." },
    { date: "2026-11-27", text: "Describe conflicts between conservation goals and infrastructure development." },
    { date: "2026-11-28", text: "Discuss the role of environmental education in forest conservation." },
    { date: "2026-11-29", text: "Explain how community-based monitoring can improve forest governance." },
    { date: "2026-11-30", text: "Evaluate challenges in enforcing forest and wildlife laws in India." },

    // DECEMBER 2026 — CLIMATE CHANGE & CONSERVATION
    { date: "2026-12-01", text: "Discuss the impacts of rising temperatures on Himalayan forest ecosystems." },
    { date: "2026-12-02", text: "Explain the relationship between forests and the global carbon cycle." },
    { date: "2026-12-03", text: "Describe mitigation and adaptation measures in forestry." },
    { date: "2026-12-04", text: "Discuss climate-smart forest management strategies." },
    { date: "2026-12-05", text: "Explain the causes and consequences of increasing forest fire risk." },
    { date: "2026-12-06", text: "Describe methods of forest fire prevention and early warning." },
    { date: "2026-12-07", text: "Discuss the role of forest restoration in climate mitigation." },
    { date: "2026-12-08", text: "Explain the importance of native species in restoration projects." },
    { date: "2026-12-09", text: "Describe the potential impacts of extreme rainfall on mountain forests." },
    { date: "2026-12-10", text: "Discuss landslide risk reduction through forest management." },
    { date: "2026-12-11", text: "Explain how drought affects forest growth and mortality." },
    { date: "2026-12-12", text: "Describe the role of forests in watershed management." },
    { date: "2026-12-13", text: "Discuss the concept of nature-based solutions to climate change." },
    { date: "2026-12-14", text: "Explain the challenges of afforestation in dryland ecosystems." },
    { date: "2026-12-15", text: "Describe the environmental risks of monoculture plantations." },
    { date: "2026-12-16", text: "Discuss the role of urban forestry in climate adaptation." },
    { date: "2026-12-17", text: "Explain the significance of blue carbon ecosystems." },
    { date: "2026-12-18", text: "Describe the potential of biochar in sustainable land management." },
    { date: "2026-12-19", text: "Discuss how forest pests and diseases may respond to climate change." },
    { date: "2026-12-20", text: "Explain the role of assisted migration in forest conservation." },
    { date: "2026-12-21", text: "Describe how phenological changes affect forest biodiversity." },
    { date: "2026-12-22", text: "Discuss the relationship between forest conservation and food security." },
    { date: "2026-12-23", text: "Explain the importance of climate-resilient seed sources." },
    { date: "2026-12-24", text: "Describe the role of forest landscape restoration in India." },
    { date: "2026-12-25", text: "Discuss the trade-offs between hydropower development and forest conservation." },
    { date: "2026-12-26", text: "Explain how road construction affects Himalayan forest ecosystems." },
    { date: "2026-12-27", text: "Describe strategies for reducing human-wildlife conflict under climate change." },
    { date: "2026-12-28", text: "Discuss how local communities can participate in climate adaptation." },
    { date: "2026-12-29", text: "Explain the importance of long-term ecological monitoring." },
    { date: "2026-12-30", text: "Evaluate India's opportunities for integrating biodiversity and climate action." },
    { date: "2026-12-31", text: "Discuss the future of sustainable forestry amid climate change and development pressures." },



];

// Sort questions chronologically
questions.sort((a, b) => new Date(a.date) - new Date(b.date));

let currentIndex = 0;

// Get element after DOM loads
document.addEventListener("DOMContentLoaded", () => {
    const qotdText = document.getElementById("qotd-text");

    function getLatestQuestionIndex() {
        const today = new Date().toISOString().split("T")[0];

        for (let i = questions.length - 1; i >= 0; i--) {
            if (questions[i].date <= today) {
                return i;
            }
        }
        return 0;
    }

    function showQuestion() {
        qotdText.textContent =
            "Q. (" + questions[currentIndex].date + ") " +
            questions[currentIndex].text;
    }

    // Expose functions globally for buttons
    window.nextQuestion = function () {
        if (currentIndex < questions.length - 1) {
            currentIndex++;
            showQuestion();
        }
    };

    window.prevQuestion = function () {
        if (currentIndex > 0) {
            currentIndex--;
            showQuestion();
        }
    };

    // Load latest question on page load
    currentIndex = getLatestQuestionIndex();
    showQuestion();
});
// ===============================
// FOUNDER IMAGE MODAL (IG DP STYLE)
// ===============================

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("founderModal");

    window.openFounderModal = function () {
        modal.classList.add("active");
    };

    window.closeFounderModal = function () {
        modal.classList.remove("active");
    };
});
// ===== HAMBURGER MENU TOGGLE =====
function toggleMenu() {
    const menu = document.getElementById("navMenu");
    menu.classList.toggle("active");
}

/* Optional: close menu when clicking a link (mobile UX) */
document.addEventListener("click", function (e) {
    const menu = document.getElementById("navMenu");
    const burger = document.querySelector(".hamburger");

    if (!menu || !burger) return;

    if (!menu.contains(e.target) && !burger.contains(e.target)) {
        menu.classList.remove("active");
    }
});
