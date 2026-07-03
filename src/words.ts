export type Card = {
  de: string;
  en: string;
  article?: "der" | "die" | "das";
  category: string;
};

export const cards: Card[] = [
  { de: "der Bahnhof", en: "the train station", article: "der", category: "unterwegs" },
  { de: "die Fahrkarte", en: "the ticket", article: "die", category: "unterwegs" },
  { de: "der Koffer", en: "the suitcase", article: "der", category: "unterwegs" },
  { de: "die Ankunft", en: "the arrival", article: "die", category: "unterwegs" },
  { de: "die Abfahrt", en: "the departure", article: "die", category: "unterwegs" },
  { de: "der Umweg", en: "the detour", article: "der", category: "unterwegs" },
  { de: "das Gleis", en: "the platform", article: "das", category: "unterwegs" },

  { de: "das Brot", en: "the bread", article: "das", category: "kueche" },
  { de: "die Zwiebel", en: "the onion", article: "die", category: "kueche" },
  { de: "der Herd", en: "the stove", article: "der", category: "kueche" },
  { de: "die Pfanne", en: "the frying pan", article: "die", category: "kueche" },
  { de: "der Kuehlschrank", en: "the fridge", article: "der", category: "kueche" },
  { de: "die Gabel", en: "the fork", article: "die", category: "kueche" },
  { de: "das Gewuerz", en: "the spice", article: "das", category: "kueche" },

  { de: "die Baustelle", en: "the construction site", article: "die", category: "stadt" },
  { de: "der Bürgersteig", en: "the sidewalk", article: "der", category: "stadt" },
  { de: "die Ampel", en: "the traffic light", article: "die", category: "stadt" },
  { de: "der Briefkasten", en: "the mailbox", article: "der", category: "stadt" },
  { de: "das Rathaus", en: "the town hall", article: "das", category: "stadt" },
  { de: "die Fußgängerzone", en: "the pedestrian zone", article: "die", category: "stadt" },

  { de: "der Feierabend", en: "the end of the workday", article: "der", category: "alltag" },
  { de: "die Gewohnheit", en: "the habit", article: "die", category: "alltag" },
  { de: "der Zufall", en: "the coincidence", article: "der", category: "alltag" },
  { de: "die Ausrede", en: "the excuse", article: "die", category: "alltag" },
  { de: "der Termin", en: "the appointment", article: "der", category: "alltag" },
  { de: "die Verspätung", en: "the delay", article: "die", category: "alltag" },
  { de: "das Missverständnis", en: "the misunderstanding", article: "das", category: "alltag" },

  { de: "verschlafen", en: "to oversleep", category: "verben" },
  { de: "aufräumen", en: "to tidy up", category: "verben" },
  { de: "sich beeilen", en: "to hurry", category: "verben" },
  { de: "vermissen", en: "to miss (someone)", category: "verben" },
  { de: "aushalten", en: "to endure", category: "verben" },
  { de: "nachdenken", en: "to reflect, think over", category: "verben" },
];
