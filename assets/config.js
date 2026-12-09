/* ------------------------------------------------------------------
   SETTINGS — edit this file when stations or the repository change.
   ------------------------------------------------------------------ */
window.NCL_CONFIG = {
  /* Headings */
  unitName: "CHITTOOR DISTRICT POLICE",
  appTitle: "NEW CRIMINAL LAWS - 60 & 90 DAYS CASES",
  fromDate: "01-07-2024",            // shown in the abstract title
  yearFromDate: "01-01-2026",        // reports 11 & 12: abstract of cases with FIR date from this day
  credit: "Designed & Developed by IT Core Team, Chittoor. All rights reserved to spchittoor",

  /* Web app URL of the Google Apps Script (ends with /exec).
     Paste it between the quotes after deploying Code.gs. */
  apiUrl: "https://script.google.com/macros/s/AKfycbyJkZ971SIaLn60VL6qooWwfWINcZNa2q3KXZ9q1vhG7l9nbKTMvQzFe1311X_4MVAt/exec",

  /* Sub-divisions and their police stations, in the order they appear
     in the abstract (same as the SD sheet of the Excel workbook). */
  subDivisions: [
    { code: "CTR", title: "CHITTOOR - SUB DIVISION", totalLabel: "CHITTOOR SD TOTAL",
      stations: ["Chittoor I Town UPS", "Chittoor II Town UPS", "Chittoor Taluk PS",
                 "G.D.Nellore UPS", "Gudipala", "Irala", "Kallur", "Kanipakam",
                 "Narsingarayanipet(N.R.Pet)", "Penumur", "Puthalapattu UPS",
                 "Rompicherla", "Thavanampalle", "Yadamari"] },
    { code: "KPM", title: "KUPPAM SUB DIVISION", totalLabel: "KUPPAM SD TOTAL",
      stations: ["Gudipalli", "Kuppam UPS", "Rallabudugur", "Ramakuppam"] },
    { code: "PLMR", title: "PALAMANER SUB DIVISION", totalLabel: "PALAMANER SD TOTAL",
      stations: ["Baireddypalle", "Bangarupalem UPS", "Gangavaram UPS",
                 "Palamaner UPS", "Panjani", "V.Kota UPS"] },
    { code: "NGR", title: "NAGARI SUB DIVISION", totalLabel: "NAGARI SD TOTAL",
      stations: ["K. Nagar", "Nagari UPS", "Nindra", "Palasamudram", "S.R.Puram",
                 "Vedurukuppam", "Vijayapuram"] },
    { code: "OTHERS", title: "OTHERS", totalLabel: "OTHERS TOTAL",
      stations: ["CCS Chittoor UPS", "Chittoor Traffic UPS", "Mahila UPS, Chittoor"] }
  ],

  /* Rows of these stations are removed while importing (same as the macro). */
  excludeStations: ["Punganur UPS", "Sodam", "Somala", "Chowdepalli"]
};
