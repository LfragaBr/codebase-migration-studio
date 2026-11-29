// Line-art reinterpretations of the supplied society emblems.
// currentColor keeps every stroke in sync with the site's gold in both themes.
const marks = {
  ucp: <>
    <text x="60" y="51" textAnchor="middle" className="font-sans" fontSize="38" fontWeight="600" strokeWidth="1.4">UCP</text>
    <path d="M12 67Q36 61 60 78Q84 61 108 67L108 87Q82 82 60 94Q38 82 12 87Z M60 78V94 M19 73Q39 70 54 82 M66 82Q81 70 101 73" />
  </>,
  upa: <>
    <path d="M15 47Q31 18 72 16Q46 26 44 42Q64 28 101 19Q90 32 93 42Q72 56 29 60L16 69L21 57Z M29 54Q65 50 87 41 M38 45Q29 35 44 28" />
    <path d="M18 78V91Q18 104 32 99L39 91V76 M39 91V101 M49 109V79Q70 72 72 87Q74 102 49 98 M49 85Q62 79 64 88Q65 93 49 91 M103 77L99 101 M99 81Q80 73 80 91Q80 108 99 91" />
  </>,
  ump: <>
    <path d="M60 40L68 62L92 62L74 77L81 100L60 86L39 100L46 77L28 62L52 62Z" />
    <path d="M55 41C40 32 54 22 57 10C55 25 71 21 65 37C78 32 68 23 72 19C75 29 88 36 68 44 M59 40C52 34 65 31 61 24" />
    <path d="M50 46H70L68 53H52Z M55 53L59 110L63 107L65 53 M55 98L65 94" />
    <text x="60" y="79" textAnchor="middle" className="font-display" fontSize="14" fill="currentColor" stroke="none">UMP</text>
  </>,
  saf: <>
    <path d="M60 9Q25 17 12 94Q35 109 60 113Q85 109 108 94Q95 17 60 9Z M60 15Q31 23 18 91Q37 104 60 108Q83 104 102 91Q89 23 60 15Z" />
    <path d="M58 78V60 M58 72L45 61 M58 66L72 56 M58 77L73 69 M58 68L50 51 M48 77C28 75 34 59 39 54C35 46 46 41 46 35C49 42 56 43 53 51C63 45 57 37 62 29C63 39 76 43 70 51C81 46 78 39 78 39C91 55 87 71 72 78 M42 71C34 62 45 58 43 51 M69 74C80 67 71 62 76 54 M58 58C51 52 59 50 59 43" />
    <text x="60" y="96" textAnchor="middle" className="font-display" fontSize="18" fill="currentColor" stroke="none">SAF</text>
  </>,
  uph: <>
    <path d="M10 60Q48 15 86 52L108 28Q119 60 108 92L86 68Q48 105 10 60Z M17 60Q48 24 81 57 M17 60Q48 96 81 63 M91 59L105 42Q110 60 105 78L91 63" />
    <text x="51" y="67" textAnchor="middle" className="font-display" fontSize="25" fill="currentColor" stroke="none">UPH</text>
  </>,
};

export function SocietyEmblem({ slug, name, className = "" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label={`Emblema da ${name}`}
      className={`block h-full w-full text-gold ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {marks[slug]}
    </svg>
  );
}