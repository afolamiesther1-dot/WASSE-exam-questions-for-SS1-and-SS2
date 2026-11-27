let objectives = [];
const theory = [];

function addObjective(level, rows) {
  rows.forEach(([subject, path, text, options, answer]) => {
    objectives.push({ id: objectives.length + 1, level, subject, path, text, options, answer });
  });
}

function addTheory(level, rows) {
  rows.forEach(([subject, path, text, parts, guide]) => {
    theory.push({ id: theory.length + 1, level, subject, path, text, parts, guide });
  });
}

const core1 = [
  ["English Language","Core","Choose the word nearest in meaning to “diligent”.",["Careless","Hard-working","Impatient","Talkative"],1],
  ["English Language","Core","Choose the correctly punctuated sentence.",["where are you going?","Where are you going?","Where are you going.","where are you going."],1],
  ["English Language","Core","In “The players celebrated because they won”, the word “because” is a:",["Preposition","Conjunction","Pronoun","Adverb"],1],
  ["English Language","Core","Choose the correct plural form of “analysis”.",["Analysises","Analysiseses","Analyses","Analysis"],2],
  ["Mathematics","Core","Evaluate 3/4 + 1/8.",["4/12","7/8","1/2","5/8"],1],
  ["Mathematics","Core","Solve 2x + 5 = 17.",["x = 5","x = 6","x = 11","x = 12"],1],
  ["Mathematics","Core","Find the area of a rectangle 8 cm long and 5 cm wide.",["13 cm²","26 cm²","40 cm²","80 cm²"],2],
  ["Mathematics","Core","What is the mean of 2, 4, 6 and 8?",["4","5","6","20"],1],
  ["Civic Education","Core","Which is a fundamental responsibility of a citizen?",["Obeying lawful rules","Ignoring public property","Avoiding all community work","Refusing to vote when eligible"],0],
  ["Civic Education","Core","The rule of law means that:",["Only citizens obey the law","Everyone is subject to the law","Leaders may act above the law","Courts make laws without limits"],1],
  ["Civic Education","Core","A democratic election should be:",["Regular, free and fair","Conducted by one candidate","Kept secret from voters","Held only when convenient"],0],
  ["Civic Education","Core","Which action best shows respect for public property?",["Writing on a classroom desk","Reporting damage and using it carefully","Taking public equipment home","Leaving taps running"],1]
];
addObjective("SS1", core1);
addObjective("SS1", [
  ["Biology","Science","The basic structural and functional unit of life is the:",["Tissue","Organ","Cell","Organ system"],2],
  ["Biology","Science","Which cell structure controls most cell activities?",["Nucleus","Cell wall","Vacuole","Cytoplasm"],0],
  ["Biology","Science","Green plants make food mainly by:",["Respiration","Photosynthesis","Transpiration","Germination"],1],
  ["Biology","Science","Which organism is a producer in a food chain?",["Grass","Grasshopper","Lizard","Hawk"],0],
  ["Chemistry","Science","The smallest particle of an element that retains its properties is an:",["Atom","Mixture","Compound","Solution"],0],
  ["Chemistry","Science","Which method is most suitable for separating sand from water?",["Evaporation","Filtration","Distillation","Chromatography"],1],
  ["Chemistry","Science","A substance with pH 3 is:",["Acidic","Neutral","Alkaline","A salt"],0],
  ["Chemistry","Science","Which of these is a chemical change?",["Melting ice","Cutting paper","Rusting iron","Dissolving sugar"],2],
  ["Physics","Science","The SI unit of length is the:",["Litre","Metre","Kilogram","Second"],1],
  ["Physics","Science","Speed is calculated as:",["Distance × time","Distance ÷ time","Time ÷ distance","Mass × acceleration"],1],
  ["Physics","Science","A force can change an object's:",["Colour only","Shape or motion","Chemical symbol","Temperature only"],1],
  ["Agricultural Science","Science","The loosening and turning of soil before planting is called:",["Harvesting","Tillage","Irrigation","Germination"],1],
  ["Agricultural Science","Science","Which soil type generally holds the most water?",["Sandy soil","Clay soil","Gravel","Coarse sand"],1],
  ["Agricultural Science","Science","A young plant growing from a seed is undergoing:",["Pollination","Germination","Fertilisation","Pruning"],1],
  ["Computer Studies","Science","Which component is commonly called the computer's brain?",["Monitor","CPU","Keyboard","Mouse"],1],
  ["Computer Studies","Science","Which device is used to enter text into a computer?",["Printer","Speaker","Keyboard","Projector"],2]
]);
addObjective("SS1", [
  ["Geography","Shared","The imaginary line at 0° latitude is the:",["Tropic of Cancer","Equator","Prime Meridian","Arctic Circle"],1],
  ["Geography","Shared","A map scale helps a reader to determine:",["Actual ground distance","Population density","Wind direction","Soil fertility"],0],
  ["Geography","Shared","The daily condition of the atmosphere at a place is called:",["Climate","Weather","Season","Vegetation"],1],
  ["Economics","Shared","The basic economic problem of scarcity arises because:",["Resources are limited and wants are many","All goods are free","Wants never change","Resources have no alternative uses"],0],
  ["Economics","Shared","The reward for labour is:",["Rent","Wages","Interest","Profit"],1],
  ["Economics","Shared","A consumer is a person who:",["Uses goods and services","Makes only laws","Produces raw materials only","Transports exports only"],0],
  ["Government","Arts","A constitution is best described as:",["A country's fundamental set of laws","A list of political parties","A court judgement","A campaign speech"],0],
  ["Government","Arts","The main function of the legislature is to:",["Make laws","Interpret laws","Enforce court orders","Conduct private business"],0],
  ["Government","Arts","A system in which citizens choose their representatives is:",["Democracy","Monarchy","Oligarchy","Autocracy"],0],
  ["Government","Arts","The arm of government that interprets laws is the:",["Executive","Legislature","Judiciary","Civil service"],2],
  ["Literature in English","Arts","A comparison using “like” or “as” is a:",["Metaphor","Simile","Irony","Pun"],1],
  ["Literature in English","Arts","The people and roles in a story are its:",["Setting","Characters","Theme","Plot"],1],
  ["Literature in English","Arts","The central message explored in a literary work is its:",["Theme","Dialogue","Stanza","Aside"],0],
  ["Literature in English","Arts","A play is primarily written to be:",["Performed","Measured","Harvested","Translated"],0],
  ["Commerce","Arts","Trade carried out between two or more countries is:",["Home trade","Foreign trade","Retail trade","Barter only"],1],
  ["Commerce","Arts","A retailer usually sells goods:",["In small quantities to final consumers","Only to manufacturers","Only to exporters","In bulk to wholesalers"],0],
  ["Commerce","Arts","The document that lists goods sent by a seller is an:",["Invoice","Receipt","Cheque","Passport"],0],
  ["Financial Accounting","Arts","The accounting equation is:",["Assets = Capital + Liabilities","Assets = Expenses − Income","Capital = Assets + Liabilities","Liabilities = Assets + Capital"],0],
  ["Financial Accounting","Arts","A cash book records:",["Cash and bank transactions","Only credit sales","Only stock levels","Employees' attendance"],0],
  ["Religious Studies","Arts","Which quality supports peaceful coexistence among people of different faiths?",["Mutual respect","Intolerance","Rumour spreading","Discrimination"],0],
  ["Religious Studies","Arts","A person who tells the truth is demonstrating:",["Honesty","Greed","Prejudice","Wastefulness"],0],
  ["Religious Studies","Arts","Forgiving someone who has sincerely apologised can help to:",["Restore a relationship","Encourage dishonesty","Avoid responsibility","Increase resentment"],0]
]);

const core2 = [
  ["English Language","Core","Choose the correct option: “Neither the teacher nor the students ___ late.”",["was","were","is","has"],1],
  ["English Language","Core","The expression “break the ice” means to:",["Begin a friendly conversation","Damage frozen water","End a friendship","Make a loud noise"],0],
  ["English Language","Core","In “Although it rained, we continued”, “although” introduces a:",["Contrast","List","Direct command","Question"],0],
  ["English Language","Core","Choose the correct reported form of: He said, “I am tired.”",["He said that he is tired.","He said that he was tired.","He says he had tired.","He said I am tired."],1],
  ["Mathematics","Core","Factorise x² − 9.",["(x − 9)(x + 1)","(x − 3)(x + 3)","(x − 3)²","(x + 9)(x − 1)"],1],
  ["Mathematics","Core","If y = 2x + 1, find y when x = 4.",["7","8","9","10"],2],
  ["Mathematics","Core","The sum of angles in a triangle is:",["90°","180°","270°","360°"],1],
  ["Mathematics","Core","A fair die is rolled once. What is the probability of getting an even number?",["1/6","1/3","1/2","2/3"],2],
  ["Civic Education","Core","The main purpose of separation of powers is to:",["Prevent excessive concentration of power","Remove the courts","Make elections unnecessary","Give all power to one arm"],0],
  ["Civic Education","Core","Which is an example of a human right?",["Right to life","Right to damage property","Right to disobey every law","Right to deny others education"],0],
  ["Civic Education","Core","A responsible way to address disagreement in a community is:",["Dialogue and lawful processes","Violence","Vandalism","Spreading unverified claims"],0],
  ["Civic Education","Core","Public accountability requires leaders to:",["Explain and answer for their actions","Avoid public questions","Hide public spending","Cancel all elections"],0]
];
addObjective("SS2", core2);
addObjective("SS2", [
  ["Biology","Science","The site of aerobic respiration in a cell is mainly the:",["Mitochondrion","Ribosome","Cell wall","Chloroplast"],0],
  ["Biology","Science","The movement of water molecules through a selectively permeable membrane is:",["Diffusion","Osmosis","Active transport","Translocation"],1],
  ["Biology","Science","In humans, red blood cells mainly transport:",["Oxygen","Digestive enzymes","Hormones only","Urea to the lungs"],0],
  ["Biology","Science","An inherited unit of information is a:",["Gene","Tissue","Villus","Neuron"],0],
  ["Chemistry","Science","A bond formed by transfer of electrons is usually:",["Ionic","Covalent","Metallic only","Hydrogen"],0],
  ["Chemistry","Science","The chemical symbol for sodium is:",["S","So","Na","N"],2],
  ["Chemistry","Science","When an acid reacts with a base, the products are generally:",["Salt and water","Oxygen and hydrogen","Only carbon","Metal and acid"],0],
  ["Chemistry","Science","The number of protons in an atom is its:",["Mass number","Atomic number","Valency","Neutron number"],1],
  ["Physics","Science","The SI unit of force is the:",["Joule","Newton","Watt","Pascal"],1],
  ["Physics","Science","An electric current is measured in:",["Volts","Amperes","Ohms","Joules"],1],
  ["Physics","Science","A plane mirror forms an image that is:",["Virtual and upright","Real and inverted","Always smaller","Always enlarged"],0],
  ["Agricultural Science","Science","The practice of growing crops and rearing animals on the same farm is:",["Mixed farming","Monocropping","Shifting cultivation only","Ranching only"],0],
  ["Agricultural Science","Science","Which nutrient mainly promotes leafy vegetative growth in plants?",["Nitrogen","Phosphorus","Potassium","Calcium"],0],
  ["Agricultural Science","Science","The removal of excess water from farmland is:",["Drainage","Mulching","Manuring","Thinning"],0],
  ["Computer Studies","Science","A spreadsheet is especially useful for:",["Calculations and organising tabular data","Washing computer parts","Playing sound only","Connecting paper pages"],0],
  ["Computer Studies","Science","A strong password should generally be:",["Easy for everyone to guess","A mix of hard-to-guess characters","Your name alone","Shared publicly"],1]
]);
addObjective("SS2", [
  ["Geography","Shared","The long-term average pattern of weather in a place is its:",["Climate","Weather","Forecast","Humidity"],0],
  ["Geography","Shared","Lines joining places of equal height above sea level are:",["Isobars","Contours","Isotherms","Meridians"],1],
  ["Geography","Shared","A major cause of soil erosion is:",["Removal of vegetation cover","Contour ploughing","Cover cropping","Terracing"],0],
  ["Economics","Shared","When price rises, quantity demanded usually falls, other things being equal. This describes the:",["Law of demand","Law of supply","Law of diminishing returns","National income"],0],
  ["Economics","Shared","Inflation is a sustained increase in the:",["General price level","Value of money","Supply of every good","Rate of employment"],0],
  ["Economics","Shared","A tax imposed on imported goods is a:",["Tariff","Subsidy","Dividend","Wage"],0],
  ["Government","Arts","The principle that government powers are shared among levels is:",["Federalism","Unitarism","Feudalism","Colonialism"],0],
  ["Government","Arts","A pressure group mainly seeks to:",["Influence public policy","Form every government","Interpret the constitution","Conduct court trials"],0],
  ["Government","Arts","The secret ballot is intended to protect a voter's:",["Freedom of choice","Tax record","Occupation","Address"],0],
  ["Government","Arts","The executive arm is chiefly responsible for:",["Implementing laws and policies","Interpreting laws","Making all court decisions","Auditing private homes"],0],
  ["Literature in English","Arts","A narrator who refers to “I” is using:",["First-person narration","Third-person narration","Dramatic irony","Stage direction"],0],
  ["Literature in English","Arts","A serious play in which the protagonist faces a downfall is commonly a:",["Tragedy","Farce","Pastoral","Ballad"],0],
  ["Literature in English","Arts","The sequence of events in a story is its:",["Plot","Mood","Rhyme","Dialect"],0],
  ["Literature in English","Arts","Giving human qualities to a non-human thing is:",["Personification","Alliteration","Euphemism","Onomatopoeia"],0],
  ["Commerce","Arts","A wholesaler mainly buys goods from producers and sells them to:",["Retailers","Final consumers only","Courts","Banks only"],0],
  ["Commerce","Arts","Insurance primarily helps to:",["Provide financial protection against specified risks","Eliminate every business risk","Guarantee unlimited profit","Replace all taxes"],0],
  ["Commerce","Arts","A bank order instructing payment from an account is a:",["Cheque","Catalogue","Waybill","Quotation"],0],
  ["Financial Accounting","Arts","A debit entry in an asset account generally:",["Increases the asset","Decreases the asset","Closes the account","Records only a liability"],0],
  ["Financial Accounting","Arts","A trial balance is prepared mainly to check the:",["Arithmetical accuracy of ledger entries","Profit of every competitor","Market price of stock","Number of employees"],0],
  ["Religious Studies","Arts","Which action best reflects compassion?",["Helping a person in need","Mocking someone in difficulty","Keeping found property","Encouraging unfair treatment"],0],
  ["Religious Studies","Arts","A person entrusted with public funds should demonstrate:",["Stewardship and integrity","Waste and secrecy","Favouritism","Carelessness"],0],
  ["Religious Studies","Arts","Treating people fairly regardless of their background demonstrates:",["Justice","Prejudice","Dishonesty","Neglect"],0]
]);

addTheory("SS1", [
  ["English Language","Core","Write a short formal letter to your principal requesting improved library facilities.",["Use the correct address, date, salutation and closing.","State the request clearly and give at least two reasons.","Use a respectful formal tone and organise paragraphs."],["Formal letter layout","Clear request and relevant reasons","Appropriate tone, grammar and paragraphing"]],
  ["Mathematics","Core","A trader buys 12 exercise books at ₦450 each and sells each for ₦600. Calculate the total cost, total revenue and profit.",["Show the calculation for each amount.","State the monetary units."],["Cost = 12 × ₦450 = ₦5,400","Revenue = 12 × ₦600 = ₦7,200","Profit = ₦7,200 − ₦5,400 = ₦1,800"]],
  ["Civic Education","Core","Explain three responsibilities of a student as a member of the school community.",["Give three distinct responsibilities.","Explain how each benefits the school."],["Examples: obeying school rules, respecting others, caring for facilities, attending lessons, participating constructively"]],
  ["Economics","Shared","Define scarcity and opportunity cost. Give one everyday example of each.",["Distinguish limited resources from the next-best alternative forgone."],["Scarcity: resources are limited relative to wants","Opportunity cost: value of the next-best option forgone","Example should clearly illustrate each concept"]],
  ["Biology","Science","Draw and label a typical plant cell. State the functions of any three labelled parts.",["Include a clear outline and at least five labels."],["Possible labels: cell wall, membrane, cytoplasm, nucleus, vacuole, chloroplast","Functions accurately matched to three parts"]],
  ["Chemistry","Science","Describe how you would separate a mixture of sand and salt to obtain both substances.",["List the steps in the correct order."],["Add water to dissolve salt","Filter to retain sand; wash and dry the residue","Evaporate filtrate to recover salt"]],
  ["Physics","Science","Define speed and calculate the speed of a cyclist who travels 150 m in 30 s.",["Show the formula and substitution."],["Speed = distance ÷ time","150 m ÷ 30 s = 5 m/s"]],
  ["Agricultural Science","Science","Name three soil types and describe one characteristic of each.",["Use observable or agricultural characteristics."],["Sandy: coarse, drains quickly","Clay: fine particles, holds water","Loamy: balanced mixture, often fertile"]],
  ["Computer Studies","Science","Name four basic computer hardware devices and state the function of each.",["Include at least one input and one output device."],["Examples: keyboard/mouse (input), monitor/printer (output), CPU (processing), storage drive (storage)"]],
  ["Geography","Arts","Distinguish between weather and climate, and name two elements of each.",["Use a time-scale distinction."],["Weather is short-term atmospheric condition; climate is long-term average","Elements include temperature, rainfall, wind, humidity and pressure"]],
  ["Government","Arts","State four features of democracy and briefly explain two of them.",["Give four distinct features."],["Examples: regular elections, rule of law, political participation, civil liberties, majority rule with minority rights","Explanations should be accurate"]],
  ["Literature in English","Arts","Explain the difference between a simile and a metaphor. Give one original example of each.",["Identify the comparison technique in both examples."],["Simile makes an explicit comparison, often using like/as","Metaphor describes one thing as another","Examples should correctly illustrate each"]],
  ["Commerce","Arts","Explain the difference between a wholesaler and a retailer. Give one service each provides.",["Compare who they sell to and in what quantities."],["Wholesaler sells mainly in bulk to retailers","Retailer sells mainly in smaller quantities to final consumers","Valid services such as storage, breaking bulk or consumer convenience"]],
  ["Financial Accounting","Arts","State the accounting equation and calculate capital if assets are ₦80,000 and liabilities are ₦25,000.",["Show how the equation is rearranged."],["Assets = Capital + Liabilities","Capital = Assets − Liabilities = ₦55,000"]],
  ["Religious Studies","Arts","Describe three ways honesty can strengthen relationships in a school or community.",["Give practical examples."],["Builds trust","Encourages fairness and accountability","Reduces conflict and supports cooperation"]],
]);

addTheory("SS2", [
  ["English Language","Core","Write an argumentative essay on: “School uniforms should be compulsory.” Present a clear position and support it.",["Write an introduction, organised body paragraphs and conclusion.","Use examples and linking expressions."],["Clear, consistent position","Relevant arguments and examples","Logical organisation, appropriate register and accurate expression"]],
  ["Mathematics","Core","Solve 2x + y = 11 and x − y = 1 simultaneously. Show your method.",["Use substitution or elimination."],["Adding equations gives 3x = 12, so x = 4","Substitute to get y = 3","Both values satisfy the equations"]],
  ["Civic Education","Core","Explain three ways citizens can promote accountability in public office.",["Suggest lawful and practical actions."],["Examples: voting, requesting information, peaceful advocacy, reporting corruption through lawful channels, supporting independent oversight"]],
  ["Economics","Shared","Explain the law of demand and state three factors, other than price, that can affect demand.",["State the assumption that other things remain equal."],["As price rises, quantity demanded tends to fall, ceteris paribus","Factors: income, tastes, prices of related goods, population, expectations"]],
  ["Biology","Science","Describe the pathway of air from the nose to the gas-exchange surface in the lungs. Name the process by which oxygen enters the blood.",["List the main structures in order."],["Nose/nasal cavity → trachea → bronchi → bronchioles → alveoli","Oxygen diffuses across the alveolar wall into capillaries"]],
  ["Chemistry","Science","Describe how to prepare a pure, dry sample of a soluble salt from a suitable acid and an insoluble base.",["Include how excess base is removed."],["Warm acid and add base until excess remains","Filter off excess solid","Evaporate filtrate to concentrate; cool to crystallise","Filter and dry crystals"]],
  ["Physics","Science","State Ohm's law. Calculate the current when a 12 V supply is connected across a 4 Ω resistor.",["Show the relationship and working."],["At constant temperature, current is proportional to voltage","I = V/R = 12/4 = 3 A"]],
  ["Agricultural Science","Science","Explain three benefits of crop rotation and give one example of a simple rotation.",["Link benefits to soil or crop health."],["May maintain soil fertility, interrupt pest/disease cycles and reduce weeds","Example: maize followed by a legume such as beans"]],
  ["Computer Studies","Science","Explain three practices that help protect a computer user from online threats.",["Include account and information safety."],["Use strong unique passwords and multi-factor authentication","Keep software updated","Avoid suspicious links/downloads; protect personal information"]],
  ["Geography","Arts","Explain three causes of soil erosion and describe two ways to reduce it.",["Separate causes from control measures."],["Causes: deforestation, heavy rainfall/runoff, overgrazing, poor farming","Controls: cover crops, terracing, contour ploughing, tree planting"]],
  ["Government","Arts","Explain the meaning of separation of powers and state one function of each arm of government.",["Name all three arms."],["Power is distributed among branches to limit concentration","Legislature makes laws; executive implements them; judiciary interprets them"]],
  ["Literature in English","Arts","Discuss two ways a writer can develop character in a play or story.",["Give a brief example for each method."],["Dialogue and speech","Actions/choices","Other characters' responses","Stage directions or narration; examples should show character development"]],
  ["Commerce","Arts","Describe three services provided by commercial banks to individuals or businesses.",["Explain each service briefly."],["Examples: deposits and safekeeping, payment facilities, loans/credit, transfers, financial advice"]],
  ["Financial Accounting","Arts","A business has opening capital of ₦120,000, profit of ₦35,000 and drawings of ₦15,000. Calculate closing capital and show the formula.",["Show the relationship between the figures."],["Closing capital = opening capital + profit − drawings","₦120,000 + ₦35,000 − ₦15,000 = ₦140,000"]],
  ["Religious Studies","Arts","Explain three ways religious or ethical teachings can encourage peaceful coexistence in a diverse society.",["Use inclusive examples that apply to communities of different beliefs."],["Examples: compassion, justice, forgiveness, respect for others, honesty and peaceful dialogue","Explain how each discourages conflict or supports cooperation"]],
]);

const authoredObjectiveSets = [
  window.coreObjectiveQuestions,
  window.scienceObjectiveQuestions,
  window.generatedObjectiveQuestions
];
if (authoredObjectiveSets.some(set => !Array.isArray(set))) {
  throw new Error("One or more subject question-bank files could not be loaded.");
}
const normalizedScienceQuestions = window.scienceObjectiveQuestions.map(item => ({
  ...item,
  subject: item.subject === "Biology (Science)" ? "Biology" : item.subject,
  path: "Science",
  topic: item.path.includes("/") ? item.path.split("/").pop() : item.topic
}));
const authoredObjectives = [
  ...window.coreObjectiveQuestions,
  ...normalizedScienceQuestions,
  ...window.generatedObjectiveQuestions
];
const expectedSubjects = [
  "English Language", "Mathematics", "Further Mathematics", "Civic Education",
  "Biology", "Chemistry", "Physics", "Agricultural Science", "Computer Studies",
  "Geography", "Economics", "Government", "Literature in English", "Commerce",
  "Financial Accounting", "Religious Studies"
];
const subjectPaths = new Map([
  ["English Language", "Core"], ["Mathematics", "Core"], ["Further Mathematics", "Science"],
  ["Civic Education", "Core"], ["Biology", "Science"], ["Chemistry", "Science"],
  ["Physics", "Science"], ["Agricultural Science", "Science"], ["Computer Studies", "Science"],
  ["Geography", "Shared"], ["Economics", "Shared"], ["Government", "Arts"],
  ["Literature in English", "Arts"], ["Commerce", "Arts"], ["Financial Accounting", "Arts"],
  ["Religious Studies", "Arts"]
]);
const subjectCounts = new Map();
const subjectLevelCounts = new Map();
authoredObjectives.forEach(item => {
  subjectCounts.set(item.subject, (subjectCounts.get(item.subject) || 0) + 1);
  const key = `${item.subject}:${item.level}`;
  subjectLevelCounts.set(key, (subjectLevelCounts.get(key) || 0) + 1);
});
if (
  authoredObjectives.length !== 1600 ||
  subjectCounts.size !== 16 ||
  expectedSubjects.some(subject => !subjectCounts.has(subject)) ||
  [...subjectCounts.values()].some(count => count !== 100) ||
  [...subjectLevelCounts.values()].some(count => count !== 50) ||
  authoredObjectives.some(item =>
    !expectedSubjects.includes(item.subject) ||
    subjectPaths.get(item.subject) !== item.path ||
    !["SS1", "SS2"].includes(item.level) ||
    !item.text ||
    !Array.isArray(item.options) ||
    item.options.length !== 4 ||
    !Number.isInteger(item.answer) ||
    item.answer < 0 ||
    item.answer > 3
  )
) {
  throw new Error("The objective question bank is incomplete or invalid; each of the 16 subjects must have 100 four-option questions split evenly between SS1 and SS2.");
}
objectives = authoredObjectives.map((item, index) => {
  const shift = index % item.options.length;
  const options = item.options.slice(shift).concat(item.options.slice(0, shift));
  return {
    ...item,
    options,
    answer: (item.answer - shift + item.options.length) % item.options.length,
    id: index + 1
  };
});

const classFilter = document.getElementById("classFilter");
const pathFilter = document.getElementById("pathFilter");
const subjectFilter = document.getElementById("subjectFilter");
const searchInput = document.getElementById("searchInput");
const questionList = document.getElementById("questionList");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const pagination = document.getElementById("pagination");
const previousPage = document.getElementById("previousPage");
const nextPage = document.getElementById("nextPage");
const pageStatus = document.getElementById("pageStatus");
const objectiveTab = document.getElementById("objectiveTab");
const theoryTab = document.getElementById("theoryTab");
let activeType = "objective";
const selectedAnswers = new Map();
const submittedAnswers = new Set();
const testDuration = 45 * 60;
const subjectTimers = new Map();
let timerInterval = null;
let pageIndex = 0;
let pageSize = 20;
let printPageIndex = 0;

function pathMatches(item, selectedPath) {
  return selectedPath === "all" || item.path === "Core" || item.path === "Shared" || item.path === selectedPath;
}

function getVisibleItems() {
  const source = activeType === "objective" ? objectives : theory;
  const classValue = classFilter.value;
  const pathValue = pathFilter.value;
  const subjectValue = subjectFilter.value;
  const term = searchInput.value.trim().toLocaleLowerCase();
  return source.filter(item =>
    (classValue === "all" || item.level === classValue) &&
    pathMatches(item, pathValue) &&
    (subjectValue === "all" || item.subject === subjectValue) &&
    (!term || `${item.subject} ${item.topic || ""} ${item.level} ${item.text} ${item.options ? item.options.join(" ") : item.parts.join(" ")}`.toLocaleLowerCase().includes(term))
  );
}

function updateSubjects() {
  const source = activeType === "objective" ? objectives : theory;
  const previous = subjectFilter.value;
  const available = [...new Set(source.filter(item =>
    (classFilter.value === "all" || item.level === classFilter.value) &&
    pathMatches(item, pathFilter.value)
  ).map(item => item.subject))].sort((a, b) => a.localeCompare(b));
  subjectFilter.replaceChildren(new Option("All subjects", "all"));
  available.forEach(subject => subjectFilter.add(new Option(subject, subject)));
  subjectFilter.value = available.includes(previous) ? previous : "all";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderObjective(item) {
  const letters = ["A", "B", "C", "D"];
  const selected = selectedAnswers.get(item.id);
  const submitted = submittedAnswers.has(item.id);
  const itemTimer = subjectTimers.get(item.subject);
  const timerFinished = Boolean(itemTimer && itemTimer.finished);
  const options = item.options.map((option, index) => {
    const classes = ["option"];
    if (submitted && index === item.answer) classes.push("correct");
    if (submitted && selected === index && selected !== item.answer) classes.push("incorrect");
    return `<label class="${classes.join(" ")}"><input type="radio" name="answer-${item.id}" value="${index}"${selected === index ? " checked" : ""}${submitted || timerFinished ? " disabled" : ""}><span><strong>${letters[index]}.</strong> ${escapeHtml(option)}</span></label>`;
  }).join("");
  let feedback = "";
  let feedbackClass = "answer-feedback";
  if (submitted) {
    const correct = selected === item.answer;
    feedback = correct ? "Correct!" : `Not quite. Correct answer: ${letters[item.answer]}. ${item.options[item.answer]}`;
    feedbackClass += correct ? " good" : " bad";
  } else if (timerFinished) {
    feedback = selected === undefined ? "Time is up. This question was unanswered." : "";
  }
  return `<article class="question-card" data-id="${item.id}">
    <div class="question-top"><div class="q-tags"><span class="tag">${escapeHtml(item.subject)}</span>${item.topic ? `<span class="tag">${escapeHtml(item.topic)}</span>` : ""}<span class="tag level">${escapeHtml(item.level)}</span></div><span class="q-number">OBJ ${String(item.id).padStart(4, "0")}</span></div>
    <p class="question-text">${escapeHtml(item.text)}</p><div class="options">${options}</div>
    <div class="question-actions"><button class="check-button" type="button"${submitted || timerFinished ? " disabled" : ""}>Submit &amp; show answer</button><span class="${feedbackClass}" aria-live="polite">${escapeHtml(feedback)}</span></div>
  </article>`;
}

function renderTheory(item) {
  const parts = item.parts.map(part => `<li>${escapeHtml(part)}</li>`).join("");
  const guide = item.guide.map(point => `<li>${escapeHtml(point)}</li>`).join("");
  return `<article class="question-card">
    <div class="question-top"><div class="q-tags"><span class="tag">${escapeHtml(item.subject)}</span><span class="tag level">${escapeHtml(item.level)}</span></div><span class="q-number">THEORY ${String(item.id).padStart(2, "0")}</span></div>
    <p class="question-text theory-text">${escapeHtml(item.text)}</p><ul class="theory-subparts">${parts}</ul>
    <button class="guide-toggle" type="button" aria-expanded="false">Show marking guide +</button>
    <div class="guide" hidden><strong>Suggested marking points</strong><ul>${guide}</ul></div>
  </article>`;
}

function render(resetPage = true) {
  if (resetPage) pageIndex = 0;
  updateSubjects();
  const items = getVisibleItems();
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  pageIndex = Math.min(pageIndex, pageCount - 1);
  const firstItem = pageIndex * pageSize;
  const visibleItems = items.slice(firstItem, firstItem + pageSize);
  questionList.innerHTML = visibleItems.map(activeType === "objective" ? renderObjective : renderTheory).join("");
  resultCount.textContent = items.length
    ? `Showing ${firstItem + 1}–${Math.min(firstItem + pageSize, items.length)} of ${items.length} ${activeType === "objective" ? "objective" : "theory"} questions`
    : `0 ${activeType === "objective" ? "objective" : "theory"} questions`;
  emptyState.hidden = items.length !== 0;
  questionList.hidden = items.length === 0;
  pagination.hidden = items.length <= pageSize;
  previousPage.disabled = pageIndex === 0;
  nextPage.disabled = pageIndex >= pageCount - 1;
  pageStatus.textContent = `Page ${pageIndex + 1} of ${pageCount}`;
  syncTimer();
}

function startTimer(subject) {
  let state = subjectTimers.get(subject);
  if (!state) {
    state = { deadline: Date.now() + testDuration * 1000, finished: false };
    subjectTimers.set(subject, state);
  }
  if (!state.finished && !timerInterval) timerInterval = window.setInterval(updateTimer, 1000);
  syncTimer();
}

function updateTimer() {
  let expired = false;
  const now = Date.now();
  subjectTimers.forEach((state, subject) => {
    if (!state.finished && now >= state.deadline) {
      state.finished = true;
      expired = true;
      objectives.forEach(item => {
        if (item.subject === subject && selectedAnswers.has(item.id)) submittedAnswers.add(item.id);
      });
    }
  });
  if (expired) render(false);
  else syncTimer();
  if (![...subjectTimers.values()].some(state => !state.finished)) {
    window.clearInterval(timerInterval);
    timerInterval = null;
  }
}

function syncTimer() {
  const timer = document.getElementById("objectiveTimer");
  const clock = document.getElementById("timerClock");
  const copy = document.getElementById("timerCopy");
  const reset = document.getElementById("timerReset");
  const subject = subjectFilter.value;
  const state = subject === "all" ? null : subjectTimers.get(subject);
  const timerFinished = Boolean(state && state.finished);
  timer.hidden = activeType !== "objective";
  timer.classList.toggle("is-running", Boolean(state && !state.finished));
  timer.classList.toggle("is-low", Boolean(state && !state.finished && state.deadline - Date.now() <= 5 * 60 * 1000));
  timer.classList.toggle("is-finished", timerFinished);
  const seconds = state && !state.finished ? Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000)) : timerFinished ? 0 : testDuration;
  clock.textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  copy.textContent = timerFinished ? "Time is up · answers locked" : state ? "remaining" : subject === "all" ? "Choose a subject to start" : "Starts with your first answer";
  reset.hidden = !state;
}

questionList.addEventListener("click", event => {
  const checkButton = event.target.closest(".check-button");
  if (checkButton) {
    const card = checkButton.closest(".question-card");
    const item = objectives.find(question => question.id === Number(card.dataset.id));
    const selected = card.querySelector('input[type="radio"]:checked');
    const feedback = card.querySelector(".answer-feedback");
    const itemTimer = subjectTimers.get(item.subject);
    if (!selected || (itemTimer && itemTimer.finished)) {
      feedback.textContent = itemTimer && itemTimer.finished ? "Time is up. Answers are locked." : "Choose an option first.";
      feedback.className = "answer-feedback";
      return;
    }
    selectedAnswers.set(item.id, Number(selected.value));
    submittedAnswers.add(item.id);
    render(false);
    return;
  }
  const guideButton = event.target.closest(".guide-toggle");
  if (guideButton) {
    const guide = guideButton.nextElementSibling;
    const isOpening = guide.hidden;
    guide.hidden = !isOpening;
    guideButton.textContent = isOpening ? "Hide marking guide −" : "Show marking guide +";
    guideButton.setAttribute("aria-expanded", String(isOpening));
  }
});

questionList.addEventListener("change", event => {
  const input = event.target;
  if (input.matches('input[type="radio"]')) {
    const card = input.closest(".question-card");
    const item = objectives.find(question => question.id === Number(card.dataset.id));
    selectedAnswers.set(item.id, Number(input.value));
    if (subjectFilter.value === "all") {
      subjectFilter.value = item.subject;
      const subjectItems = getVisibleItems();
      pageIndex = Math.max(0, Math.floor(subjectItems.findIndex(question => question.id === item.id) / pageSize));
      render(false);
    }
    startTimer(item.subject);
  }
});

function setType(type) {
  activeType = type;
  const objectiveActive = type === "objective";
  objectiveTab.classList.toggle("active", objectiveActive);
  theoryTab.classList.toggle("active", !objectiveActive);
  objectiveTab.setAttribute("aria-selected", String(objectiveActive));
  theoryTab.setAttribute("aria-selected", String(!objectiveActive));
  render();
}

[classFilter, pathFilter, subjectFilter].forEach(control => control.addEventListener("change", render));
searchInput.addEventListener("input", () => render());
previousPage.addEventListener("click", () => {
  if (pageIndex > 0) {
    pageIndex--;
    render(false);
  }
});
nextPage.addEventListener("click", () => {
  pageIndex++;
  render(false);
});
objectiveTab.addEventListener("click", () => setType("objective"));
theoryTab.addEventListener("click", () => setType("theory"));
document.getElementById("printButton").addEventListener("click", () => window.print());
document.getElementById("backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("beforeprint", () => {
  printPageIndex = pageIndex;
  pageIndex = 0;
  pageSize = Number.MAX_SAFE_INTEGER;
  render(false);
});
window.addEventListener("afterprint", () => {
  pageSize = 20;
  pageIndex = printPageIndex;
  render(false);
});
document.getElementById("timerReset").addEventListener("click", () => {
  const subject = subjectFilter.value;
  const state = subjectTimers.get(subject);
  if (!state || !window.confirm(`Reset the ${subject} test and clear its answers?`)) return;
  subjectTimers.delete(subject);
  objectives.forEach(item => {
    if (item.subject === subject) {
      selectedAnswers.delete(item.id);
      submittedAnswers.delete(item.id);
    }
  });
  if (![...subjectTimers.values()].some(timerState => !timerState.finished)) {
    window.clearInterval(timerInterval);
    timerInterval = null;
  }
  render(false);
});

render();