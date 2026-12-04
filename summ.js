/* Smart tiered summary (English only): replaces the Notes tab. Source: Semester 1 Drive PDFs only. "p." = slide/page number in the PDF. */
const SUMM={
bio1:{file:"radio biology pdf 01.pdf (Lecture 1)",title:"Radiobiology Lecture 1: definition, body composition, the cell and the cell cycle",
one:["Radiobiology is the science that evaluates the effects of radiation in living organisms (p.4).", "In radiation oncology it is the science that investigates the interactions between ionizing radiation and living systems, and the consequences of those interactions (p.4).", "The body is built of more than 30 main components in five levels of rising complexity: atomic, molecular, cellular, tissue-system, whole body (p.5).", "Atomic level: about 50 of the 106 natural elements are in the body. O, C, H, N make up over 95% of body mass; with Na, K, P, Cl, Ca, Mg, S they make up over 99.5% (p.5).", "Molecular level: five groups: lipids, water, proteins, carbohydrates, minerals (p.6). Water is up to 60% of an adult body, split into intracellular and extracellular compartments (p.7).", "Protein is 15.1% of the reference man's mass; glycogen is under 1 kg (liver and muscle); minerals are about 5% of body weight, bone and soft tissue (p.7-8).", "Cellular and tissue-system levels: cells are the site of most metabolic processes; tissue systems are adipose, skeletal muscle, bone, visceral organs, brain (p.9).", "Cells are prokaryotic (no nucleus, no membranous organelles) or eukaryotic (true nucleus, membranous organelles, divide by mitosis) (p.11-13).", "Organelles: mitochondria make energy, Golgi packs and secretes proteins, ER makes lipids and steroid hormones, ribosomes make proteins, lysosomes digest (p.14-17).", "Nucleus holds most genetic information and controls gene expression; the nucleolus makes proteins and ribosomes (p.18-19).", "DNA plus protein forms chromatin, which forms chromatids and then the chromosome (p.20-21).", "Cell cycle: mitosis has four stages (prophase, metaphase, anaphase, telophase); interphase is G1, S, G2, with G0 for resting cells (p.22-26).", "Radiosensitivity is fourfold greater in mitosis than in interphase. Most sensitive: early G2 and mitosis. Resistant: S, late G1, G0 (p.27).", "Carcinogenesis: oncogenes and mutations that affect cell survival and growth control cause uncontrolled proliferation, spread and metastasis (p.28-29)."],
tiers:[
[1,"Must know",[
["Cell sensitivity across the cell cycle","Radiosensitivity is fourfold greater during the mitotic phase than during interphase. Most sensitive stages: early G2 and mitosis. High resistance in S, late G1 and G0. The resistance of S phase is due to the large amount of synthesis enzymes that can repair DNA rapidly.","p.27"],
["Four stages of mitosis","Prophase, metaphase, anaphase, telophase.","p.22-24"],
["Stages of interphase","G1 (longest stage, cell growth), S (DNA is duplicated), G2 (enzymes for division, more organelles). In G0 cells transiently stop their activities. Interphase of a human skin cell is about 22 h.","p.25-26"],
["Prokaryotic vs eukaryotic cells","Prokaryotic: cellular membrane and ribosomes only, no nucleus, no membranous organelles such as mitochondria, DNA scattered in the cytoplasm (bacteria, blue-green algae). Eukaryotic: true nucleus, membranous organelles, divide by mitosis.","p.12-13"]]],
[2,"Important",[
["Levels of body composition","More than 30 main components in five levels. About 50 of the 106 natural elements are found in the human body. Seven more elements (Na, K, P, Cl, Ca, Mg, S) bring the total with O, C, H, N to over 99.5% of body mass.","p.5"],
["Lipids, proteins, carbohydrates, minerals","Lipids dissolve in lipid solvents; the most abundant are triacylglycerols (fats). Protein is 10.6 kg, or 15.1% of the reference man. Glycogen is under 1 kg (liver about 1%, skeletal muscle about 2% wet weight). Minerals are about 5% of body weight in two compartments, bone and soft tissue (bone mineral is mainly calcium hydroxyapatite).","p.6-8"],
["Tissue-system level","Five components: adipose, skeletal muscle, bone, visceral organs, brain. Adipose tissue is divided into subcutaneous, visceral, yellow marrow and interstitial.","p.9"],
["Organelle functions","Mitochondria: energy-generating unit. Golgi: storage, secretion and packing of proteins. Endoplasmic reticulum: synthesizes lipids and steroid hormones. Ribosome: protein synthesis (65% RNA, 35% protein). Lysosome: digestion with hydrolytic enzymes. Nucleus: most genetic information, controls gene expression. Nucleolus: synthesizes proteins and ribosomes.","p.15-19"],
["DNA, chromatin and chromosome","DNA plus protein forms chromatin, chromatin forms chromatids, chromatids combine into a chromosome. A chromosome has two chromatids joined at a centromere, with a short and a long arm.","p.20-21"],
["Carcinogenesis","Development of cancer at the cellular level. Oncogenes are genes that are mutated or made in abnormally large amounts and easily transform normal cells into cancer cells. The result is rapid, uncontrolled proliferation and spread (metastasis).","p.28-29"]]],
[3,"Extra",[
["Details of the mitosis stages","Prophase: nuclear membrane and ER disappear, centrosomes move to the poles, nucleolus disappears. Metaphase: chromosomes line up in the equatorial plane. Anaphase: sister chromatids separate to opposite poles. Telophase: nuclear membrane and nucleolus reappear, cytogenesis finishes the division.","p.23-24"],
["Sizes","Mitochondria are 2-3 micrometres long and 0.5 micrometre wide. A chromosome is 0.2-20 micrometres. The slide gives the number of human cells as 1018 (probably 10 to the power 18, the superscript was lost in the text).","p.9, p.15, p.20"]]]],
cheat:["Radiobiology: science of the effects of radiation in living organisms (p.4)",
"5 levels: atomic, molecular, cellular, tissue-system, whole body (p.5)",
"O, C, H, N: over 95% of body mass (p.5)",
"5 molecular groups: lipids, water, proteins, carbohydrates, minerals (p.6)",
"Water: up to 60% of an adult body (p.7)",
"Prokaryotic: no nucleus. Eukaryotic: nucleus, divides by mitosis (p.12-13)",
"Mitosis: prophase, metaphase, anaphase, telophase (p.22)",
"Interphase: G1, S, G2 (G0 for resting cells) (p.25-26)",
"Sensitivity is 4 times higher in mitosis. Most sensitive: early G2 and mitosis. Resistant: S, late G1, G0 (p.27)",
"S phase is resistant because synthesis enzymes repair DNA fast (p.27)"],
flags:"Slides 10 and 14 are only pictures, so there was nothing extra to summarise. All numbers come from the slide text."},
bio2:{file:"radio biology pdf 02.pdf (Lecture 2)",title:"Radiobiology Lecture 2: types of ionizing radiation and cellular effects",
one:["Objectives: types of ionizing radiation, cellular effects of radiation, biological effects of ionizing radiation (p.3).", "Excitation raises an electron to a higher level without ejecting it; ionization ejects one or more electrons and defines ionizing radiation (p.4).", "Key feature of ionizing radiation: localized release of large amounts of energy, about 33 eV per event versus 4.9 eV for a C=C bond (p.4-5).", "Ionizing radiation is electromagnetic or particulate. X-rays are produced extranuclearly, gamma rays intranuclearly (p.5-6).", "X-rays and gamma rays are photons with energy h x frequency; wavelength (angstroms) = 12.4 / energy (keV), so 0.1 angstrom is 124 keV (p.7-8).", "Energy is deposited in discrete packets big enough to break a chemical bond; the packet size, not total energy, separates ionizing from non-ionizing (p.9).", "Particulate radiations: electrons, protons, alpha particles, neutrons, heavy charged ions (p.10-14).", "Cellular effects: radiation breaks molecular bonds; damaged molecules need repair, and damaged DNA can lead to cancer. No cell is fully radioresistant (p.15-17).", "Radiation suppresses cell division; the nucleus is more resistant than the cytoplasm (p.18).", "Mutation frequency rises with dose; chromosomes can break, stick, clump and curl (p.19-20).", "DNA is the most probable target; damage is usually repaired but can cause cell death or malignant transformation (p.21).", "Direct effect: DNA ionized by the radiation itself. One broken strand is usually repaired; two usually kill the cell (p.22-24).", "After DNA damage p53 stops the cell cycle; repair then proliferation, or apoptosis. High doses damage the repair molecules (p.25-26).", "Only a quarter to a third of the damage is direct; most is indirect, from free radicals formed by radiolysis of water (p.26-29).", "Free radicals H and OH last about 10^-10 s; HO2 and H2O2 live longer and damage the surroundings and the cells' nutrition (p.30-31)."],
tiers:[
[1,"Must know",[
["Excitation vs ionization","Excitation: raising an electron to a higher energy level without ejecting it. Ionization: the radiation has enough energy to eject one or more orbital electrons; it is then ionizing radiation. Key feature: localized release of large amounts of energy.","p.4"],
["X-rays vs gamma rays","Same nature and properties; the name shows how they are produced. X-rays are produced extranuclearly in an electrical device that accelerates electrons and stops them abruptly in a tungsten or gold target. Gamma rays are produced intranuclearly by radioactive isotopes.","p.5-6"],
["Direct vs indirect effect","Direct: radiation ionizes the DNA molecule itself (photoelectric and Compton interactions). Indirect: free radicals formed from water then damage DNA. About a quarter to a third of the damage is direct, so most is indirect. For high-LET radiation the direct effect dominates; for low-LET radiation it is largely insignificant.","p.22-26"],
["DNA strand breaks","One broken strand can usually be repaired by the cell. Two broken strands commonly result in cell death.","p.23"],
["Cell response to damage","Protein p53 stops the cell cycle. If DNA is repaired the cell re-enters the cycle. If not, the cell enters apoptosis (programmed cell death). At high doses the repair molecules are damaged, so the cell loses its ability to divide and dies.","p.25-26"]]],
[2,"Important",[
["Particulate radiations","Electrons: small, negative, accelerated by a betatron or linear accelerator, widely used for cancer therapy. Protons: positive, almost 2000 times the mass of an electron, need a cyclotron. Alpha particles: helium nuclei (two protons and two neutrons), emitted by uranium and radium. Neutrons: mass similar to a proton but no charge, so they cannot be accelerated; made when a charged particle hits a target or by fission. Heavy charged ions: nuclei of carbon, neon, argon or iron.","p.10-14"],
["Photon energy","Each energy packet = h x frequency. Long wavelength means low frequency and low photon energy; short wavelength means high energy. Wavelength (angstroms) = 12.4 / energy (keV); 0.1 angstrom corresponds to 124 keV. Energy is deposited in discrete packets, each big enough to break a chemical bond. The difference between ionizing and non-ionizing radiation is the size of the individual packets, not the total energy.","p.8-9"],
["Energy per ionizing event","About 33 eV, far more than the 4.9 eV of a C=C bond.","p.5"],
["No cell is fully radioresistant","Repair capacity is limited; when exceeded, damaged molecules accumulate and affect survival. The nucleus, and especially dividing chromosomes, is more radioresistant than the cytoplasm. A prominent cellular effect is suppression of cell division.","p.17-18"],
["Mutations","Radiation increases mutation frequency. Frequency is linearly related to dose (not linear at low doses). Per the slide, dose rate does not affect mutation frequency. Radiation can cause breaking, sticking, clumping and curling of chromosomes.","p.19-20"],
["Radiolysis of water (indirect effect)","H2O is ionized to H2O+ and a free electron. The electron joins another water molecule to give H2O-. Then H2O+ gives H+ and OH, and H2O- gives H and OH-. With high-LET radiation (especially alpha) the radicals combine with each other: OH + OH gives H2O2, H + H gives H2.","p.28-29"]]],
[3,"Extra",[
["Free radical lifetimes","H and OH radicals live about 10 to the power -10 s, too short to travel from the cytoplasm to the nucleus. H combines with O2 to form HO2, a more potent radical with a longer life. H2O2 lives longer (about 10 to the power -5 s) but cannot move; it oxidizes its surroundings and blocks nutrition of nearby cells, causing cell death.","p.30-31"],
["Natural sources","Protons reach earth from the sun and the atmosphere protects us. Neutrons are present in nuclear reactors and are emitted by some heavy radionuclides.","p.12-13"],
["Heavy charged particles in therapy","Need energies of thousands of millions of volts and are produced only in a few specialized facilities.","p.14"]]]],
cheat:["Excitation = electron raised. Ionization = electron ejected (p.4)",
"Ionizing radiation: electromagnetic (X, gamma) or particulate (p.5)",
"X-rays: extranuclear. Gamma rays: intranuclear (p.6)",
"33 eV per ionizing event vs 4.9 eV for a C=C bond (p.5)",
"Wavelength (angstroms) = 12.4 / energy (keV) (p.8)",
"Neutrons: no charge, so they cannot be accelerated (p.13)",
"Protons: about 2000 times an electron's mass, need a cyclotron (p.11)",
"One DNA strand break: repaired. Two: usually cell death (p.23)",
"Direct effect: a quarter to a third of damage. Indirect: the rest (p.26)",
"High-LET: direct effect dominates. Low-LET: direct effect minor (p.24)",
"p53 stops the cycle. Repair then proliferate, or apoptosis (p.25)",
"H and OH life: about 10^-10 s. H2O2 life: about 10^-5 s (p.30)"],
flags:"Slide 19 holds a graph of dose against mutated cells and slide 24 a diagram of direct effect and DNA breaks. Both are images, summarised only from the text around them."},
bio3:{file:"radio biology pdf 03.pdf (Lecture 3)",title:"Radiobiology Lecture 3: modifying factors and radiosensitivity",
one:["Objectives: factors modifying the biological effects of ionizing radiation, and radiosensitivities of tissues and organs (p.3).", "Effects depend on radiation characteristics (energy, intensity) and on the target (tissue structure, age, gender, health) (p.4).", "Type of radiation: protons, neutrons and alpha particles lose energy over much shorter distances than X-rays and gamma rays (p.4).", "LET is energy transferred per unit track length (keV/micrometre); it rises with charge and falls with speed. High LET is more destructive (p.5-6).", "Absorbed dose is energy per unit mass in gray (Gy); equivalent dose = absorbed dose x WR, in sievert (Sv) (p.7-9).", "Weighting factors WR: photons and electrons 1, alpha particles and heavy nuclei 20, neutrons 5 to 20 depending on energy (p.10).", "Dose rate: a dose that is irreparable when given quickly may be survived when spread over a longer time (p.11).", "Target tissue: frequently dividing cells are hit more; greatest sensitivity in G2 and M; oxygen concentration also matters (p.12).", "ICRP reference human; effective dose = equivalent dose x tissue weighting factor WT, e.g. gonads 0.20, skin 0.01 (p.13-15).", "RBE = 250 kV X-ray dose for an effect divided by the test radiation dose for the same effect; the overkill effect appears above 100 keV/micrometre (p.16-17).", "Stages: physical (about 10^-15 s), chemical (10^-10 and 10^-5 s), then the biological stage from minutes to years (p.18).", "Tissue radiosensitivity: lymphocytes, hematopoietic cells, intestinal epithelium, spermatogonia and ovarian follicle cells are most sensitive (p.19-20).", "Bergonie and Tribondeau: undifferentiated, rapidly dividing cells are most sensitive (p.21).", "Michalowski classification: hierarchical tissues (H-type, acute response) and flexible tissues (F-type, late response) (p.22-23).", "Tissue response also depends on stromal cells, Ancel and Vintemberger factors, and organ structure: serial organs fail from one damaged subunit, parallel organs keep working (p.24-28)."],
tiers:[
[1,"Must know",[
["LET","Energy transferred to tissue per unit track length; unit keV/micrometre. A function of charge and velocity: it increases as charge increases and as velocity decreases. Alpha particles are slow and positive so LET is higher; beta particles are fast and negative so LET is lower. Lethal effects increase with LET. A dose of high-LET radiation is more destructive than the same dose of low-LET radiation.","p.5-6"],
["Absorbed, equivalent and effective dose","Absorbed dose: energy absorbed per unit mass, unit gray (Gy). Equivalent dose (HT) = sum of absorbed dose x radiation weighting factor (WR), unit sievert (Sv), formerly rem. Effective dose = equivalent dose x tissue weighting factor (WT), also in Sv.","p.7-9, p.15"],
["Bergonie and Tribondeau law","Tissue radiosensitivity rises with: more less-differentiated cells, more actively mitotic cells, and a longer period of active proliferation. Radiation affects undifferentiated, highly mitotic cells far more than differentiated, non-dividing cells.","p.21"],
["RBE","RBE = 250 kV X-ray dose needed for a specific effect / test radiation dose needed for the same effect. It is related to LET.","p.16"],
["Serial vs parallel organs","Serial: functional subunits (FSUs) in series, so critical damage to one FSU causes complications in the whole organ (spinal cord, esophagus, rectum, coronary arteries). Parallel: FSUs in parallel, so critical damage affects only that subunit and the organ keeps working (lungs, liver, myocardium).","p.27-28"]]],
[2,"Important",[
["Radiation weighting factors (WR) from the table","Photons (gamma and X-rays): 1. Electrons: 1. Neutrons: 5 (<10), 10 (10-100), 20 (100 to 2 MV), 10 (2-20 MV), 5 (>20 MV). Protons >20 MV: 5. Alpha particles and heavy nuclei: 20. (The slide prints the energy units as kV and MV; copied as printed.)","p.10"],
["Tissue weighting factors (WT) from the table","Gonads 0.20. Lung, bone marrow, stomach, colon 0.12. Thyroid, liver, esophagus, breast, bladder 0.05. Bone surface 0.01. Skin 0.01. Other organs 0.05. Total 1.","p.14"],
["Dose rate","Dose per unit time. A dose that causes irreparable damage when delivered over a short time may be survived if delivered over a longer period.","p.11"],
["Target tissue characteristics","Different tissues have different radiosensitivities. Frequently dividing cells (for example blood-forming cells in bone marrow) are affected more than rarely dividing cells (connective and fat tissue). Cell cycle phases G1, S, G2 (greatest sensitivity) and M. Metabolic factors such as oxygen concentration also matter.","p.12"],
["Overkill effect","The RBE curve against LET falls above 100 keV/micrometre. Ionization density inside one cell is greater than the two ionization events needed to inactivate it, so extra dose is wasted. Densely ionizing radiation is inefficient at producing maximum cell death.","p.17"],
["Michalowski classification","Hierarchical tissues: two compartments (differentiated and undifferentiated), H-type cells such as stem cells and intestinal epithelium, respond acutely. Flexible tissues: no compartments, F-type cells die together, cells divide if needed (liver, thyroid), late responding.","p.22-23"],
["Sensitivity ranking (from the table)","Most sensitive: lymphocyte, immature hematopoietic cells, intestinal epithelium, spermatogonia, ovarian follicle cells. Sensitive: bladder epithelium, esophagus, gastric mucosa, epidermis, optic lens epithelium. Moderately sensitive: endothelium, growing bone and cartilage, fibroblast, glial cells, mammary, lung, renal, hepatic, pancreas, thyroid, adrenal epithelium. Less sensitive: mature erythrocyte, muscle cell, mature connective tissue, mature bone and cartilage, ganglion cell.","p.20"]]],
[3,"Extra",[
["Type of radiation","Protons, neutrons and alpha particles lose their energy over much shorter distances than X-rays and gamma rays of the same energy.","p.4"],
["Stages and timing (from the diagram)","Physical stage about 10 to the power -15 s. First chemical stage about 10 to the power -10 s. Second chemical stage about 10 to the power -5 s. Biological stage: minutes, months, years. Sequence: incoming photon, fast electron, ionized radicals, free radicals, DNA breakage, biological effect.","p.18"],
["ICRP reference human","ICRP defined a mean reference human to estimate absorbed doses at places in the body. Dose equivalent limits are based on regular irradiation of the whole body.","p.13"],
["Ancel and Vintemberger factors","(1) Biological stress: rapidly dividing cells show damage early, slowly dividing cells late. (2) Cell status before and after the dose: response rises in optimal and falls in suboptimal conditions. (3) Well-differentiated cells divide less and so take less damage. (4) Response of serial and parallel organs.","p.25-28"],
["Less sensitive tissues","Cells that cannot renew themselves (CNS, striated muscle) are less sensitive; damage is mostly via the vascular stroma. A dose that kills most parenchymal stem cells triggers repopulation by mature cells, which restores tissue function.","p.24"]]]],
cheat:["LET unit: keV/micrometre. Rises with charge, falls with speed (p.5)",
"Alpha: high LET. Beta: low LET (p.5)",
"Absorbed dose = Gy. Equivalent dose = Sv (p.7-9)",
"HT = sum of (Gy x WR) (p.9)",
"Effective dose = HT x WT (p.15)",
"WR: photon and electron 1. Alpha 20. Proton >20: 5 (p.10)",
"WT: gonads 0.20. Lung, bone marrow, stomach, colon 0.12. Skin 0.01 (p.14)",
"RBE = 250 kV X-ray dose / test radiation dose (p.16)",
"Overkill: RBE falls when LET > 100 keV/micrometre (p.17)",
"Most sensitive cells: lymphocyte, hematopoietic, intestinal epithelium (p.20)",
"Bergonie-Tribondeau: undifferentiated and fast dividing means most sensitive (p.21)",
"Serial organ: one FSU damaged means organ affected (spinal cord). Parallel: keeps working (lung, liver) (p.27-28)"],
flags:"The tables on slides 6, 10, 14, 18 and 20 are images; I read slides 10, 14, 18 and 20 visually. Slide 6 (LET values for radiation types) was not read, so no LET numbers are included."}
};
(function(){
 const old=window.notes; let showOld=false;
 window.toggleOldNotes=function(){showOld=!showOld;render()};
 window.notes=function(sid){
  const S=SUMM[sid];
  if(!S)return old(sid);
  if(showOld)return `<div class="card"><button class="btn ghost" onclick="toggleOldNotes()">Back to smart summary</button></div>`+old(sid);
  const D='dir="ltr" style="text-align:left"', NN='<span class="nn" style="display:inline-block;margin-right:10px">';
  let h=`<div class="card" ${D}><b>Smart summary: ${S.title}</b><div class="small">Source: ${S.file}. "p." is the slide number in the PDF. Summarised only from what the slides say.</div></div>`;
  h+=`<div class="card" ${D}><div class="ntier" style="margin-top:0">One-page summary </div>`+S.one.map((x,i)=>`<div class="nq" style="margin:8px 0;display:block">${NN}${i+1}</span>${x}</div>`).join("")+`</div>`;
  let k=0;
  S.tiers.forEach(([tr,lab,L])=>{
   h+=`<div class="ntier" ${D}>${lab}</div>`;
   L.forEach(c=>{k++;h+=`<div class="note t${tr}" ${D}><div class="nq" style="display:block">${NN}${k}</span>${c[0]}</div><div class="na">${c[1]}</div><span class="ntag">${c[2]}</span></div>`});
  });
  h+=`<div class="card" ${D}><div class="ntier" style="margin-top:0">Cheat sheet: last-night revision</div>`+S.cheat.map(x=>`<div class="nterm">- ${x}</div>`).join("")+`</div>`;
  h+=`<div class="card" ${D}><div class="small"><b>Caution:</b> ${S.flags}</div><button class="btn ghost" onclick="toggleOldNotes()" style="margin-top:8px">Old auto notes</button></div>`;
  return h;
 };
})();
