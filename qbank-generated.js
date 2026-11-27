(function () {
  const questionSets = [
    {
      subject: "Further Mathematics", path: "Science", facts: [
        ["Arithmetic progression", "A sequence with a constant difference between consecutive terms."],
        ["Common difference", "The fixed amount added to each term of an arithmetic sequence."],
        ["Geometric progression", "A sequence in which each term is obtained by multiplying by a fixed ratio."],
        ["Common ratio", "The fixed multiplier between consecutive terms of a geometric sequence."],
        ["Matrix", "A rectangular arrangement of numbers in rows and columns."],
        ["Determinant", "A scalar value calculated from a square matrix."],
        ["Identity matrix", "A square matrix with ones on its main diagonal and zeros elsewhere."],
        ["Inverse matrix", "A matrix which, multiplied by the original matrix, gives the identity matrix."],
        ["Vector", "A quantity with both magnitude and direction."],
        ["Scalar product", "The product of two vectors that gives a scalar."],
        ["Modulus of a complex number", "The distance of the complex number from the origin on an Argand diagram."],
        ["Conjugate of a complex number", "The number formed by changing the sign of its imaginary part."],
        ["Discriminant", "The expression b squared minus four ac that indicates the nature of quadratic roots."],
        ["Factor theorem", "A result stating that f(a) equals zero when x minus a is a factor of f(x)."],
        ["Binomial theorem", "A formula for expanding a power of the sum of two terms."],
        ["Permutation", "An arrangement in which the order of selected objects matters."],
        ["Combination", "A selection in which the order of selected objects does not matter."],
        ["Derivative", "The instantaneous rate of change of a function with respect to its variable."],
        ["Definite integral", "The signed area under a curve between specified limits."],
        ["Radian", "The angle at the centre subtended by an arc equal in length to the radius."]
      ]
    },
    {
      subject: "Civic Education", path: "Core", facts: [
        ["Constitution", "The fundamental laws and principles by which a state is governed."],
        ["Rule of law", "The principle that everyone, including government, is subject to the law."],
        ["Citizenship", "The legal membership of a person in a state, with associated rights and duties."],
        ["Franchise", "The legal right of a qualified person to vote in an election."],
        ["Democracy", "A system of government in which people participate in choosing their leaders."],
        ["Accountability", "The obligation of a person in authority to explain and answer for their actions."],
        ["Human right", "A basic freedom or protection to which every person is entitled."],
        ["Civic responsibility", "A duty performed by a citizen to support the community and state."],
        ["Tolerance", "Respect for differences in belief, opinion, culture or background."],
        ["National integration", "The process of building unity among groups within a country."],
        ["Public property", "An asset owned collectively by the public through government."],
        ["Corruption", "The abuse of entrusted power for private benefit."],
        ["Separation of powers", "The division of government authority among distinct branches."],
        ["Due process", "Fair legal procedures that must be followed before a decision or penalty."],
        ["Civil society", "Organisations and groups that operate independently of government and business."],
        ["Electorate", "The body of people who are legally qualified to vote."],
        ["Referendum", "A direct vote by citizens on a specific public question."],
        ["Petition", "A formal written request made to an authority for action."],
        ["National values", "Shared principles that guide conduct and promote social wellbeing."],
        ["Community service", "Voluntary work carried out to benefit a local community."]
      ]
    },
    {
      subject: "Chemistry", path: "Science", facts: [
        ["Atom", "The smallest particle of an element that retains that element's chemical properties."],
        ["Atomic number", "The number of protons in the nucleus of an atom."],
        ["Mass number", "The total number of protons and neutrons in an atomic nucleus."],
        ["Isotope", "An atom of an element with the same proton number but a different neutron number."],
        ["Ionic bond", "An electrostatic attraction between oppositely charged ions."],
        ["Covalent bond", "A bond formed when atoms share pairs of electrons."],
        ["Neutralisation", "A reaction between an acid and a base that produces salt and water."],
        ["Catalyst", "A substance that changes reaction rate without being permanently used up."],
        ["Oxidation", "A chemical process involving loss of electrons or gain of oxygen."],
        ["Electrolyte", "A substance that conducts electricity when molten or dissolved because it has mobile ions."],
        ["Hydrocarbon", "An organic compound containing only carbon and hydrogen."],
        ["Alkane", "A saturated hydrocarbon containing only carbon-carbon single bonds."],
        ["Alkene", "An unsaturated hydrocarbon containing at least one carbon-carbon double bond."],
        ["Homologous series", "A family of organic compounds with the same functional group and general formula."],
        ["Functional group", "An atom or group of atoms responsible for characteristic reactions of an organic compound."],
        ["Isomer", "One of two or more compounds with the same molecular formula but different structures."],
        ["Esterification", "A reaction between an alcohol and a carboxylic acid that forms an ester and water."],
        ["Polymerisation", "The joining of many small molecules to form a large-molecule polymer."],
        ["Addition reaction", "A reaction in which atoms add across a carbon-carbon double bond."],
        ["Ethanol", "An alcohol with the formula C2H5OH, used as a solvent and fuel."]
      ]
    },
    {
      subject: "Physics", path: "Science", facts: [
        ["Scalar quantity", "A physical quantity described by magnitude only."],
        ["Vector quantity", "A physical quantity described by both magnitude and direction."],
        ["Displacement", "The straight-line change in position in a specified direction."],
        ["Velocity", "The rate of change of displacement with time."],
        ["Acceleration", "The rate of change of velocity with time."],
        ["Inertia", "The tendency of a body to resist a change in its state of motion."],
        ["Momentum", "The product of a body's mass and velocity."],
        ["Work", "The product of force and displacement in the direction of the force."],
        ["Power", "The rate at which work is done or energy is transferred."],
        ["Pressure", "The force acting normally per unit area."],
        ["Density", "The mass of a substance per unit volume."],
        ["Ohm's law", "At constant temperature, current through a conductor is proportional to the voltage across it."],
        ["Electric current", "The rate of flow of electric charge."],
        ["Potential difference", "The work done per unit charge between two points."],
        ["Resistance", "The opposition a component offers to the flow of electric current."],
        ["Frequency", "The number of complete oscillations or cycles per unit time."],
        ["Wavelength", "The distance between successive points in phase on a wave."],
        ["Refraction", "The change in direction of a wave when its speed changes between media."],
        ["Specific heat capacity", "The energy needed to raise the temperature of one kilogram of a substance by one kelvin."],
        ["Latent heat", "Energy absorbed or released during a change of state without a temperature change."]
      ]
    },
    {
      subject: "Agricultural Science", path: "Science", facts: [
        ["Tillage", "The preparation of soil by mechanical operations such as ploughing and harrowing."],
        ["Irrigation", "The artificial supply of water to crops."],
        ["Drainage", "The removal of excess water from soil or farmland."],
        ["Mulching", "Covering the soil surface with material to conserve moisture and suppress weeds."],
        ["Crop rotation", "Growing different crops on the same land in a planned sequence."],
        ["Mixed farming", "The production of crops and livestock on the same farm."],
        ["Monocropping", "Growing one crop species on a field repeatedly or over a large area."],
        ["Germination", "The resumption of growth of a viable seed under suitable conditions."],
        ["Pollination", "The transfer of pollen grains from anther to stigma."],
        ["Pruning", "The removal of selected plant parts to improve growth or productivity."],
        ["Grafting", "Joining parts of two plants so they grow together as one plant."],
        ["Manure", "Organic material added to soil to supply nutrients and improve its condition."],
        ["Compost", "Decayed organic matter produced from plant and animal waste."],
        ["Fertiliser", "A material applied to soil or plants to supply mineral nutrients."],
        ["Pasture", "Land covered with forage grasses or legumes for grazing animals."],
        ["Silage", "Moist green fodder preserved by fermentation without air."],
        ["Ration", "The daily amount and mixture of feed given to an animal."],
        ["Aquaculture", "The controlled farming of aquatic organisms such as fish."],
        ["Land tenure", "The system of rights and arrangements governing ownership or use of land."],
        ["Extension service", "The communication of useful agricultural knowledge to farmers."]
      ]
    },
    {
      subject: "Computer Studies", path: "Science", facts: [
        ["Hardware", "The physical components of a computer system."],
        ["Software", "Programs and instructions that tell a computer what to do."],
        ["Input device", "A hardware component used to enter data or commands into a computer."],
        ["Output device", "A hardware component that presents processed information to a user."],
        ["Central processing unit", "The component that executes instructions and controls computer operations."],
        ["Random access memory", "Temporary working memory that loses its contents when power is switched off."],
        ["Read-only memory", "Non-volatile memory that stores instructions needed to start a computer."],
        ["Operating system", "System software that manages hardware, files and application programs."],
        ["Spreadsheet", "An application that organises data in cells and supports calculations."],
        ["Cell reference", "The address identifying a cell by its column and row."],
        ["Database", "An organised collection of related data that can be stored and retrieved."],
        ["Local area network", "A network connecting devices within a limited geographical area."],
        ["Wide area network", "A network that connects devices over a large geographical area."],
        ["Web browser", "Software used to retrieve and display pages on the World Wide Web."],
        ["URL", "The address used to locate a resource on the internet."],
        ["Phishing", "A deceptive attempt to obtain sensitive information by impersonating a trusted source."],
        ["Malware", "Software designed to damage, disrupt or gain unauthorised access to a system."],
        ["Backup", "A separate copy of data kept for recovery if the original is lost."],
        ["Encryption", "The conversion of readable information into coded form to protect it."],
        ["Algorithm", "A finite, ordered set of steps for solving a problem."]
      ]
    },
    {
      subject: "Geography", path: "Shared", facts: [
        ["Weather", "The short-term condition of the atmosphere at a particular place and time."],
        ["Climate", "The long-term average pattern of weather in a region."],
        ["Latitude", "Angular distance of a place north or south of the Equator."],
        ["Longitude", "Angular distance of a place east or west of the Prime Meridian."],
        ["Equator", "The imaginary line at zero degrees latitude dividing Earth into hemispheres."],
        ["Map scale", "The relationship between a distance on a map and the corresponding ground distance."],
        ["Contour line", "A line on a map joining places of equal height above sea level."],
        ["Weathering", "The breakdown of rock in place at or near Earth's surface."],
        ["Erosion", "The wearing away and removal of soil or rock by natural agents."],
        ["Deposition", "The laying down of material transported by water, wind, ice or gravity."],
        ["Tributary", "A smaller river or stream that flows into a larger river."],
        ["Delta", "A depositional landform formed where a river enters a lake or sea."],
        ["Watershed", "High land that separates the drainage basins of adjacent rivers."],
        ["Population density", "The number of people living per unit area of land."],
        ["Migration", "The movement of people from one place to another to live."],
        ["Urbanisation", "The growth in the proportion of people living in towns and cities."],
        ["Deforestation", "The large-scale removal of forest cover."],
        ["Plate boundary", "A zone where two tectonic plates meet."],
        ["Tropical rainforest", "A hot, wet biome with dense evergreen vegetation and high biodiversity."],
        ["Savanna", "A tropical grassland with scattered trees and distinct wet and dry seasons."]
      ]
    },
    {
      subject: "Economics", path: "Shared", facts: [
        ["Scarcity", "The condition in which limited resources cannot satisfy all human wants."],
        ["Opportunity cost", "The value of the next-best alternative forgone when a choice is made."],
        ["Production", "The creation of goods and services to satisfy human wants."],
        ["Utility", "The satisfaction or benefit a consumer obtains from a good or service."],
        ["Demand", "The quantity of a good consumers are willing and able to buy at given prices."],
        ["Supply", "The quantity of a good producers are willing and able to offer at given prices."],
        ["Market equilibrium", "The point at which quantity demanded equals quantity supplied."],
        ["Labour", "Human physical and mental effort used in producing goods and services."],
        ["Capital", "Man-made resources used to produce other goods and services."],
        ["Entrepreneur", "A person who organises production and bears business risk."],
        ["Inflation", "A sustained increase in the general level of prices."],
        ["Unemployment", "A situation in which people willing and able to work cannot find jobs."],
        ["Gross domestic product", "The monetary value of final goods and services produced within a country in a period."],
        ["Tax", "A compulsory payment made to government without a direct return of equal value."],
        ["Subsidy", "Financial assistance from government that lowers producers' costs or consumers' prices."],
        ["Tariff", "A tax imposed on imported or exported goods."],
        ["Monopoly", "A market structure with a single seller and no close substitute."],
        ["Public good", "A good that is non-rival in consumption and difficult to exclude people from using."],
        ["Price elasticity of demand", "A measure of how responsive quantity demanded is to a change in price."],
        ["Division of labour", "The specialisation of workers in different tasks during production."]
      ]
    },
    {
      subject: "Government", path: "Arts", facts: [
        ["State", "A political community with a defined territory, population, government and sovereignty."],
        ["Sovereignty", "The supreme authority of a state to govern itself."],
        ["Constitution", "The fundamental rules that establish and limit the powers of government."],
        ["Democracy", "A system in which citizens participate in choosing or influencing their government."],
        ["Legislature", "The arm of government responsible for making laws."],
        ["Executive", "The arm of government responsible for implementing laws and policies."],
        ["Judiciary", "The arm of government responsible for interpreting laws and administering justice."],
        ["Federalism", "A system in which powers are constitutionally shared between central and regional governments."],
        ["Unitary system", "A system in which ultimate governmental authority rests with the central government."],
        ["Separation of powers", "The allocation of legislative, executive and judicial functions to separate branches."],
        ["Checks and balances", "Arrangements that enable branches of government to limit one another's powers."],
        ["Political party", "An organised group seeking to gain political power through elections."],
        ["Pressure group", "An organised group seeking to influence public policy without taking over government."],
        ["Franchise", "The legal right of a qualified citizen to vote."],
        ["Secret ballot", "A voting method that protects the voter's choice from public disclosure."],
        ["Referendum", "A direct vote by the electorate on a specific issue."],
        ["Civil service", "A permanent body of officials that helps implement government policies."],
        ["Rule of law", "The principle that public officials and citizens are governed by the law."],
        ["Public opinion", "The views held by people on matters of public concern."],
        ["Devolution", "The transfer of some powers from a central government to lower levels."]
      ]
    },
    {
      subject: "Literature in English", path: "Arts", facts: [
        ["Plot", "The sequence and arrangement of events in a literary work."],
        ["Theme", "A central idea or message explored in a literary work."],
        ["Setting", "The time and place in which a literary work occurs."],
        ["Protagonist", "The principal character around whom a story or play is centred."],
        ["Antagonist", "A character or force opposing the protagonist."],
        ["Characterisation", "The methods a writer uses to present and develop characters."],
        ["Conflict", "The struggle between opposing forces in a literary work."],
        ["Simile", "An explicit comparison between unlike things, often using like or as."],
        ["Metaphor", "A figure of speech that describes one thing as another."],
        ["Personification", "A figure of speech that gives human qualities to non-human things."],
        ["Irony", "A contrast between what is expected and what actually happens or is meant."],
        ["Alliteration", "The repetition of initial consonant sounds in nearby words."],
        ["Onomatopoeia", "The use of words that imitate sounds."],
        ["Imagery", "Descriptive language that appeals to the senses."],
        ["Stanza", "A grouped set of lines in a poem."],
        ["Rhyme", "The repetition of similar sounds, often at the ends of lines."],
        ["Dialogue", "A conversation between characters in a literary work."],
        ["Soliloquy", "A speech in which a character speaks private thoughts aloud while alone on stage."],
        ["Aside", "A brief remark to the audience that other characters on stage are not meant to hear."],
        ["Tragedy", "A serious play that typically presents suffering and the downfall of a central character."]
      ]
    },
    {
      subject: "Commerce", path: "Arts", facts: [
        ["Commerce", "The activities involved in the distribution and exchange of goods and services."],
        ["Home trade", "The buying and selling of goods within one country."],
        ["Foreign trade", "The exchange of goods and services between different countries."],
        ["Wholesaler", "A trader who buys goods in bulk from producers and sells mainly to retailers."],
        ["Retailer", "A trader who sells goods in small quantities to final consumers."],
        ["Consumer", "A person who uses goods or services to satisfy wants."],
        ["Invoice", "A document showing details and prices of goods supplied on credit."],
        ["Receipt", "A written acknowledgement that payment has been received."],
        ["Waybill", "A document accompanying goods and recording details of their transport."],
        ["Insurance premium", "The payment made to an insurer for insurance cover."],
        ["Indemnity", "The principle of restoring an insured person to a similar financial position after a loss."],
        ["Warehousing", "The storage of goods until they are needed for sale or use."],
        ["Advertising", "Paid communication used to inform or persuade people about goods or services."],
        ["Import", "A good or service brought into a country from abroad."],
        ["Export", "A good or service sold to another country."],
        ["Tariff", "A duty charged on goods crossing a national border."],
        ["E-commerce", "The buying and selling of goods or services using electronic networks."],
        ["Transport", "The movement of people or goods from one place to another."],
        ["Market", "An arrangement through which buyers and sellers exchange goods or services."],
        ["Entrepreneurship", "The organisation of a business venture while bearing its risks."]
      ]
    },
    {
      subject: "Financial Accounting", path: "Arts", facts: [
        ["Asset", "A resource controlled by a business that is expected to provide future benefit."],
        ["Liability", "An amount a business owes to another party."],
        ["Capital", "The owner's financial interest in a business."],
        ["Drawings", "Cash or goods taken by the owner from a business for personal use."],
        ["Revenue", "Income earned from the ordinary activities of a business."],
        ["Expense", "A cost incurred in earning revenue during an accounting period."],
        ["Ledger", "The book or record in which transactions are classified into accounts."],
        ["Journal", "A book of original entry in which transactions are first recorded."],
        ["Double-entry bookkeeping", "A system in which every transaction has equal debit and credit entries."],
        ["Trial balance", "A list of ledger balances prepared to check the arithmetic equality of debits and credits."],
        ["Cash book", "A book of original entry that records cash and bank transactions."],
        ["Depreciation", "The systematic allocation of a non-current asset's depreciable amount over its useful life."],
        ["Bad debt", "A receivable that is considered unlikely to be collected."],
        ["Balance sheet", "A statement showing assets, liabilities and capital at a particular date."],
        ["Income statement", "A statement summarising income and expenses to determine profit or loss."],
        ["Source document", "Original evidence supporting a financial transaction."],
        ["Bank reconciliation", "A statement explaining differences between a cash book and a bank statement."],
        ["Gross profit", "Sales revenue less the cost of goods sold."],
        ["Current asset", "An asset expected to be realised, sold or consumed in the normal operating cycle."],
        ["Credit entry", "An entry made on the right-hand side of a ledger account."]
      ]
    },
    {
      subject: "Religious Studies", path: "Arts", facts: [
        ["Compassion", "Concern for another person's suffering together with a desire to help."],
        ["Honesty", "The quality of being truthful and free from deception."],
        ["Justice", "Fair treatment in accordance with rights, duties and impartial rules."],
        ["Stewardship", "Responsible care and management of resources entrusted to a person."],
        ["Forgiveness", "The decision to release resentment towards someone who has caused harm."],
        ["Integrity", "Consistency between a person's moral principles, words and actions."],
        ["Reconciliation", "The restoration of a peaceful relationship after disagreement or harm."],
        ["Humility", "A modest view of one's own importance and abilities."],
        ["Tolerance", "Respect for the beliefs and practices of others despite differences."],
        ["Empathy", "The ability to understand another person's feelings or point of view."],
        ["Charity", "Voluntary giving or assistance to people in need."],
        ["Service", "Helpful action performed for the benefit of other people or the community."],
        ["Peace", "A condition of harmony and freedom from violence or serious conflict."],
        ["Equality", "The principle that people have equal worth and should receive fair treatment."],
        ["Generosity", "Willingness to give time, help or resources to others."],
        ["Responsibility", "The duty to act appropriately and be answerable for one's actions."],
        ["Cooperation", "Working together toward a shared purpose."],
        ["Truthfulness", "The practice of communicating honestly and accurately."],
        ["Moderation", "Avoiding excess by keeping actions or desires within reasonable limits."],
        ["Respect", "Recognition of the dignity, rights and worth of other people."]
      ]
    }
  ];

  const generated = [];
  const questionForms = [
    (term) => `What does ${term} mean?`,
    (term) => `Choose the best description of ${term}.`,
    (term) => `Which statement correctly defines ${term}?`,
    (term, definition) => `Which term matches this description: ${definition}`,
    (term, definition) => `Identify the concept described here: ${definition}`
  ];

  questionSets.forEach(({ subject, path, facts }) => {
    if (facts.length !== 20) throw new Error(`${subject} requires 20 topic facts.`);
    facts.forEach(([term, definition], factIndex) => {
      const level = factIndex < 10 ? "SS1" : "SS2";
      for (let formIndex = 0; formIndex < questionForms.length; formIndex++) {
        const definitionQuestion = formIndex < 3;
        const correctIndex = factIndex;
        const optionSource = definitionQuestion
          ? facts.map(fact => fact[1])
          : facts.map(fact => fact[0]);
        const choices = [correctIndex];
        let candidate = (factIndex + formIndex * 3 + 1) % facts.length;
        while (choices.length < 4) {
          if (!choices.includes(candidate)) choices.push(candidate);
          candidate = (candidate + 1) % facts.length;
        }
        const rotation = (factIndex + formIndex * 2) % choices.length;
        const orderedChoices = choices.slice(rotation).concat(choices.slice(0, rotation));
        const options = orderedChoices.map(index => optionSource[index]);
        const question = {
          level,
          subject,
          path,
          text: questionForms[formIndex](term, definition),
          options,
          answer: orderedChoices.indexOf(correctIndex)
        };
        if (subject === "Chemistry" && factIndex >= 10) question.topic = "Organic Chemistry";
        generated.push(question);
      }
    });
  });

  window.generatedObjectiveQuestions = generated;
})();
