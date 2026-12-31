const dataSources = [
  {
    "id": 1,
    "citation": "Jarvis et al. (2014), Science 346(6215):1320–1331",
    "title": "Whole-genome analyses resolve early branches in the tree of life of modern birds",
    "doi": "10.1126/science.1253451",
    "url": "https://doi.org/10.1126/science.1253451"
  }
];

const data = [
  {
    "name": "Sponge",
    "latin": "Porifera",
    "group": "Phylum · Poriferan",
    "desc": "Aquatic filter-feeding animals without true tissues or organs.",
    "leaf": true,
    "x": 0,
    "y": 0,
    "note": 0
  },
  {
    "name": "Eumetazoa",
    "latin": "Eumetazoa",
    "group": "Clade",
    "desc": "Animals with true tissues, including cnidarians and bilaterians.",
    "children": [
      {
        "name": "Cnidaria",
        "latin": "Cnidaria",
        "group": "Phylum",
        "desc": "Radially symmetric animals with stinging cells, including jellyfish and corals.",
        "children": [
          {
            "name": "Jellyfish",
            "latin": "Medusozoa",
            "group": "Cnidarian · Medusozoan",
            "desc": "Free-swimming cnidarians with stinging cells.",
            "leaf": true,
            "x": 0,
            "y": 1,
            "note": 0
          },
          {
            "name": "Coral",
            "latin": "Anthozoa",
            "group": "Cnidarian · Anthozoan",
            "desc": "Colonial or solitary cnidarians, many of which build reefs.",
            "leaf": true,
            "x": 0,
            "y": 2,
            "note": 0
          }
        ],
        "x": 550,
        "y": 1,
        "note": 0
      },
      {
        "name": "Bilateria",
        "latin": "Bilateria",
        "group": "Clade",
        "desc": "Animals with bilateral symmetry, divided into deuterostomes and protostomes.",
        "children": [
          {
            "name": "Protostomia",
            "latin": "Protostomia",
            "group": "Clade",
            "desc": "Bilaterians including arthropods, mollusks, and annelid worms.",
            "children": [
              {
                "name": "Arthropoda",
                "latin": "Arthropoda",
                "group": "Phylum · Ecdysozoan",
                "desc": "Invertebrates with segmented bodies and jointed limbs.",
                "children": [
                  {
                    "name": "Arachnida",
                    "latin": "Arachnida",
                    "group": "Chelicerate class",
                    "desc": "Eight-legged arthropods including spiders, scorpions, and ticks.",
                    "children": [
                      {
                        "name": "Spider",
                        "latin": "Araneae",
                        "group": "Arachnid · Spider",
                        "desc": "Eight-legged predatory arthropod.",
                        "leaf": true,
                        "x": 0,
                        "y": 3,
                        "note": 0
                      },
                      {
                        "name": "Scorpion",
                        "latin": "Scorpiones",
                        "group": "Arachnid · Scorpion",
                        "desc": "Nocturnal arachnid with a venomous tail.",
                        "leaf": true,
                        "x": 0,
                        "y": 4,
                        "note": 0
                      },
                      {
                        "name": "Tick",
                        "latin": "Ixodida",
                        "group": "Arachnid · Tick",
                        "desc": "Parasitic arachnid that feeds on blood.",
                        "leaf": true,
                        "x": 0,
                        "y": 5,
                        "note": 0
                      }
                    ],
                    "x": 450,
                    "y": 3,
                    "note": 0
                  },
                  {
                    "name": "Pancrustacea",
                    "latin": "Pancrustacea",
                    "group": "Arthropod clade",
                    "desc": "Insects and their crustacean relatives.",
                    "children": [
                      {
                        "name": "Neopteran insects",
                        "latin": "Neoptera",
                        "group": "Insect clade",
                        "desc": "Winged insects that can fold their wings over the abdomen.",
                        "children": [
                          {
                            "name": "Grasshoppers & crickets",
                            "latin": "Orthoptera",
                            "group": "Insect order",
                            "desc": "Insects with enlarged hind legs for jumping or stridulation.",
                            "children": [
                              {
                                "name": "Grasshopper",
                                "latin": "Caelifera",
                                "group": "Insect · Grasshopper",
                                "desc": "Plant-eating insect known for jumping.",
                                "leaf": true,
                                "x": 0,
                                "y": 6,
                                "note": 0
                              },
                              {
                                "name": "Cricket",
                                "latin": "Gryllidae",
                                "group": "Insect · Cricket",
                                "desc": "Nocturnal insect known for its chirping.",
                                "leaf": true,
                                "x": 0,
                                "y": 7,
                                "note": 0
                              }
                            ],
                            "x": 250,
                            "y": 6,
                            "note": 0
                          },
                          {
                            "name": "Holometabola",
                            "latin": "Holometabola",
                            "group": "Insect clade",
                            "desc": "Insects that undergo complete metamorphosis.",
                            "children": [
                              {
                                "name": "Wasps, bees & ants",
                                "latin": "Apocrita",
                                "group": "Hymenopteran clade",
                                "desc": "Hymenopterans including wasps, bees, and ants.",
                                "children": [
                                  {
                                    "name": "Bee",
                                    "latin": "Anthophila",
                                    "group": "Insect · Bee",
                                    "desc": "Pollinating insect that makes honey.",
                                    "leaf": true,
                                    "x": 0,
                                    "y": 8,
                                    "note": 0
                                  },
                                  {
                                    "name": "Wasp",
                                    "latin": "Vespoidea",
                                    "group": "Insect · Wasp",
                                    "desc": "Slender predatory or parasitic insect.",
                                    "leaf": true,
                                    "x": 0,
                                    "y": 9,
                                    "note": 0
                                  },
                                  {
                                    "name": "Ant",
                                    "latin": "Formicidae",
                                    "group": "Insect · Ant",
                                    "desc": "Social insect living in colonies.",
                                    "leaf": true,
                                    "x": 0,
                                    "y": 10,
                                    "note": 0
                                  }
                                ],
                                "x": 150,
                                "y": 8,
                                "note": 0
                              },
                              {
                                "name": "Beetles",
                                "latin": "Coleoptera",
                                "group": "Insect order",
                                "desc": "Insects with hardened forewings.",
                                "children": [
                                  {
                                    "name": "Ground beetle",
                                    "latin": "Carabidae",
                                    "group": "Insect · Ground beetle",
                                    "desc": "Often dark, fast-running predatory beetle.",
                                    "leaf": true,
                                    "x": 0,
                                    "y": 11,
                                    "note": 0
                                  },
                                  {
                                    "name": "Ladybug",
                                    "latin": "Coccinellidae",
                                    "group": "Insect · Ladybug",
                                    "desc": "Small, often brightly colored beetle.",
                                    "leaf": true,
                                    "x": 0,
                                    "y": 12,
                                    "note": 0
                                  }
                                ],
                                "x": 200,
                                "y": 11,
                                "note": 0
                              },
                              {
                                "name": "Mecopterida",
                                "latin": "Mecopterida",
                                "group": "Holometabolan clade",
                                "desc": "Insects including butterflies, moths, flies, and mosquitoes.",
                                "children": [
                                  {
                                    "name": "Butterflies & moths",
                                    "latin": "Lepidoptera",
                                    "group": "Insect order",
                                    "desc": "Insects with scaled wings.",
                                    "children": [
                                      {
                                        "name": "Butterfly",
                                        "latin": "Lepidoptera",
                                        "group": "Insect · Lepidopteran",
                                        "desc": "Day-flying insect with colorful wings.",
                                        "leaf": true,
                                        "x": 0,
                                        "y": 13,
                                        "note": 0
                                      },
                                      {
                                        "name": "Moth",
                                        "latin": "Lepidoptera",
                                        "group": "Insect · Lepidopteran",
                                        "desc": "Usually night-flying relative of butterflies.",
                                        "leaf": true,
                                        "x": 0,
                                        "y": 14,
                                        "note": 0
                                      }
                                    ],
                                    "x": 150,
                                    "y": 13,
                                    "note": 0
                                  },
                                  {
                                    "name": "Flies",
                                    "latin": "Diptera",
                                    "group": "Insect order",
                                    "desc": "Two-winged insects.",
                                    "children": [
                                      {
                                        "name": "Fly",
                                        "latin": "Diptera",
                                        "group": "Insect · Dipteran",
                                        "desc": "Two-winged insect.",
                                        "leaf": true,
                                        "x": 0,
                                        "y": 15,
                                        "note": 0
                                      },
                                      {
                                        "name": "Mosquito",
                                        "latin": "Culicidae",
                                        "group": "Insect · Dipteran",
                                        "desc": "Blood-feeding insect that transmits diseases.",
                                        "leaf": true,
                                        "x": 0,
                                        "y": 16,
                                        "note": 0
                                      }
                                    ],
                                    "x": 200,
                                    "y": 15,
                                    "note": 0
                                  }
                                ],
                                "x": 250,
                                "y": 13,
                                "note": 0
                              }
                            ],
                            "x": 300,
                            "y": 8,
                            "note": 0
                          }
                        ],
                        "x": 320,
                        "y": 6,
                        "note": 0
                      },
                      {
                        "name": "Decapod crustaceans",
                        "latin": "Decapoda",
                        "group": "Crustacean order",
                        "desc": "Ten-limbed crustaceans including crabs, lobsters, and shrimp.",
                        "children": [
                          {
                            "name": "Crab",
                            "latin": "Brachyura",
                            "group": "Crustacean · Crab",
                            "desc": "Decapod with a broad carapace and pincers.",
                            "leaf": true,
                            "x": 0,
                            "y": 17,
                            "note": 0
                          },
                          {
                            "name": "Lobster",
                            "latin": "Homarus",
                            "group": "Crustacean · Lobster",
                            "desc": "Large marine crustacean with claws.",
                            "leaf": true,
                            "x": 0,
                            "y": 18,
                            "note": 0
                          },
                          {
                            "name": "Shrimp",
                            "latin": "Caridea",
                            "group": "Crustacean · Shrimp",
                            "desc": "Small swimming crustacean.",
                            "leaf": true,
                            "x": 0,
                            "y": 19,
                            "note": 0
                          }
                        ],
                        "x": 200,
                        "y": 17,
                        "note": 0
                      }
                    ],
                    "x": 450,
                    "y": 6,
                    "note": 0
                  }
                ],
                "x": 520,
                "y": 3,
                "note": 0
              },
              {
                "name": "Lophotrochozoa",
                "latin": "Lophotrochozoa",
                "group": "Clade",
                "desc": "Protostomes including mollusks and annelid worms.",
                "children": [
                  {
                    "name": "Conchiferan mollusks",
                    "latin": "Conchifera",
                    "group": "Mollusk clade",
                    "desc": "Mollusks including snails, clams, and cephalopods.",
                    "children": [
                      {
                        "name": "Snail",
                        "latin": "Gastropoda",
                        "group": "Mollusk · Snail",
                        "desc": "Soft-bodied mollusk with a coiled shell.",
                        "leaf": true,
                        "x": 0,
                        "y": 20,
                        "note": 0
                      },
                      {
                        "name": "Clam",
                        "latin": "Bivalvia",
                        "group": "Mollusk · Clam",
                        "desc": "Filter-feeding mollusk with a hinged shell.",
                        "leaf": true,
                        "x": 0,
                        "y": 21,
                        "note": 0
                      },
                      {
                        "name": "Coleoid cephalopods",
                        "latin": "Coleoidea",
                        "group": "Cephalopod clade",
                        "desc": "Octopuses, squids, and cuttlefishes.",
                        "children": [
                          {
                            "name": "Octopus",
                            "latin": "Octopoda",
                            "group": "Mollusk · Octopus",
                            "desc": "Highly intelligent eight-armed cephalopod.",
                            "leaf": true,
                            "x": 0,
                            "y": 22,
                            "note": 0
                          },
                          {
                            "name": "Squid",
                            "latin": "Teuthida",
                            "group": "Mollusk · Squid",
                            "desc": "Fast-swimming cephalopod with tentacles.",
                            "leaf": true,
                            "x": 0,
                            "y": 23,
                            "note": 0
                          }
                        ],
                        "x": 300,
                        "y": 22,
                        "note": 0
                      }
                    ],
                    "x": 500,
                    "y": 20,
                    "note": 0
                  },
                  {
                    "name": "Clitellate worms",
                    "latin": "Clitellata",
                    "group": "Annelid clade",
                    "desc": "Segmented worms including earthworms and leeches.",
                    "children": [
                      {
                        "name": "Earthworm",
                        "latin": "Lumbricus terrestris",
                        "group": "Annelid · Earthworm",
                        "desc": "Soil-dwelling segmented worm.",
                        "leaf": true,
                        "x": 0,
                        "y": 24,
                        "note": 0
                      },
                      {
                        "name": "Leech",
                        "latin": "Hirudinida",
                        "group": "Annelid · Leech",
                        "desc": "Blood-feeding segmented worm.",
                        "leaf": true,
                        "x": 0,
                        "y": 25,
                        "note": 0
                      }
                    ],
                    "x": 400,
                    "y": 24,
                    "note": 0
                  }
                ],
                "x": 530,
                "y": 20,
                "note": 0
              }
            ],
            "x": 540,
            "y": 3,
            "note": 0
          },
          {
            "name": "Deuterostomia",
            "latin": "Deuterostomia",
            "group": "Clade",
            "desc": "Bilaterians that include echinoderms and chordates.",
            "children": [
              {
                "name": "Echinodermata",
                "latin": "Echinodermata",
                "group": "Phylum",
                "desc": "Marine deuterostomes with radial symmetry as adults.",
                "children": [
                  {
                    "name": "Starfish",
                    "latin": "Asteroidea",
                    "group": "Echinoderm · Asteroid",
                    "desc": "Marine echinoderms with arms and tube feet.",
                    "leaf": true,
                    "x": 0,
                    "y": 26,
                    "note": 0
                  },
                  {
                    "name": "Sea Urchin",
                    "latin": "Echinoidea",
                    "group": "Echinoderm · Echinoid",
                    "desc": "Spiny, often spherical echinoderms.",
                    "leaf": true,
                    "x": 0,
                    "y": 27,
                    "note": 0
                  }
                ],
                "x": 500,
                "y": 26,
                "note": 0
              },
              {
                "name": "Vertebrata",
                "latin": "Vertebrata",
                "group": "Subphylum · Chordate",
                "desc": "Chordates with a backbone or spinal column.",
                "children": [
                  {
                    "name": "Lamprey",
                    "latin": "Petromyzontiformes",
                    "group": "Vertebrate · Cyclostome",
                    "desc": "Eel-like jawless vertebrate.",
                    "leaf": true,
                    "x": 0,
                    "y": 28,
                    "note": 0
                  },
                  {
                    "name": "Gnathostomata",
                    "latin": "Gnathostomata",
                    "group": "Clade · Jawed vertebrates",
                    "desc": "Vertebrates with jaws.",
                    "children": [
                      {
                        "name": "Chondrichthyes",
                        "latin": "Chondrichthyes",
                        "group": "Class · Cartilaginous fishes",
                        "desc": "Jawed vertebrates with cartilaginous skeletons.",
                        "children": [
                          {
                            "name": "Shark",
                            "latin": "Selachii",
                            "group": "Cartilaginous fish · Shark",
                            "desc": "Cartilaginous fish with a streamlined body.",
                            "leaf": true,
                            "x": 0,
                            "y": 29,
                            "note": 0
                          },
                          {
                            "name": "Ray",
                            "latin": "Batoidea",
                            "group": "Cartilaginous fish · Ray",
                            "desc": "Flattened cartilaginous fish.",
                            "leaf": true,
                            "x": 0,
                            "y": 30,
                            "note": 0
                          }
                        ],
                        "x": 400,
                        "y": 29,
                        "note": 0
                      },
                      {
                        "name": "Osteichthyes",
                        "latin": "Osteichthyes",
                        "group": "Clade · Bony vertebrates",
                        "desc": "Bony vertebrates, including tetrapods.",
                        "children": [
                          {
                            "name": "Teleostei",
                            "latin": "Teleostei",
                            "group": "Clade · Ray-finned fishes",
                            "desc": "The largest group of ray-finned fishes.",
                            "children": [
                              {
                                "name": "Goldfish",
                                "latin": "Carassius auratus",
                                "group": "Ray-finned fish · Cypriniform",
                                "desc": "Domesticated freshwater fish.",
                                "leaf": true,
                                "x": 0,
                                "y": 31,
                                "note": 0
                              },
                              {
                                "name": "Euteleostei",
                                "latin": "Euteleostei",
                                "group": "Clade · Teleost fishes",
                                "desc": "A major teleost lineage containing salmon, cod, and tuna.",
                                "children": [
                                  {
                                    "name": "Salmon",
                                    "latin": "Salmo salar",
                                    "group": "Ray-finned fish · Salmoniform",
                                    "desc": "Anadromous fish that migrates to spawn.",
                                    "leaf": true,
                                    "x": 0,
                                    "y": 32,
                                    "note": 0
                                  },
                                  {
                                    "name": "Neoteleostei",
                                    "latin": "Neoteleostei",
                                    "group": "Clade · Teleost fishes",
                                    "desc": "A diverse teleost lineage containing cod and tuna.",
                                    "children": [
                                      {
                                        "name": "Cod",
                                        "latin": "Gadus morhua",
                                        "group": "Ray-finned fish · Gadiform",
                                        "desc": "Important commercial food fish.",
                                        "leaf": true,
                                        "x": 0,
                                        "y": 33,
                                        "note": 0
                                      },
                                      {
                                        "name": "Tuna",
                                        "latin": "Thunnus",
                                        "group": "Ray-finned fish · Scombrid",
                                        "desc": "Fast-swimming open-ocean fish.",
                                        "leaf": true,
                                        "x": 0,
                                        "y": 34,
                                        "note": 0
                                      }
                                    ],
                                    "x": 100,
                                    "y": 33,
                                    "note": 0
                                  }
                                ],
                                "x": 150,
                                "y": 32,
                                "note": 0
                              }
                            ],
                            "x": 200,
                            "y": 31,
                            "note": 0
                          },
                          {
                            "name": "Tetrapoda",
                            "latin": "Tetrapoda",
                            "group": "Clade · Four-limbed vertebrates",
                            "desc": "Sarcopterygian vertebrates with four limbs or their descendants.",
                            "children": [
                              {
                                "name": "Frogs & salamanders",
                                "latin": "Batrachia",
                                "group": "Amphibian clade",
                                "desc": "Amphibians comprising frogs and salamanders.",
                                "children": [
                                  {
                                    "name": "Frogs & toads",
                                    "latin": "Anura",
                                    "group": "Amphibian order",
                                    "desc": "Tailless amphibians adapted for jumping.",
                                    "children": [
                                      {
                                        "name": "Frog",
                                        "latin": "Anura",
                                        "group": "Amphibian · Anuran",
                                        "desc": "Tailless amphibian known for jumping.",
                                        "leaf": true,
                                        "x": 0,
                                        "y": 35,
                                        "note": 0
                                      },
                                      {
                                        "name": "Toad",
                                        "latin": "Bufonidae",
                                        "group": "Amphibian · Bufonid",
                                        "desc": "Dry-skinned amphibian, a type of frog.",
                                        "leaf": true,
                                        "x": 0,
                                        "y": 36,
                                        "note": 0
                                      }
                                    ],
                                    "x": 200,
                                    "y": 35,
                                    "note": 0
                                  },
                                  {
                                    "name": "Salamanders & newts",
                                    "latin": "Caudata",
                                    "group": "Amphibian order",
                                    "desc": "Tailed amphibians.",
                                    "children": [
                                      {
                                        "name": "Salamander",
                                        "latin": "Caudata",
                                        "group": "Amphibian · Urodelan",
                                        "desc": "Lizard-like amphibian with a long tail.",
                                        "leaf": true,
                                        "x": 0,
                                        "y": 37,
                                        "note": 0
                                      },
                                      {
                                        "name": "Newt",
                                        "latin": "Salamandridae",
                                        "group": "Amphibian · Salamandrid",
                                        "desc": "Small aquatic or terrestrial salamander.",
                                        "leaf": true,
                                        "x": 0,
                                        "y": 38,
                                        "note": 0
                                      }
                                    ],
                                    "x": 170,
                                    "y": 37,
                                    "note": 0
                                  }
                                ],
                                "x": 250,
                                "y": 35,
                                "note": 0
                              },
                              {
                                "name": "Amniota",
                                "latin": "Amniota",
                                "group": "Clade",
                                "desc": "Tetrapods whose embryos develop in an amniotic sac.",
                                "children": [
                                  {
                                    "name": "Mammalia",
                                    "latin": "Mammalia",
                                    "group": "Class · Synapsid",
                                    "desc": "Warm-blooded vertebrates with hair and milk-producing glands.",
                                    "children": [
                                      {
                                        "name": "Monotremata",
                                        "latin": "Monotremata",
                                        "group": "Mammal order",
                                        "desc": "Egg-laying mammals.",
                                        "children": [
                                          {
                                            "name": "Platypus",
                                            "latin": "Ornithorhynchus anatinus",
                                            "group": "Mammal · Monotreme",
                                            "desc": "Egg-laying mammal with a duck-like bill.",
                                            "leaf": true,
                                            "x": 0,
                                            "y": 39,
                                            "note": 0
                                          },
                                          {
                                            "name": "Echidna",
                                            "latin": "Tachyglossidae",
                                            "group": "Mammal · Monotreme",
                                            "desc": "Spiny egg-laying mammal.",
                                            "leaf": true,
                                            "x": 0,
                                            "y": 40,
                                            "note": 0
                                          }
                                        ],
                                        "x": 120,
                                        "y": 39,
                                        "note": 0
                                      },
                                      {
                                        "name": "Theria",
                                        "latin": "Theria",
                                        "group": "Mammal clade",
                                        "desc": "Live-bearing mammals, including marsupials and placentals.",
                                        "children": [
                                          {
                                            "name": "Marsupialia",
                                            "latin": "Marsupialia",
                                            "group": "Mammal infraclass",
                                            "desc": "Mammals whose young typically complete development in a pouch.",
                                            "children": [
                                              {
                                                "name": "Opossum",
                                                "latin": "Didelphis virginiana",
                                                "group": "Mammal · Marsupial",
                                                "desc": "The only marsupial found in North America.",
                                                "leaf": true,
                                                "x": 0,
                                                "y": 41,
                                                "note": 0
                                              },
                                              {
                                                "name": "Diprotodontia",
                                                "latin": "Diprotodontia",
                                                "group": "Marsupial order",
                                                "desc": "Marsupials including kangaroos and koalas.",
                                                "children": [
                                                  {
                                                    "name": "Kangaroo",
                                                    "latin": "Macropodidae",
                                                    "group": "Mammal · Marsupial",
                                                    "desc": "Large hopping marsupial native to Australia.",
                                                    "leaf": true,
                                                    "x": 0,
                                                    "y": 42,
                                                    "note": 0
                                                  },
                                                  {
                                                    "name": "Koala",
                                                    "latin": "Phascolarctos cinereus",
                                                    "group": "Mammal · Marsupial",
                                                    "desc": "Tree-dwelling marsupial that eats eucalyptus leaves.",
                                                    "leaf": true,
                                                    "x": 0,
                                                    "y": 43,
                                                    "note": 0
                                                  }
                                                ],
                                                "x": 50,
                                                "y": 42,
                                                "note": 0
                                              }
                                            ],
                                            "x": 160,
                                            "y": 41,
                                            "note": 0
                                          },
                                          {
                                            "name": "Placentalia",
                                            "latin": "Placentalia",
                                            "group": "Mammal clade",
                                            "desc": "Mammals whose young develop with a placenta.",
                                            "children": [
                                              {
                                                "name": "Elephant",
                                                "latin": "Elephantidae",
                                                "group": "Placental mammal · Afrothere",
                                                "desc": "The largest land animal, with a trunk and tusks.",
                                                "leaf": true,
                                                "x": 0,
                                                "y": 44,
                                                "note": 0
                                              },
                                              {
                                                "name": "Boreoeutheria",
                                                "latin": "Boreoeutheria",
                                                "group": "Placental mammal clade",
                                                "desc": "Placental mammals divided into fereuungulates and euarchontoglires.",
                                                "children": [
                                                  {
                                                    "name": "Fereuungulata",
                                                    "latin": "Fereuungulata",
                                                    "group": "Placental mammal clade",
                                                    "desc": "Laurasiatherian mammals including carnivores and hoofed mammals.",
                                                    "children": [
                                                      {
                                                        "name": "Carnivora",
                                                        "latin": "Carnivora",
                                                        "group": "Mammal order",
                                                        "desc": "Meat-eating mammal order including dogs, cats, bears, and big cats.",
                                                        "children": [
                                                          {
                                                            "name": "Caniformia",
                                                            "latin": "Caniformia",
                                                            "group": "Carnivoran suborder",
                                                            "desc": "Dog-like carnivorans.",
                                                            "children": [
                                                              {
                                                                "name": "Canidae",
                                                                "latin": "Canidae",
                                                                "group": "Carnivoran family",
                                                                "desc": "Dogs, wolves, foxes, and their relatives.",
                                                                "children": [
                                                                  {
                                                                    "name": "Dog",
                                                                    "latin": "Canis lupus familiaris",
                                                                    "group": "Mammal · Canid",
                                                                    "desc": "Domesticated descendant of the wolf.",
                                                                    "leaf": true,
                                                                    "x": 0,
                                                                    "y": 45,
                                                                    "note": 0
                                                                  },
                                                                  {
                                                                    "name": "Wolf",
                                                                    "latin": "Canis lupus",
                                                                    "group": "Mammal · Canid",
                                                                    "desc": "Wild canine and ancestor of the domestic dog.",
                                                                    "leaf": true,
                                                                    "x": 0,
                                                                    "y": 46,
                                                                    "note": 0
                                                                  }
                                                                ],
                                                                "x": 40,
                                                                "y": 45,
                                                                "note": 0
                                                              },
                                                              {
                                                                "name": "Bear",
                                                                "latin": "Ursidae",
                                                                "group": "Mammal · Bear",
                                                                "desc": "Large omnivorous mammals including grizzly and polar bears.",
                                                                "leaf": true,
                                                                "x": 0,
                                                                "y": 47,
                                                                "note": 0
                                                              }
                                                            ],
                                                            "x": 50,
                                                            "y": 45,
                                                            "note": 0
                                                          },
                                                          {
                                                            "name": "Felidae",
                                                            "latin": "Felidae",
                                                            "group": "Carnivoran family",
                                                            "desc": "Cats, including domestic cats and big cats.",
                                                            "children": [
                                                              {
                                                                "name": "Cat",
                                                                "latin": "Felis catus",
                                                                "group": "Mammal · Felid",
                                                                "desc": "Domesticated small carnivorous mammal.",
                                                                "leaf": true,
                                                                "x": 0,
                                                                "y": 48,
                                                                "note": 0
                                                              },
                                                              {
                                                                "name": "Panthera",
                                                                "latin": "Panthera",
                                                                "group": "Felid genus",
                                                                "desc": "Big cats including lions and tigers.",
                                                                "children": [
                                                                  {
                                                                    "name": "Lion",
                                                                    "latin": "Panthera leo",
                                                                    "group": "Mammal · Big cat",
                                                                    "desc": "The only truly social big cat, living in prides.",
                                                                    "leaf": true,
                                                                    "x": 0,
                                                                    "y": 49,
                                                                    "note": 0
                                                                  },
                                                                  {
                                                                    "name": "Tiger",
                                                                    "latin": "Panthera tigris",
                                                                    "group": "Mammal · Big cat",
                                                                    "desc": "The largest big cat, with distinctive striped coats.",
                                                                    "leaf": true,
                                                                    "x": 0,
                                                                    "y": 50,
                                                                    "note": 0
                                                                  }
                                                                ],
                                                                "x": 5,
                                                                "y": 49,
                                                                "note": 0
                                                              }
                                                            ],
                                                            "x": 50,
                                                            "y": 48,
                                                            "note": 0
                                                          }
                                                        ],
                                                        "x": 60,
                                                        "y": 45,
                                                        "note": 0
                                                      },
                                                      {
                                                        "name": "Euungulata",
                                                        "latin": "Euungulata",
                                                        "group": "Placental mammal clade",
                                                        "desc": "Hoofed mammals including perissodactyls and artiodactyls.",
                                                        "children": [
                                                          {
                                                            "name": "Perissodactyla",
                                                            "latin": "Perissodactyla",
                                                            "group": "Mammal order · Odd-toed ungulates",
                                                            "desc": "Odd-toed hoofed mammals.",
                                                            "children": [
                                                              {
                                                                "name": "Equidae",
                                                                "latin": "Equidae",
                                                                "group": "Mammal family · Horses",
                                                                "desc": "Horses, zebras, and donkeys.",
                                                                "children": [
                                                                  {
                                                                    "name": "Horse",
                                                                    "latin": "Equus ferus caballus",
                                                                    "group": "Mammal · Equid",
                                                                    "desc": "Domesticated odd-toed ungulate.",
                                                                    "leaf": true,
                                                                    "x": 0,
                                                                    "y": 51,
                                                                    "note": 0
                                                                  },
                                                                  {
                                                                    "name": "Zebra",
                                                                    "latin": "Equus quagga",
                                                                    "group": "Mammal · Equid",
                                                                    "desc": "African equine with distinctive stripes.",
                                                                    "leaf": true,
                                                                    "x": 0,
                                                                    "y": 52,
                                                                    "note": 0
                                                                  }
                                                                ],
                                                                "x": 10,
                                                                "y": 51,
                                                                "note": 0
                                                              },
                                                              {
                                                                "name": "Rhinoceros",
                                                                "latin": "Rhinocerotidae",
                                                                "group": "Mammal · Rhinoceros",
                                                                "desc": "Large gray herbivore with one or two horns.",
                                                                "leaf": true,
                                                                "x": 0,
                                                                "y": 53,
                                                                "note": 0
                                                              }
                                                            ],
                                                            "x": 50,
                                                            "y": 51,
                                                            "note": 0
                                                          },
                                                          {
                                                            "name": "Artiodactyla",
                                                            "latin": "Artiodactyla",
                                                            "group": "Mammal order · Even-toed ungulates",
                                                            "desc": "Even-toed hoofed mammals, including whales.",
                                                            "children": [
                                                              {
                                                                "name": "Camel",
                                                                "latin": "Camelus",
                                                                "group": "Mammal · Tylopod",
                                                                "desc": "Desert-adapted mammal known for its humps.",
                                                                "leaf": true,
                                                                "x": 0,
                                                                "y": 54,
                                                                "note": 0
                                                              },
                                                              {
                                                                "name": "Artiofabula",
                                                                "latin": "Artiofabula",
                                                                "group": "Artiodactyl clade",
                                                                "desc": "Artiodactyls including pigs, ruminants, hippos, and cetaceans.",
                                                                "children": [
                                                                  {
                                                                    "name": "Pig",
                                                                    "latin": "Sus scrofa domesticus",
                                                                    "group": "Mammal · Suine",
                                                                    "desc": "Highly intelligent domesticated omnivore.",
                                                                    "leaf": true,
                                                                    "x": 0,
                                                                    "y": 55,
                                                                    "note": 0
                                                                  },
                                                                  {
                                                                    "name": "Cetruminantia",
                                                                    "latin": "Cetruminantia",
                                                                    "group": "Artiodactyl clade",
                                                                    "desc": "Artiodactyls including ruminants and cetacean relatives.",
                                                                    "children": [
                                                                      {
                                                                        "name": "Pecora",
                                                                        "latin": "Pecora",
                                                                        "group": "Ruminant clade",
                                                                        "desc": "Horned or antlered ruminants.",
                                                                        "children": [
                                                                          {
                                                                            "name": "Deer",
                                                                            "latin": "Cervidae",
                                                                            "group": "Mammal · Cervid",
                                                                            "desc": "Antlered herbivorous mammals.",
                                                                            "leaf": true,
                                                                            "x": 0,
                                                                            "y": 56,
                                                                            "note": 0
                                                                          },
                                                                          {
                                                                            "name": "Giraffe",
                                                                            "latin": "Giraffa camelopardalis",
                                                                            "group": "Mammal · Giraffid",
                                                                            "desc": "The tallest land animal with a very long neck.",
                                                                            "leaf": true,
                                                                            "x": 0,
                                                                            "y": 57,
                                                                            "note": 0
                                                                          },
                                                                          {
                                                                            "name": "Cow",
                                                                            "latin": "Bos taurus",
                                                                            "group": "Mammal · Bovid",
                                                                            "desc": "Domesticated ruminant raised for milk and meat.",
                                                                            "leaf": true,
                                                                            "x": 0,
                                                                            "y": 58,
                                                                            "note": 0
                                                                          }
                                                                        ],
                                                                        "x": 30,
                                                                        "y": 56,
                                                                        "note": 0
                                                                      },
                                                                      {
                                                                        "name": "Cetancodonta",
                                                                        "latin": "Cetancodonta",
                                                                        "group": "Artiodactyl clade",
                                                                        "desc": "Hippos and cetaceans.",
                                                                        "children": [
                                                                          {
                                                                            "name": "Hippo",
                                                                            "latin": "Hippopotamus amphibius",
                                                                            "group": "Mammal · Hippopotamid",
                                                                            "desc": "Semi-aquatic herbivore native to sub-Saharan Africa.",
                                                                            "leaf": true,
                                                                            "x": 0,
                                                                            "y": 59,
                                                                            "note": 0
                                                                          },
                                                                          {
                                                                            "name": "Cetacea",
                                                                            "latin": "Cetacea",
                                                                            "group": "Mammal order · Whales and dolphins",
                                                                            "desc": "Fully aquatic even-toed ungulates.",
                                                                            "children": [
                                                                              {
                                                                                "name": "Whale",
                                                                                "latin": "Mysticeti",
                                                                                "group": "Mammal · Baleen whale",
                                                                                "desc": "Baleen whales include the largest animals on Earth.",
                                                                                "leaf": true,
                                                                                "x": 0,
                                                                                "y": 60,
                                                                                "note": 0
                                                                              },
                                                                              {
                                                                                "name": "Dolphin",
                                                                                "latin": "Delphinidae",
                                                                                "group": "Mammal · Toothed whale",
                                                                                "desc": "Highly intelligent, playful marine mammals.",
                                                                                "leaf": true,
                                                                                "x": 0,
                                                                                "y": 61,
                                                                                "note": 0
                                                                              }
                                                                            ],
                                                                            "x": 30,
                                                                            "y": 60,
                                                                            "note": 0
                                                                          }
                                                                        ],
                                                                        "x": 40,
                                                                        "y": 59,
                                                                        "note": 0
                                                                      }
                                                                    ],
                                                                    "x": 40,
                                                                    "y": 56,
                                                                    "note": 0
                                                                  }
                                                                ],
                                                                "x": 50,
                                                                "y": 55,
                                                                "note": 0
                                                              }
                                                            ],
                                                            "x": 60,
                                                            "y": 54,
                                                            "note": 0
                                                          }
                                                        ],
                                                        "x": 90,
                                                        "y": 51,
                                                        "note": 0
                                                      }
                                                    ],
                                                    "x": 100,
                                                    "y": 45,
                                                    "note": 0
                                                  },
                                                  {
                                                    "name": "Euarchontoglires",
                                                    "latin": "Euarchontoglires",
                                                    "group": "Placental mammal clade",
                                                    "desc": "Placental mammals including primates, rodents, and rabbits.",
                                                    "children": [
                                                      {
                                                        "name": "Monkeys & apes",
                                                        "latin": "Simiiformes",
                                                        "group": "Primate clade",
                                                        "desc": "New World monkeys and catarrhine primates including apes.",
                                                        "children": [
                                                          {
                                                            "name": "Monkey",
                                                            "latin": "Simiiformes",
                                                            "group": "Mammal · Primate",
                                                            "desc": "A diverse group of tailed and tailless primates.",
                                                            "leaf": true,
                                                            "x": 0,
                                                            "y": 62,
                                                            "note": 0
                                                          },
                                                          {
                                                            "name": "Hominidae",
                                                            "latin": "Hominidae",
                                                            "group": "Primate family · Great apes",
                                                            "desc": "Great apes including humans.",
                                                            "children": [
                                                              {
                                                                "name": "Gorilla",
                                                                "latin": "Gorilla gorilla",
                                                                "group": "Mammal · Great ape",
                                                                "desc": "The largest living primate, a gentle herbivorous great ape.",
                                                                "leaf": true,
                                                                "x": 0,
                                                                "alignX": 0,
                                                                "y": 63,
                                                                "note": 0
                                                              },
                                                              {
                                                                "name": "Hominini",
                                                                "latin": "Hominini",
                                                                "group": "Great ape tribe",
                                                                "desc": "Humans and chimpanzees.",
                                                                "children": [
                                                                  {
                                                                    "name": "Human",
                                                                    "latin": "Homo sapiens",
                                                                    "group": "Mammal · Primate",
                                                                    "desc": "Highly intelligent great ape and the only fully modern human species.",
                                                                    "leaf": true,
                                                                    "x": 0,
                                                                    "alignX": 0,
                                                                    "y": 64,
                                                                    "note": 0
                                                                  },
                                                                  {
                                                                    "name": "Chimpanzee",
                                                                    "latin": "Pan troglodytes",
                                                                    "group": "Mammal · Great ape",
                                                                    "desc": "Our closest living relative, known for tool use and complex social lives.",
                                                                    "leaf": true,
                                                                    "x": 0,
                                                                    "alignX": 0,
                                                                    "y": 65,
                                                                    "note": 0
                                                                  }
                                                                ],
                                                                "x": 6,
                                                                "y": 64,
                                                                "note": 0
                                                              }
                                                            ],
                                                            "x": 15,
                                                            "y": 63,
                                                            "note": 0
                                                          }
                                                        ],
                                                        "x": 40,
                                                        "y": 62,
                                                        "note": 0
                                                      },
                                                      {
                                                        "name": "Glires",
                                                        "latin": "Glires",
                                                        "group": "Placental mammal clade",
                                                        "desc": "Rodents and lagomorphs.",
                                                        "children": [
                                                          {
                                                            "name": "Sciurognath rodents",
                                                            "latin": "Sciurognathi",
                                                            "group": "Rodent clade",
                                                            "desc": "Rodents including squirrels, beavers, mice, and rats.",
                                                            "children": [
                                                              {
                                                                "name": "Squirrel",
                                                                "latin": "Sciuridae",
                                                                "group": "Rodent · Sciuromorph",
                                                                "desc": "Tree-dwelling rodent known for bushy tails.",
                                                                "leaf": true,
                                                                "x": 0,
                                                                "y": 66,
                                                                "note": 0
                                                              },
                                                              {
                                                                "name": "Beaver",
                                                                "latin": "Castor",
                                                                "group": "Rodent · Castorimorph",
                                                                "desc": "Large semi-aquatic rodent that builds dams.",
                                                                "leaf": true,
                                                                "x": 0,
                                                                "y": 67,
                                                                "note": 0
                                                              },
                                                              {
                                                                "name": "Mice & rats",
                                                                "latin": "Muridae",
                                                                "group": "Rodent family",
                                                                "desc": "Old World mice and rats.",
                                                                "children": [
                                                                  {
                                                                    "name": "Mouse",
                                                                    "latin": "Mus musculus",
                                                                    "group": "Rodent · Murid",
                                                                    "desc": "Small rodent widely used in scientific research.",
                                                                    "leaf": true,
                                                                    "x": 0,
                                                                    "y": 68,
                                                                    "note": 0
                                                                  },
                                                                  {
                                                                    "name": "Rat",
                                                                    "latin": "Rattus",
                                                                    "group": "Rodent · Murid",
                                                                    "desc": "Medium-sized rodent, highly adaptable.",
                                                                    "leaf": true,
                                                                    "x": 0,
                                                                    "y": 69,
                                                                    "note": 0
                                                                  }
                                                                ],
                                                                "x": 20,
                                                                "y": 68,
                                                                "note": 0
                                                              }
                                                            ],
                                                            "x": 60,
                                                            "y": 66,
                                                            "note": 0
                                                          },
                                                          {
                                                            "name": "Lagomorpha",
                                                            "latin": "Lagomorpha",
                                                            "group": "Mammal order",
                                                            "desc": "Rabbits, hares, and pikas.",
                                                            "children": [
                                                              {
                                                                "name": "Rabbit",
                                                                "latin": "Oryctolagus cuniculus",
                                                                "group": "Mammal · Lagomorph",
                                                                "desc": "Small herbivorous mammal with long ears.",
                                                                "leaf": true,
                                                                "x": 0,
                                                                "y": 70,
                                                                "note": 0
                                                              },
                                                              {
                                                                "name": "Hare",
                                                                "latin": "Lepus",
                                                                "group": "Mammal · Lagomorph",
                                                                "desc": "Fast-running relative of the rabbit.",
                                                                "leaf": true,
                                                                "x": 0,
                                                                "y": 71,
                                                                "note": 0
                                                              }
                                                            ],
                                                            "x": 40,
                                                            "y": 70,
                                                            "note": 0
                                                          }
                                                        ],
                                                        "x": 90,
                                                        "y": 66,
                                                        "note": 0
                                                      }
                                                    ],
                                                    "x": 100,
                                                    "y": 62,
                                                    "note": 0
                                                  }
                                                ],
                                                "x": 140,
                                                "y": 45,
                                                "note": 0
                                              }
                                            ],
                                            "x": 160,
                                            "y": 44,
                                            "note": 0
                                          }
                                        ],
                                        "x": 180,
                                        "y": 41,
                                        "note": 0
                                      }
                                    ],
                                    "x": 220,
                                    "y": 39,
                                    "note": 0
                                  },
                                  {
                                    "name": "Sauropsida",
                                    "latin": "Sauropsida",
                                    "group": "Clade · Reptiles and birds",
                                    "desc": "Amniotes including lizards, snakes, turtles, crocodilians, and birds.",
                                    "children": [
                                      {
                                        "name": "Squamata",
                                        "latin": "Squamata",
                                        "group": "Reptile order · Lizards and snakes",
                                        "desc": "Lizards and snakes.",
                                        "children": [
                                          {
                                            "name": "Iguania",
                                            "latin": "Iguania",
                                            "group": "Squamate clade",
                                            "desc": "Iguanas, chameleons, and their relatives.",
                                            "children": [
                                              {
                                                "name": "Iguana",
                                                "latin": "Iguana",
                                                "group": "Reptile · Iguana",
                                                "desc": "Herbivorous tropical lizard.",
                                                "leaf": true,
                                                "x": 0,
                                                "y": 72,
                                                "note": 0
                                              },
                                              {
                                                "name": "Chameleon",
                                                "latin": "Chamaeleonidae",
                                                "group": "Reptile · Chameleon",
                                                "desc": "Lizard known for color-changing and gripping tails.",
                                                "leaf": true,
                                                "x": 0,
                                                "y": 73,
                                                "note": 0
                                              }
                                            ],
                                            "x": 150,
                                            "y": 72,
                                            "note": 0
                                          },
                                          {
                                            "name": "Scleroglossa",
                                            "latin": "Scleroglossa",
                                            "group": "Squamate clade",
                                            "desc": "Squamates including geckos, monitor lizards, and snakes.",
                                            "children": [
                                              {
                                                "name": "Gecko",
                                                "latin": "Gekkota",
                                                "group": "Reptile · Gecko",
                                                "desc": "Small lizard often adapted to climbing.",
                                                "leaf": true,
                                                "x": 0,
                                                "y": 74,
                                                "note": 0
                                              },
                                              {
                                                "name": "Komodo Dragon",
                                                "latin": "Varanus komodoensis",
                                                "group": "Reptile · Monitor lizard",
                                                "desc": "The largest living lizard species.",
                                                "leaf": true,
                                                "x": 0,
                                                "y": 75,
                                                "note": 0
                                              },
                                              {
                                                "name": "Snakes",
                                                "latin": "Serpentes",
                                                "group": "Reptile suborder",
                                                "desc": "Limbless squamates.",
                                                "children": [
                                                  {
                                                    "name": "Python",
                                                    "latin": "Pythonidae",
                                                    "group": "Reptile · Python",
                                                    "desc": "Non-venomous constricting snake.",
                                                    "leaf": true,
                                                    "x": 0,
                                                    "y": 76,
                                                    "note": 0
                                                  },
                                                  {
                                                    "name": "Colubroidea",
                                                    "latin": "Colubroidea",
                                                    "group": "Snake clade",
                                                    "desc": "A large snake lineage including cobras and vipers.",
                                                    "children": [
                                                      {
                                                        "name": "Cobra",
                                                        "latin": "Naja",
                                                        "group": "Reptile · Elapid",
                                                        "desc": "Venomous snake known for its hood.",
                                                        "leaf": true,
                                                        "x": 0,
                                                        "y": 77,
                                                        "note": 0
                                                      },
                                                      {
                                                        "name": "Rattlesnake",
                                                        "latin": "Crotalus",
                                                        "group": "Reptile · Viper",
                                                        "desc": "Venomous pit viper with a rattle.",
                                                        "leaf": true,
                                                        "x": 0,
                                                        "y": 78,
                                                        "note": 0
                                                      }
                                                    ],
                                                    "x": 100,
                                                    "y": 77,
                                                    "note": 0
                                                  }
                                                ],
                                                "x": 150,
                                                "y": 76,
                                                "note": 0
                                              }
                                            ],
                                            "x": 150,
                                            "y": 74,
                                            "note": 0
                                          }
                                        ],
                                        "x": 200,
                                        "y": 72,
                                        "note": 0
                                      },
                                      {
                                        "name": "Archelosauria",
                                        "latin": "Archelosauria",
                                        "group": "Sauropsid clade",
                                        "desc": "Turtles, crocodilians, and birds.",
                                        "children": [
                                          {
                                            "name": "Testudines",
                                            "latin": "Testudines",
                                            "group": "Reptile order · Turtles",
                                            "desc": "Reptiles with a protective bony shell.",
                                            "children": [
                                              {
                                                "name": "Turtle",
                                                "latin": "Testudines",
                                                "group": "Reptile · Turtle",
                                                "desc": "Reptile with a protective bony shell.",
                                                "leaf": true,
                                                "x": 0,
                                                "y": 79,
                                                "note": 0
                                              },
                                              {
                                                "name": "Tortoise",
                                                "latin": "Testudinidae",
                                                "group": "Reptile · Tortoise",
                                                "desc": "Land-dwelling turtle with dome-shaped shell.",
                                                "leaf": true,
                                                "x": 0,
                                                "y": 80,
                                                "note": 0
                                              }
                                            ],
                                            "x": 220,
                                            "y": 79,
                                            "note": 0
                                          },
                                          {
                                            "name": "Archosauromorpha",
                                            "latin": "Archosauromorpha",
                                            "group": "Sauropsid clade",
                                            "desc": "Crocodilians and birds.",
                                            "children": [
                                              {
                                                "name": "Crocodylia",
                                                "latin": "Crocodylia",
                                                "group": "Reptile order · Crocodilians",
                                                "desc": "Semiaquatic predatory reptiles.",
                                                "children": [
                                                  {
                                                    "name": "Crocodile",
                                                    "latin": "Crocodylus",
                                                    "group": "Reptile · Crocodilian",
                                                    "desc": "Large semiaquatic predatory reptile.",
                                                    "leaf": true,
                                                    "x": 0,
                                                    "y": 81,
                                                    "note": 0
                                                  },
                                                  {
                                                    "name": "Alligator",
                                                    "latin": "Alligator",
                                                    "group": "Reptile · Crocodilian",
                                                    "desc": "Broad-snouted semiaquatic reptile.",
                                                    "leaf": true,
                                                    "x": 0,
                                                    "y": 82,
                                                    "note": 0
                                                  }
                                                ],
                                                "x": 200,
                                                "y": 81,
                                                "note": 0
                                              },
                                              {
                                                "name": "Dinosauria",
                                                "latin": "Dinosauria",
                                                "group": "Archosauromorph clade",
                                                "desc": "Archosauromorphs including birds and non-avian dinosaurs.",
                                                "children": [
                                                  {
                                                    "name": "Ornithischia",
                                                    "latin": "Ornithischia",
                                                    "group": "Dinosaur clade",
                                                    "desc": "Dinosaurs including stegosaurs, ankylosaurs, ceratopsians, and hadrosaurs.",
                                                    "children": [
                                                      {
                                                        "name": "Thyreophora",
                                                        "latin": "Thyreophora",
                                                        "group": "Ornithischian clade",
                                                        "desc": "Armored or plated ornithischians.",
                                                        "children": [
                                                          {
                                                            "name": "Stegosaurus",
                                                            "latin": "Stegosaurus stenops",
                                                            "group": "Dinosaur · Ornithischian",
                                                            "desc": "Plated ornithischian dinosaur.",
                                                            "leaf": true,
                                                            "x": 150,
                                                            "y": 83,
                                                            "note": 0
                                                          },
                                                          {
                                                            "name": "Ankylosaurus",
                                                            "latin": "Ankylosaurus magniventris",
                                                            "group": "Dinosaur · Ornithischian",
                                                            "desc": "Armored ornithischian dinosaur.",
                                                            "leaf": true,
                                                            "x": 66,
                                                            "y": 84,
                                                            "note": 0
                                                          }
                                                        ],
                                                        "x": 180,
                                                        "y": 83,
                                                        "note": 0
                                                      },
                                                      {
                                                        "name": "Cerapoda",
                                                        "latin": "Cerapoda",
                                                        "group": "Ornithischian clade",
                                                        "desc": "Ornithischians including ceratopsians and hadrosaurs.",
                                                        "children": [
                                                          {
                                                            "name": "Triceratops",
                                                            "latin": "Triceratops horridus",
                                                            "group": "Dinosaur · Ornithischian",
                                                            "desc": "Horned ceratopsian dinosaur.",
                                                            "leaf": true,
                                                            "x": 66,
                                                            "y": 85,
                                                            "note": 0
                                                          },
                                                          {
                                                            "name": "Parasaurolophus",
                                                            "latin": "Parasaurolophus walkeri",
                                                            "group": "Dinosaur · Ornithischian",
                                                            "desc": "Crested hadrosaur dinosaur.",
                                                            "leaf": true,
                                                            "x": 75,
                                                            "y": 86,
                                                            "note": 0
                                                          }
                                                        ],
                                                        "x": 180,
                                                        "y": 85,
                                                        "note": 0
                                                      }
                                                    ],
                                                    "x": 220,
                                                    "y": 83,
                                                    "note": 0
                                                  },
                                                  {
                                                    "name": "Saurischia",
                                                    "latin": "Saurischia",
                                                    "group": "Dinosaur clade",
                                                    "desc": "Dinosaurs including theropods and sauropodomorphs.",
                                                    "children": [
                                                      {
                                                        "name": "Sauropoda",
                                                        "latin": "Sauropoda",
                                                        "group": "Sauropodomorph clade",
                                                        "desc": "Large long-necked herbivorous dinosaurs.",
                                                        "children": [
                                                          {
                                                            "name": "Brachiosaurus",
                                                            "latin": "Brachiosaurus altithorax",
                                                            "group": "Dinosaur · Sauropod",
                                                            "desc": "Large long-necked sauropod.",
                                                            "leaf": true,
                                                            "x": 150,
                                                            "y": 87,
                                                            "note": 0
                                                          },
                                                          {
                                                            "name": "Diplodocus",
                                                            "latin": "Diplodocus carnegii",
                                                            "group": "Dinosaur · Sauropod",
                                                            "desc": "Long-necked sauropod with a whip-like tail.",
                                                            "leaf": true,
                                                            "x": 150,
                                                            "y": 88,
                                                            "note": 0
                                                          }
                                                        ],
                                                        "x": 180,
                                                        "y": 87,
                                                        "note": 0
                                                      },
                                                      {
                                                        "name": "Tetanurae",
                                                        "latin": "Tetanurae",
                                                        "group": "Theropod clade",
                                                        "desc": "Theropod dinosaurs including allosaurs and coelurosaurs.",
                                                        "children": [
                                                          {
                                                            "name": "Allosaurus",
                                                            "latin": "Allosaurus fragilis",
                                                            "group": "Dinosaur · Theropod",
                                                            "desc": "Large Jurassic predatory theropod.",
                                                            "leaf": true,
                                                            "x": 150,
                                                            "y": 89,
                                                            "note": 0
                                                          },
                                                          {
                                                            "name": "Coelurosauria",
                                                            "latin": "Coelurosauria",
                                                            "group": "Theropod clade",
                                                            "desc": "Theropods including tyrannosaurs and paravians.",
                                                            "children": [
                                                              {
                                                                "name": "T. rex",
                                                                "latin": "Tyrannosaurus rex",
                                                                "group": "Dinosaur · Theropod",
                                                                "desc": "Famous Cretaceous tyrannosaur.",
                                                                "leaf": true,
                                                                "x": 66,
                                                                "y": 90,
                                                                "note": 0
                                                              },
                                                              {
                                                                "name": "Paraves",
                                                                "latin": "Paraves",
                                                                "group": "Theropod clade",
                                                                "desc": "Dromaeosaurs, birds, and their relatives.",
                                                                "children": [
                                                                  {
                                                                    "name": "Velociraptor",
                                                                    "latin": "Velociraptor mongoli",
                                                                    "group": "Dinosaur · Theropod",
                                                                    "desc": "Feathered dromaeosaurid theropod.",
                                                                    "leaf": true,
                                                                    "x": 75,
                                                                    "y": 91,
                                                                    "note": 0
                                                                  },
                                                                  {
                                                                    "name": "Aves",
                                                                    "latin": "Aves",
                                                                    "group": "Class · Birds",
                                                                    "desc": "Warm-blooded vertebrates with feathers and wings.",
                                                                    "children": [
                                                                      {
                                                                        "name": "Paleognathae",
                                                                        "latin": "Paleognathae",
                                                                        "group": "Bird clade · Ratites and kin",
                                                                        "desc": "Flightless or weakly flying paleognath birds.",
                                                                        "children": [
                                                                          {
                                                                            "name": "Ostrich",
                                                                            "latin": "Struthio camelus",
                                                                            "group": "Bird · Ratite",
                                                                            "desc": "The world's largest and fastest bird.",
                                                                            "leaf": true,
                                                                            "x": 0,
                                                                            "y": 92,
                                                                            "note": 0
                                                                          },
                                                                          {
                                                                            "name": "Emu",
                                                                            "latin": "Dromaius novaehollandiae",
                                                                            "group": "Bird · Ratite",
                                                                            "desc": "Large flightless bird native to Australia.",
                                                                            "leaf": true,
                                                                            "x": 0,
                                                                            "y": 93,
                                                                            "note": 0
                                                                          },
                                                                          {
                                                                            "name": "Kiwi",
                                                                            "latin": "Apteryx",
                                                                            "group": "Bird · Ratite",
                                                                            "desc": "Small flightless bird native to New Zealand.",
                                                                            "leaf": true,
                                                                            "x": 0,
                                                                            "y": 94,
                                                                            "note": 0
                                                                          }
                                                                        ],
                                                                        "x": 100,
                                                                        "y": 92,
                                                                        "note": 0
                                                                      },
                                                                      {
                                                                        "name": "Neognathae",
                                                                        "latin": "Neognathae",
                                                                        "group": "Bird clade",
                                                                        "desc": "All living birds except paleognaths.",
                                                                        "children": [
                                                                          {
                                                                            "name": "Galloanserae",
                                                                            "latin": "Galloanserae",
                                                                            "group": "Neognath bird clade",
                                                                            "desc": "Game fowl and waterfowl.",
                                                                            "children": [
                                                                              {
                                                                                "name": "Galliformes",
                                                                                "latin": "Galliformes",
                                                                                "group": "Bird order · Game fowl",
                                                                                "desc": "Heavy-bodied ground-feeding birds.",
                                                                                "children": [
                                                                                  {
                                                                                    "name": "Chicken",
                                                                                    "latin": "Gallus gallus domesticus",
                                                                                    "group": "Bird · Galliform",
                                                                                    "desc": "Domesticated fowl raised for eggs and meat.",
                                                                                    "leaf": true,
                                                                                    "x": 0,
                                                                                    "y": 95,
                                                                                    "note": 0
                                                                                  },
                                                                                  {
                                                                                    "name": "Turkey",
                                                                                    "latin": "Meleagris gallopavo",
                                                                                    "group": "Bird · Galliform",
                                                                                    "desc": "Large domesticated bird native to North America.",
                                                                                    "leaf": true,
                                                                                    "x": 0,
                                                                                    "y": 96,
                                                                                    "note": 0
                                                                                  }
                                                                                ],
                                                                                "x": 50,
                                                                                "y": 95,
                                                                                "note": 0
                                                                              },
                                                                              {
                                                                                "name": "Anseriformes",
                                                                                "latin": "Anseriformes",
                                                                                "group": "Bird order · Waterfowl",
                                                                                "desc": "Ducks, geese, and swans.",
                                                                                "children": [
                                                                                  {
                                                                                    "name": "Duck",
                                                                                    "latin": "Anatidae",
                                                                                    "group": "Bird · Anseriform",
                                                                                    "desc": "Waterfowl with webbed feet.",
                                                                                    "leaf": true,
                                                                                    "x": 0,
                                                                                    "y": 97,
                                                                                    "note": 0
                                                                                  },
                                                                                  {
                                                                                    "name": "Swan",
                                                                                    "latin": "Cygnus",
                                                                                    "group": "Bird · Anseriform",
                                                                                    "desc": "Large elegant waterbird.",
                                                                                    "leaf": true,
                                                                                    "x": 0,
                                                                                    "y": 98,
                                                                                    "note": 0
                                                                                  }
                                                                                ],
                                                                                "x": 50,
                                                                                "y": 97,
                                                                                "note": 0
                                                                              }
                                                                            ],
                                                                            "x": 80,
                                                                            "y": 95,
                                                                            "note": 0
                                                                          },
                                                                          {
                                                                            "name": "Neoaves",
                                                                            "latin": "Neoaves",
                                                                            "group": "Neognath bird clade",
                                                                            "desc": "The largest neognath bird clade.",
                                                                            "children": [
                                                                              {
                                                                                "name": "Flamingo",
                                                                                "latin": "Phoenicopterus",
                                                                                "group": "Neoavian · Columbean",
                                                                                "desc": "Pink wading bird known for its long legs.",
                                                                                "leaf": true,
                                                                                "x": 0,
                                                                                "y": 99,
                                                                                "note": 0
                                                                              },
                                                                              {
                                                                                "name": "Passerea",
                                                                                "latin": "Passerea",
                                                                                "group": "Neoavian clade",
                                                                                "desc": "Neoaves including penguins, parrots, raptors, and perching birds.",
                                                                                "children": [
                                                                                  {
                                                                                    "name": "Penguin",
                                                                                    "latin": "Spheniscidae",
                                                                                    "group": "Neoavian · Penguin",
                                                                                    "desc": "Flightless seabird adapted for swimming.",
                                                                                    "leaf": true,
                                                                                    "x": 0,
                                                                                    "y": 100,
                                                                                    "note": 0
                                                                                  },
                                                                                  {
                                                                                    "name": "Australaves",
                                                                                    "latin": "Australaves",
                                                                                    "group": "Passerea clade",
                                                                                    "desc": "Passerea birds including raptors, parrots, and perching birds.",
                                                                                    "children": [
                                                                                      {
                                                                                        "name": "Accipitrimorphae",
                                                                                        "latin": "Accipitrimorphae",
                                                                                        "group": "Australave clade · Raptors and owls",
                                                                                        "desc": "Hawks, eagles, owls, and their relatives.",
                                                                                        "children": [
                                                                                          {
                                                                                            "name": "Owl",
                                                                                            "latin": "Strigiformes",
                                                                                            "group": "Bird · Owl",
                                                                                            "desc": "Nocturnal bird of prey with forward-facing eyes.",
                                                                                            "leaf": true,
                                                                                            "x": 0,
                                                                                            "y": 101,
                                                                                            "note": 0
                                                                                          },
                                                                                          {
                                                                                            "name": "Accipitridae",
                                                                                            "latin": "Accipitridae",
                                                                                            "group": "Bird family · Hawks and eagles",
                                                                                            "desc": "Diurnal birds of prey.",
                                                                                            "children": [
                                                                                              {
                                                                                                "name": "Eagle",
                                                                                                "latin": "Accipitridae",
                                                                                                "group": "Bird · Raptor",
                                                                                                "desc": "Large powerful bird of prey.",
                                                                                                "leaf": true,
                                                                                                "x": 0,
                                                                                                "y": 102,
                                                                                                "note": 0
                                                                                              },
                                                                                              {
                                                                                                "name": "Hawk",
                                                                                                "latin": "Accipitridae",
                                                                                                "group": "Bird · Raptor",
                                                                                                "desc": "Medium-sized bird of prey.",
                                                                                                "leaf": true,
                                                                                                "x": 0,
                                                                                                "y": 103,
                                                                                                "note": 0
                                                                                              }
                                                                                            ],
                                                                                            "x": 20,
                                                                                            "y": 102,
                                                                                            "note": 0
                                                                                          }
                                                                                        ],
                                                                                        "x": 50,
                                                                                        "y": 101,
                                                                                        "note": 0
                                                                                      },
                                                                                      {
                                                                                        "name": "Psittacopasserae",
                                                                                        "latin": "Psittacopasserae",
                                                                                        "group": "Australave clade",
                                                                                        "desc": "Parrots and perching birds.",
                                                                                        "children": [
                                                                                          {
                                                                                            "name": "Psittaciformes",
                                                                                            "latin": "Psittaciformes",
                                                                                            "group": "Bird order · Parrots",
                                                                                            "desc": "Parrots and cockatoos.",
                                                                                            "children": [
                                                                                              {
                                                                                                "name": "Cockatoo",
                                                                                                "latin": "Cacatuidae",
                                                                                                "group": "Bird · Cockatoo",
                                                                                                "desc": "Parrot with a movable crest.",
                                                                                                "leaf": true,
                                                                                                "x": 0,
                                                                                                "y": 104,
                                                                                                "note": 0
                                                                                              },
                                                                                              {
                                                                                                "name": "Psittacidae",
                                                                                                "latin": "Psittacidae",
                                                                                                "group": "Bird family · True parrots",
                                                                                                "desc": "True parrots including macaws.",
                                                                                                "children": [
                                                                                                  {
                                                                                                    "name": "Parrot",
                                                                                                    "latin": "Psittaciformes",
                                                                                                    "group": "Bird · Parrot",
                                                                                                    "desc": "Colorful bird known for mimicking speech.",
                                                                                                    "leaf": true,
                                                                                                    "x": 0,
                                                                                                    "y": 105,
                                                                                                    "note": 0
                                                                                                  },
                                                                                                  {
                                                                                                    "name": "Macaw",
                                                                                                    "latin": "Ara",
                                                                                                    "group": "Bird · Macaw",
                                                                                                    "desc": "Large, vividly colored parrot.",
                                                                                                    "leaf": true,
                                                                                                    "x": 0,
                                                                                                    "y": 106,
                                                                                                    "note": 0
                                                                                                  }
                                                                                                ],
                                                                                                "x": 20,
                                                                                                "y": 105,
                                                                                                "note": 0
                                                                                              }
                                                                                            ],
                                                                                            "x": 30,
                                                                                            "y": 104,
                                                                                            "note": 0
                                                                                          },
                                                                                          {
                                                                                            "name": "Passeriformes",
                                                                                            "latin": "Passeriformes",
                                                                                            "group": "Bird order · Perching birds",
                                                                                            "desc": "Perching birds and songbirds.",
                                                                                            "children": [
                                                                                              {
                                                                                                "name": "Corvidae",
                                                                                                "latin": "Corvidae",
                                                                                                "group": "Bird family · Crows and jays",
                                                                                                "desc": "Highly intelligent perching birds.",
                                                                                                "children": [
                                                                                                  {
                                                                                                    "name": "Crow",
                                                                                                    "latin": "Corvus",
                                                                                                    "group": "Bird · Corvid",
                                                                                                    "desc": "Highly intelligent black bird.",
                                                                                                    "leaf": true,
                                                                                                    "x": 0,
                                                                                                    "y": 107,
                                                                                                    "note": 0
                                                                                                  },
                                                                                                  {
                                                                                                    "name": "Blue Jay",
                                                                                                    "latin": "Cyanocitta cristata",
                                                                                                    "group": "Bird · Corvid",
                                                                                                    "desc": "Colorful, noisy North American bird.",
                                                                                                    "leaf": true,
                                                                                                    "x": 0,
                                                                                                    "y": 108,
                                                                                                    "note": 0
                                                                                                  }
                                                                                                ],
                                                                                                "x": 20,
                                                                                                "y": 107,
                                                                                                "note": 0
                                                                                              },
                                                                                              {
                                                                                                "name": "Passerida",
                                                                                                "latin": "Passerida",
                                                                                                "group": "Passerine clade",
                                                                                                "desc": "A large passerine lineage including sparrows and robins.",
                                                                                                "children": [
                                                                                                  {
                                                                                                    "name": "Sparrow",
                                                                                                    "latin": "Passer domesticus",
                                                                                                    "group": "Bird · Passerine",
                                                                                                    "desc": "Small, common bird found worldwide.",
                                                                                                    "leaf": true,
                                                                                                    "x": 0,
                                                                                                    "y": 109,
                                                                                                    "note": 0
                                                                                                  },
                                                                                                  {
                                                                                                    "name": "Robin",
                                                                                                    "latin": "Erithacus rubecula",
                                                                                                    "group": "Bird · Passerine",
                                                                                                    "desc": "Familiar bird with a red breast.",
                                                                                                    "leaf": true,
                                                                                                    "x": 0,
                                                                                                    "y": 110,
                                                                                                    "note": 0
                                                                                                  }
                                                                                                ],
                                                                                                "x": 30,
                                                                                                "y": 109,
                                                                                                "note": 0
                                                                                              }
                                                                                            ],
                                                                                            "x": 40,
                                                                                            "y": 107,
                                                                                            "note": 0
                                                                                          }
                                                                                        ],
                                                                                        "x": 50,
                                                                                        "y": 104,
                                                                                        "note": 0
                                                                                      }
                                                                                    ],
                                                                                    "x": 60,
                                                                                    "y": 101,
                                                                                    "note": 0
                                                                                  }
                                                                                ],
                                                                                "x": 70,
                                                                                "y": 100,
                                                                                "note": 0
                                                                              }
                                                                            ],
                                                                            "x": 80,
                                                                            "y": 99,
                                                                            "note": 0
                                                                          }
                                                                        ],
                                                                        "x": 88,
                                                                        "y": 95,
                                                                        "note": 1
                                                                      }
                                                                    ],
                                                                    "x": 100,
                                                                    "y": 92,
                                                                    "note": 1
                                                                  }
                                                                ],
                                                                "x": 140,
                                                                "y": 91,
                                                                "note": 0
                                                              }
                                                            ],
                                                            "x": 160,
                                                            "y": 90,
                                                            "note": 0
                                                          }
                                                        ],
                                                        "x": 180,
                                                        "y": 89,
                                                        "note": 0
                                                      }
                                                    ],
                                                    "x": 220,
                                                    "y": 87,
                                                    "note": 0
                                                  }
                                                ],
                                                "x": 230,
                                                "y": 83,
                                                "note": 0
                                              }
                                            ],
                                            "x": 240,
                                            "y": 81,
                                            "note": 0
                                          }
                                        ],
                                        "x": 250,
                                        "y": 79,
                                        "note": 0
                                      }
                                    ],
                                    "x": 300,
                                    "y": 72,
                                    "note": 0
                                  }
                                ],
                                "x": 320,
                                "y": 39,
                                "note": 0
                              }
                            ],
                            "x": 370,
                            "y": 35,
                            "note": 0
                          }
                        ],
                        "x": 420,
                        "y": 31,
                        "note": 0
                      }
                    ],
                    "x": 450,
                    "y": 29,
                    "note": 0
                  }
                ],
                "x": 520,
                "y": 28,
                "note": 0
              }
            ],
            "x": 540,
            "y": 26,
            "note": 0
          }
        ],
        "x": 560,
        "y": 3,
        "note": 0
      }
    ],
    "x": 600,
    "y": 1,
    "note": 0
  }
];
