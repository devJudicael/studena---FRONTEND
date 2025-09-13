// Données statiques pour la démonstration

export interface Student {
  id: string;
  name: string;
  subjects: string[];
  availability: string[];
  classes: string[];
}

export interface Teacher {
  id: string;
  name: string;
  subjects: string[];
  availability: string[];
  classes: string[];
}

export interface Match {
  teacher: Teacher;
  score: number;
  details: {
    subj: string[];
    days: string[];
    classes: string[];
  };
}

// Fonction pour générer un ID unique
export const uid = (): string => {
  return Math.random().toString(36).substring(2, 15);
};

// Fonction pour générer un avatar aléatoire
export const avatar = (seed: string): string => {
  const images = [
    "https://images.unsplash.com/photo-1635151227785-429f420c6b9d",
    "https://images.unsplash.com/photo-1642615835477-d303d7dc9ee9",
    "https://images.unsplash.com/photo-1621619856624-42fd193a0661",
  ];
  const index = seed.charCodeAt(0) % images.length;
  return `${images[index]}?w=1080&q=80`;
};

// Données de démonstration pour les étudiants
export const demoStudents: Student[] = [
  {
    id: "s1",
    name: "Emma Martin",
    subjects: ["Mathématiques", "Physique"],
    availability: ["lundi", "mercredi", "vendredi"],
    classes: ["Terminale", "Première"],
  },
  {
    id: "s2",
    name: "Lucas Dubois",
    subjects: ["Français", "Histoire"],
    availability: ["mardi", "jeudi"],
    classes: ["Seconde", "Première"],
  },
  {
    id: "s3",
    name: "Chloé Bernard",
    subjects: ["Anglais", "Espagnol"],
    availability: ["lundi", "mardi", "mercredi"],
    classes: ["Terminale"],
  },
  {
    id: "s4",
    name: "Thomas Petit",
    subjects: ["SVT", "Chimie"],
    availability: ["jeudi", "vendredi"],
    classes: ["Seconde"],
  },
  {
    id: "s5",
    name: "Léa Moreau",
    subjects: ["Mathématiques", "Informatique"],
    availability: ["mercredi", "samedi"],
    classes: ["Terminale", "Première"],
  },
];

// Données de démonstration pour les enseignants
export const demoTeachers: Teacher[] = [
  {
    id: "t1",
    name: "Sophie Leroy",
    subjects: ["Mathématiques", "Physique"],
    availability: ["lundi", "mercredi"],
    classes: ["Terminale", "Première"],
  },
  {
    id: "t2",
    name: "Marc Dupont",
    subjects: ["Français", "Philosophie"],
    availability: ["mardi", "jeudi", "vendredi"],
    classes: ["Seconde", "Première"],
  },
  {
    id: "t3",
    name: "Julie Roux",
    subjects: ["Anglais", "Espagnol", "Allemand"],
    availability: ["lundi", "mardi", "mercredi"],
    classes: ["Terminale", "Seconde"],
  },
  {
    id: "t4",
    name: "Antoine Girard",
    subjects: ["SVT", "Chimie"],
    availability: ["jeudi", "vendredi", "samedi"],
    classes: ["Seconde"],
  },
  {
    id: "t5",
    name: "Nathalie Blanc",
    subjects: ["Mathématiques", "Informatique"],
    availability: ["mercredi", "samedi"],
    classes: ["Terminale", "Première", "Seconde"],
  },
];

// Fonction pour calculer les correspondances entre un étudiant et les enseignants
export const computeMatches = (
  student: Student,
  teachers: Teacher[]
): Match[] => {
  return teachers
    .map((teacher) => {
      // Matières en commun
      const commonSubjects = student.subjects.filter((s) =>
        teacher.subjects.includes(s)
      );

      // Jours de disponibilité en commun
      const commonDays = student.availability.filter((d) =>
        teacher.availability.includes(d)
      );

      // Classes en commun
      const commonClasses = student.classes.filter((c) =>
        teacher.classes.includes(c)
      );

      // Calcul du score
      const score =
        commonSubjects.length * 3 + // 3 points par matière en commun
        commonDays.length * 2 + // 2 points par jour de disponibilité en commun
        (commonClasses.length > 0 ? 1 : 0); // 1 point si au moins une classe correspond

      return {
        teacher,
        score,
        details: {
          subj: commonSubjects,
          days: commonDays,
          classes: commonClasses,
        },
      };
    })
    .sort((a, b) => b.score - a.score); // Tri par score décroissant
};
