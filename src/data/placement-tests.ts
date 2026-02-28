
export interface Option {
    id: string;
    text: string;
}

export interface Question {
    id: number;
    text: string;
    options: Option[];
    correctAnswer: string;
}

export interface TestSection {
    id: string;
    title: string;
    instruction?: string;
    readingText?: string;
    questions: Question[];
}

export interface PlacementTest {
    language: 'english' | 'french';
    sections: TestSection[];
}

export const englishTest: PlacementTest = {
    language: 'english',
    sections: [
        {
            id: 'grammar',
            title: 'Grammar',
            instruction: 'Choose the correct answer to complete the sentence.',
            questions: [
                {
                    id: 1,
                    text: 'She ___ to school every day.',
                    options: [
                        { id: 'A', text: 'go' },
                        { id: 'B', text: 'goes' },
                        { id: 'C', text: 'going' },
                        { id: 'D', text: 'gone' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 2,
                    text: 'They have lived here ___ 2018.',
                    options: [
                        { id: 'A', text: 'since' },
                        { id: 'B', text: 'for' },
                        { id: 'C', text: 'from' },
                        { id: 'D', text: 'in' }
                    ],
                    correctAnswer: 'A'
                },
                {
                    id: 3,
                    text: 'If I ___ rich, I would travel the world.',
                    options: [
                        { id: 'A', text: 'am' },
                        { id: 'B', text: 'was' },
                        { id: 'C', text: 'were' },
                        { id: 'D', text: 'be' }
                    ],
                    correctAnswer: 'C'
                },
                {
                    id: 4,
                    text: 'He speaks ___ than his brother.',
                    options: [
                        { id: 'A', text: 'good' },
                        { id: 'B', text: 'better' },
                        { id: 'C', text: 'best' },
                        { id: 'D', text: 'well' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 5,
                    text: 'I didn’t have ___ time.',
                    options: [
                        { id: 'A', text: 'many' },
                        { id: 'B', text: 'much' },
                        { id: 'C', text: 'few' },
                        { id: 'D', text: 'lot' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 6,
                    text: 'She’s the ___ student in the class.',
                    options: [
                        { id: 'A', text: 'smarter' },
                        { id: 'B', text: 'smartest' },
                        { id: 'C', text: 'smart' },
                        { id: 'D', text: 'more smart' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 7,
                    text: 'I’m looking forward to ___ you.',
                    options: [
                        { id: 'A', text: 'see' },
                        { id: 'B', text: 'seeing' },
                        { id: 'C', text: 'saw' },
                        { id: 'D', text: 'seen' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 8,
                    text: 'The meeting was canceled ___ the rain.',
                    options: [
                        { id: 'A', text: 'because' },
                        { id: 'B', text: 'because of' },
                        { id: 'C', text: 'due' },
                        { id: 'D', text: 'from' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 9,
                    text: 'This is the book ___ I told you about.',
                    options: [
                        { id: 'A', text: 'who' },
                        { id: 'B', text: 'which' },
                        { id: 'C', text: 'where' },
                        { id: 'D', text: 'whose' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 10,
                    text: 'By next year, I ___ here for five years.',
                    options: [
                        { id: 'A', text: 'will work' },
                        { id: 'B', text: 'will have worked' },
                        { id: 'C', text: 'worked' },
                        { id: 'D', text: 'am working' }
                    ],
                    correctAnswer: 'B'
                }
            ]
        },
        {
            id: 'vocabulary',
            title: 'Vocabulary',
            instruction: 'Choose the correct meaning or word.',
            questions: [
                {
                    id: 11,
                    text: '“Rapid” means:',
                    options: [
                        { id: 'A', text: 'Slow' },
                        { id: 'B', text: 'Fast' },
                        { id: 'C', text: 'Soft' },
                        { id: 'D', text: 'Late' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 12,
                    text: 'Opposite of “Increase”:',
                    options: [
                        { id: 'A', text: 'Expand' },
                        { id: 'B', text: 'Grow' },
                        { id: 'C', text: 'Decrease' },
                        { id: 'D', text: 'Multiply' }
                    ],
                    correctAnswer: 'C'
                },
                {
                    id: 13,
                    text: '“Reliable” means:',
                    options: [
                        { id: 'A', text: 'Trustworthy' },
                        { id: 'B', text: 'Weak' },
                        { id: 'C', text: 'Loud' },
                        { id: 'D', text: 'Small' }
                    ],
                    correctAnswer: 'A'
                },
                {
                    id: 14,
                    text: 'She made a ___ decision.',
                    options: [
                        { id: 'A', text: 'quick' },
                        { id: 'B', text: 'quietly' },
                        { id: 'C', text: 'quickest' },
                        { id: 'D', text: 'quickness' }
                    ],
                    correctAnswer: 'A'
                },
                {
                    id: 15,
                    text: '“Achievement” relates to:',
                    options: [
                        { id: 'A', text: 'Failure' },
                        { id: 'B', text: 'Success' },
                        { id: 'C', text: 'Fear' },
                        { id: 'D', text: 'Silence' }
                    ],
                    correctAnswer: 'B'
                }
            ]
        },
        {
            id: 'reading',
            title: 'Reading Comprehension',
            instruction: 'Read the text and answer the questions.',
            readingText: 'Learning a new language opens doors to new cultures, careers, and friendships. It allows people to communicate beyond borders.',
            questions: [
                {
                    id: 16,
                    text: 'What does learning a language open?',
                    options: [
                        { id: 'A', text: 'Windows' },
                        { id: 'B', text: 'Doors' },
                        { id: 'C', text: 'Roads' },
                        { id: 'D', text: 'Books' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 17,
                    text: 'What areas improve?',
                    options: [
                        { id: 'A', text: 'Culture & Careers' },
                        { id: 'B', text: 'Weather' },
                        { id: 'C', text: 'Sports' },
                        { id: 'D', text: 'Cooking' }
                    ],
                    correctAnswer: 'A'
                }
            ]
        }
    ]
};

export const frenchTest: PlacementTest = {
    language: 'french',
    sections: [
        {
            id: 'grammar',
            title: 'Grammaire',
            instruction: 'Choisissez la bonne réponse.',
            questions: [
                {
                    id: 1,
                    text: 'Je ___ étudiant.',
                    options: [
                        { id: 'A', text: 'suis' },
                        { id: 'B', text: 'es' },
                        { id: 'C', text: 'est' },
                        { id: 'D', text: 'être' }
                    ],
                    correctAnswer: 'A'
                },
                {
                    id: 2,
                    text: 'Nous ___ au cinéma hier.',
                    options: [
                        { id: 'A', text: 'allons' },
                        { id: 'B', text: 'sommes allés' },
                        { id: 'C', text: 'irions' },
                        { id: 'D', text: 'allons aller' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 3,
                    text: 'Elle parle ___ que moi.',
                    options: [
                        { id: 'A', text: 'mieux' },
                        { id: 'B', text: 'meilleur' },
                        { id: 'C', text: 'bien' },
                        { id: 'D', text: 'plus bien' }
                    ],
                    correctAnswer: 'A'
                },
                {
                    id: 4,
                    text: 'Si j’___ riche, je voyagerais.',
                    options: [
                        { id: 'A', text: 'suis' },
                        { id: 'B', text: 'étais' },
                        { id: 'C', text: 'serai' },
                        { id: 'D', text: 'être' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 5,
                    text: 'Il y a ___ personnes ici.',
                    options: [
                        { id: 'A', text: 'beaucoup de' },
                        { id: 'B', text: 'beaucoup' },
                        { id: 'C', text: 'très' },
                        { id: 'D', text: 'nombreux' }
                    ],
                    correctAnswer: 'A'
                },
                {
                    id: 6,
                    text: 'C’est la maison ___ j’habite.',
                    options: [
                        { id: 'A', text: 'que' },
                        { id: 'B', text: 'où' },
                        { id: 'C', text: 'dont' },
                        { id: 'D', text: 'qui' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 7,
                    text: 'Je veux ___ apprendre le français.',
                    options: [
                        { id: 'A', text: 'à' },
                        { id: 'B', text: 'de' },
                        { id: 'C', text: 'pour' },
                        { id: 'D', text: 'Ø' }
                    ],
                    correctAnswer: 'D'
                },
                {
                    id: 8,
                    text: 'Nous avons besoin ___ aide.',
                    options: [
                        { id: 'A', text: 'de' },
                        { id: 'B', text: 'à' },
                        { id: 'C', text: 'en' },
                        { id: 'D', text: 'pour' }
                    ],
                    correctAnswer: 'A'
                },
                {
                    id: 9,
                    text: 'Il faut que tu ___ prêt.',
                    options: [
                        { id: 'A', text: 'es' },
                        { id: 'B', text: 'sois' },
                        { id: 'C', text: 'étais' },
                        { id: 'D', text: 'être' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 10,
                    text: 'Quand j’étais petit, je ___ au football.',
                    options: [
                        { id: 'A', text: 'joue' },
                        { id: 'B', text: 'jouais' },
                        { id: 'C', text: 'jouerai' },
                        { id: 'D', text: 'joué' }
                    ],
                    correctAnswer: 'B'
                }
            ]
        },
        {
            id: 'vocabulary',
            title: 'Vocabulaire',
            instruction: 'Choisissez le bon mot.',
            questions: [
                {
                    id: 11,
                    text: 'Synonyme de “Rapide”',
                    options: [
                        { id: 'A', text: 'Lent' },
                        { id: 'B', text: 'Vite' },
                        { id: 'C', text: 'Faible' },
                        { id: 'D', text: 'Petit' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 12,
                    text: 'Antonyme de “Commencer”',
                    options: [
                        { id: 'A', text: 'Finir' },
                        { id: 'B', text: 'Lancer' },
                        { id: 'C', text: 'Débuter' },
                        { id: 'D', text: 'Avancer' }
                    ],
                    correctAnswer: 'A'
                },
                {
                    id: 13,
                    text: '“Fiable” signifie:',
                    options: [
                        { id: 'A', text: 'Dangereux' },
                        { id: 'B', text: 'Sûr' },
                        { id: 'C', text: 'Bruyant' },
                        { id: 'D', text: 'Vide' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 14,
                    text: 'Elle a pris une ___ décision.',
                    options: [
                        { id: 'A', text: 'rapide' },
                        { id: 'B', text: 'rapidement' },
                        { id: 'C', text: 'rapidité' },
                        { id: 'D', text: 'rapides' }
                    ],
                    correctAnswer: 'A'
                },
                {
                    id: 15,
                    text: '“Réussite” correspond à:',
                    options: [
                        { id: 'A', text: 'Échec' },
                        { id: 'B', text: 'Succès' },
                        { id: 'C', text: 'Peur' },
                        { id: 'D', text: 'Silence' }
                    ],
                    correctAnswer: 'B'
                }
            ]
        },
        {
            id: 'reading',
            title: 'Compréhension Écrite',
            instruction: 'Lisez le texte et répondez aux questions.',
            readingText: 'Apprendre une langue étrangère permet de découvrir de nouvelles cultures et d’améliorer ses opportunités professionnelles.',
            questions: [
                {
                    id: 16,
                    text: 'Apprendre une langue permet de découvrir quoi ?',
                    options: [
                        { id: 'A', text: 'Des sports' },
                        { id: 'B', text: 'Des cultures' },
                        { id: 'C', text: 'Des jeux' },
                        { id: 'D', text: 'Des villes' }
                    ],
                    correctAnswer: 'B'
                },
                {
                    id: 17,
                    text: 'Quel domaine peut s’améliorer ?',
                    options: [
                        { id: 'A', text: 'La météo' },
                        { id: 'B', text: 'Les opportunités professionnelles' },
                        { id: 'C', text: 'La cuisine' },
                        { id: 'D', text: 'Le sommeil' }
                    ],
                    correctAnswer: 'B'
                }
            ]
        }
    ]
};
