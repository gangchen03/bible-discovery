export interface BibleEvent {
  id: string;
  title: string;
  date: string;
  year: number; // Negative for BC
  location: { lat: number; lng: number; name: string };
  description: string;
  significance: string;
  people: string[];
  type: 'Old Testament' | 'New Testament';
  book: string;
}

export const bibleEvents: BibleEvent[] = [
  // Pentateuch
  {
    id: 'creation',
    title: "Creation & Eden",
    date: "~4000 BC",
    year: -4000,
    location: { lat: 31.0, lng: 47.0, name: "Eden (Traditional)" },
    description: "God creates the heavens and the earth and places man in the Garden of Eden.",
    significance: "The beginning of all history and God's relationship with humanity.",
    people: ["Adam", "Eve"],
    type: 'Old Testament',
    book: "Genesis"
  },
  {
    id: 'exodus-sea',
    title: "Crossing the Red Sea",
    date: "~1446 BC",
    year: -1446,
    location: { lat: 29.55, lng: 32.36, name: "Red Sea" },
    description: "Israel escapes Egypt by passing through the parted waters.",
    significance: "God's deliverance of His people from slavery.",
    people: ["Moses"],
    type: 'Old Testament',
    book: "Exodus"
  },
  {
    id: 'leviticus-tabernacle',
    title: "Tabernacle Worship",
    date: "~1445 BC",
    year: -1445,
    location: { lat: 28.5, lng: 34.0, name: "Mt. Sinai" },
    description: "Establishment of the laws of offerings and priesthood.",
    significance: "God dwelling among His people; foreshadows Christ's sacrifice.",
    people: ["Aaron"],
    type: 'Old Testament',
    book: "Leviticus"
  },
  {
    id: 'numbers-spies',
    title: "Spies Sent to Canaan",
    date: "~1444 BC",
    year: -1444,
    location: { lat: 30.8, lng: 34.4, name: "Kadesh Barnea" },
    description: "12 spies explore the Promised Land; 10 bring a bad report.",
    significance: "Israel's lack of faith leads to 40 years of wandering.",
    people: ["Joshua", "Caleb"],
    type: 'Old Testament',
    book: "Numbers"
  },
  {
    id: 'deuteronomy-covenant',
    title: "Renewal of Covenant",
    date: "~1406 BC",
    year: -1406,
    location: { lat: 31.8, lng: 35.7, name: "Moab / Mt. Nebo" },
    description: "Moses gives his final sermons and dies overlooking the land.",
    significance: "Reiteration of the Law for the new generation.",
    people: ["Moses"],
    type: 'Old Testament',
    book: "Deuteronomy"
  },
  // History
  {
    id: 'joshua-jericho',
    title: "Fall of Jericho",
    date: "~1406 BC",
    year: -1406,
    location: { lat: 31.85, lng: 35.44, name: "Jericho" },
    description: "The walls of Jericho fall after Israel marches around them.",
    significance: "First major victory in the conquest of Canaan.",
    people: ["Joshua", "Rahab"],
    type: 'Old Testament',
    book: "Joshua"
  },
  {
    id: 'judges-gideon',
    title: "Gideon's Victory",
    date: "~1162 BC",
    year: -1162,
    location: { lat: 32.55, lng: 35.35, name: "Spring of Harod" },
    description: "Gideon defeats the Midianites with only 300 men.",
    significance: "God delivers through weakness, not strength.",
    people: ["Gideon"],
    type: 'Old Testament',
    book: "Judges"
  },
  {
    id: 'ruth-boaz',
    title: "Ruth Meets Boaz",
    date: "~1100 BC",
    year: -1100,
    location: { lat: 31.70, lng: 35.20, name: "Bethlehem" },
    description: "Ruth gleans in the fields of Boaz.",
    significance: "A story of redemption and the lineage of David (and Jesus).",
    people: ["Ruth", "Boaz"],
    type: 'Old Testament',
    book: "Ruth"
  },
  {
    id: '1samuel-david',
    title: "David Anointed King",
    date: "~1025 BC",
    year: -1025,
    location: { lat: 31.70, lng: 35.20, name: "Bethlehem" },
    description: "Samuel anoints the young shepherd David.",
    significance: "God looks at the heart, not the outward appearance.",
    people: ["David", "Samuel"],
    type: 'Old Testament',
    book: "1 Samuel"
  },
  {
    id: '2samuel-jerusalem',
    title: "Capital at Jerusalem",
    date: "~1003 BC",
    year: -1003,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "David captures Jerusalem and makes it his capital.",
    significance: "Establishment of the City of David, central to biblical history.",
    people: ["David"],
    type: 'Old Testament',
    book: "2 Samuel"
  },
  {
    id: '1kings-temple',
    title: "Solomon's Temple",
    date: "~966 BC",
    year: -966,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "Solomon builds the First Temple.",
    significance: "A permanent house for God's name.",
    people: ["Solomon"],
    type: 'Old Testament',
    book: "1 Kings"
  },
  {
    id: '2kings-exile',
    title: "Fall of Jerusalem",
    date: "586 BC",
    year: -586,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "Babylon destroys the Temple and exiles the people.",
    significance: "Judgment for idolatry; end of the monarchy.",
    people: ["Zedekiah", "Nebuchadnezzar"],
    type: 'Old Testament',
    book: "2 Kings"
  },
  {
    id: '1chron-ark',
    title: "Ark Brought to Jerusalem",
    date: "~1000 BC",
    year: -1000,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "David brings the Ark of the Covenant to the city.",
    significance: "Restoring true worship.",
    people: ["David"],
    type: 'Old Testament',
    book: "1 Chronicles"
  },
  {
    id: '2chron-revival',
    title: "Hezekiah's Revival",
    date: "~715 BC",
    year: -715,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "Hezekiah cleanses the temple and restores Passover.",
    significance: "A great spiritual renewal.",
    people: ["Hezekiah"],
    type: 'Old Testament',
    book: "2 Chronicles"
  },
  {
    id: 'ezra-return',
    title: "Return from Exile",
    date: "538 BC",
    year: -538,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "Zerubbabel leads the first group of exiles back.",
    significance: "Fulfillment of prophecy; rebuilding begins.",
    people: ["Zerubbabel", "Ezra"],
    type: 'Old Testament',
    book: "Ezra"
  },
  {
    id: 'nehemiah-wall',
    title: "Rebuilding the Wall",
    date: "445 BC",
    year: -445,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "Nehemiah leads the effort to rebuild Jerusalem's walls.",
    significance: "Restoration of the city's security and identity.",
    people: ["Nehemiah"],
    type: 'Old Testament',
    book: "Nehemiah"
  },
  {
    id: 'esther-queen',
    title: "Esther Becomes Queen",
    date: "~479 BC",
    year: -479,
    location: { lat: 32.19, lng: 48.25, name: "Susa (Persia)" },
    description: "Esther is chosen as queen of Persia.",
    significance: "Providential placement to save her people.",
    people: ["Esther", "Xerxes"],
    type: 'Old Testament',
    book: "Esther"
  },
  // Wisdom
  {
    id: 'job-suffering',
    title: "Job's Trials",
    date: "~2000 BC",
    year: -2000,
    location: { lat: 32.0, lng: 37.0, name: "Land of Uz" }, // Approximate
    description: "Job suffers great loss but remains faithful.",
    significance: "Addressing the problem of suffering and God's sovereignty.",
    people: ["Job"],
    type: 'Old Testament',
    book: "Job"
  },
  {
    id: 'psalms-david',
    title: "Songs of Zion",
    date: "~1000 BC",
    year: -1000,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "Composition of many Psalms for worship.",
    significance: "The prayer book of the Bible.",
    people: ["David"],
    type: 'Old Testament',
    book: "Psalms"
  },
  {
    id: 'proverbs-wisdom',
    title: "Solomon's Wisdom",
    date: "~950 BC",
    year: -950,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "Collection of wise sayings.",
    significance: "Practical wisdom for daily living.",
    people: ["Solomon"],
    type: 'Old Testament',
    book: "Proverbs"
  },
  {
    id: 'ecclesiastes-meaning',
    title: "Search for Meaning",
    date: "~935 BC",
    year: -935,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "The Preacher reflects on the vanity of life without God.",
    significance: "The conclusion: Fear God and keep His commandments.",
    people: ["Solomon"],
    type: 'Old Testament',
    book: "Ecclesiastes"
  },
  {
    id: 'song-love',
    title: "Royal Wedding Song",
    date: "~960 BC",
    year: -960,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "Celebration of love and marriage.",
    significance: "God's design for love; allegory of Christ and the Church.",
    people: ["Solomon"],
    type: 'Old Testament',
    book: "Song of Solomon"
  },
  // Major Prophets
  {
    id: 'isaiah-vision',
    title: "Isaiah's Call",
    date: "~740 BC",
    year: -740,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "Isaiah sees the Lord high and lifted up.",
    significance: "Call to prophetic ministry; prophecies of the Messiah.",
    people: ["Isaiah"],
    type: 'Old Testament',
    book: "Isaiah"
  },
  {
    id: 'jeremiah-call',
    title: "Weeping Prophet",
    date: "~627 BC",
    year: -627,
    location: { lat: 31.81, lng: 35.25, name: "Anathoth" },
    description: "Jeremiah is called to prophesy judgment.",
    significance: "Warning of the coming exile.",
    people: ["Jeremiah"],
    type: 'Old Testament',
    book: "Jeremiah"
  },
  {
    id: 'lamentations-fall',
    title: "Mourning Zion",
    date: "586 BC",
    year: -586,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "Lament over the destruction of Jerusalem.",
    significance: "Expression of grief and hope in God's faithfulness.",
    people: ["Jeremiah"],
    type: 'Old Testament',
    book: "Lamentations"
  },
  {
    id: 'ezekiel-vision',
    title: "Vision of Dry Bones",
    date: "~570 BC",
    year: -570,
    location: { lat: 32.5, lng: 44.4, name: "Babylon" },
    description: "Ezekiel prophesies life to dry bones.",
    significance: "Promise of Israel's restoration.",
    people: ["Ezekiel"],
    type: 'Old Testament',
    book: "Ezekiel"
  },
  {
    id: 'daniel-lions',
    title: "Daniel in Lions' Den",
    date: "~539 BC",
    year: -539,
    location: { lat: 32.5, lng: 44.4, name: "Babylon" },
    description: "Daniel is protected from lions.",
    significance: "God's sovereignty over nations and protection of His faithful.",
    people: ["Daniel"],
    type: 'Old Testament',
    book: "Daniel"
  },
  // Minor Prophets (Selected)
  {
    id: 'hosea-marriage',
    title: "Hosea's Marriage",
    date: "~750 BC",
    year: -750,
    location: { lat: 32.2, lng: 35.2, name: "Samaria" },
    description: "Hosea marries Gomer as a sign.",
    significance: "Illustrates God's faithful love to unfaithful Israel.",
    people: ["Hosea"],
    type: 'Old Testament',
    book: "Hosea"
  },
  {
    id: 'joel-locusts',
    title: "Locust Plague",
    date: "~835 BC",
    year: -835,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "Prophecy following a locust plague.",
    significance: "The Day of the Lord and promise of the Spirit.",
    people: ["Joel"],
    type: 'Old Testament',
    book: "Joel"
  },
  {
    id: 'amos-justice',
    title: "Amos at Bethel",
    date: "~760 BC",
    year: -760,
    location: { lat: 31.93, lng: 35.23, name: "Bethel" },
    description: "Amos condemns social injustice.",
    significance: "Call for justice and righteousness.",
    people: ["Amos"],
    type: 'Old Testament',
    book: "Amos"
  },
  {
    id: 'jonah-fish',
    title: "Jonah and the Fish",
    date: "~770 BC",
    year: -770,
    location: { lat: 32.5, lng: 34.5, name: "Mediterranean Sea" },
    description: "Jonah is swallowed by a great fish.",
    significance: "God's mercy extends to the Gentiles (Nineveh).",
    people: ["Jonah"],
    type: 'Old Testament',
    book: "Jonah"
  },
  {
    id: 'micah-bethlehem',
    title: "Prophecy of Messiah",
    date: "~735 BC",
    year: -735,
    location: { lat: 31.6, lng: 34.9, name: "Moresheth" },
    description: "Micah predicts Messiah's birth in Bethlehem.",
    significance: "Specific prophecy of Jesus' birthplace.",
    people: ["Micah"],
    type: 'Old Testament',
    book: "Micah"
  },
  // New Testament - Gospels
  {
    id: 'matthew-sermon',
    title: "Sermon on the Mount",
    date: "~28 AD",
    year: 28,
    location: { lat: 32.88, lng: 35.55, name: "Mount of Beatitudes" },
    description: "Jesus teaches the Beatitudes and Kingdom ethics.",
    significance: "Core teaching of Jesus on righteous living.",
    people: ["Jesus"],
    type: 'New Testament',
    book: "Matthew"
  },
  {
    id: 'mark-baptism',
    title: "Baptism of Jesus",
    date: "~26 AD",
    year: 26,
    location: { lat: 31.84, lng: 35.55, name: "Jordan River" },
    description: "John baptizes Jesus; Spirit descends.",
    significance: "Beginning of Jesus' public ministry.",
    people: ["Jesus", "John the Baptist"],
    type: 'New Testament',
    book: "Mark"
  },
  {
    id: 'luke-birth',
    title: "Birth in Bethlehem",
    date: "~4 BC",
    year: -4,
    location: { lat: 31.70, lng: 35.20, name: "Bethlehem" },
    description: "Jesus is born in a manger.",
    significance: "The Incarnation of the Son of God.",
    people: ["Jesus", "Mary", "Joseph"],
    type: 'New Testament',
    book: "Luke"
  },
  {
    id: 'john-cana',
    title: "Wedding at Cana",
    date: "~27 AD",
    year: 27,
    location: { lat: 32.74, lng: 35.33, name: "Cana" },
    description: "Jesus turns water into wine.",
    significance: "First miracle; revealing His glory.",
    people: ["Jesus", "Mary"],
    type: 'New Testament',
    book: "John"
  },
  // History
  {
    id: 'acts-pentecost',
    title: "Pentecost",
    date: "30 AD",
    year: 30,
    location: { lat: 31.77, lng: 35.23, name: "Jerusalem" },
    description: "Holy Spirit descends on the apostles.",
    significance: "Birth of the Church.",
    people: ["Peter", "Apostles"],
    type: 'New Testament',
    book: "Acts"
  },
  // Epistles (Selected Locations)
  {
    id: 'romans-letter',
    title: "Writing to Romans",
    date: "~57 AD",
    year: 57,
    location: { lat: 37.94, lng: 22.93, name: "Corinth" },
    description: "Paul writes his magnum opus to the church in Rome.",
    significance: "Detailed explanation of the Gospel.",
    people: ["Paul"],
    type: 'New Testament',
    book: "Romans"
  },
  {
    id: '1cor-letter',
    title: "Letter to Corinth",
    date: "~55 AD",
    year: 55,
    location: { lat: 37.94, lng: 27.34, name: "Ephesus" },
    description: "Paul addresses issues in the Corinthian church.",
    significance: "Instructions on church unity and conduct.",
    people: ["Paul"],
    type: 'New Testament',
    book: "1 Corinthians"
  },
  {
    id: 'galatians-letter',
    title: "Letter to Galatians",
    date: "~49 AD",
    year: 49,
    location: { lat: 36.20, lng: 36.16, name: "Antioch (Syria)" },
    description: "Paul defends justification by faith.",
    significance: "Freedom from the law; fruit of the Spirit.",
    people: ["Paul"],
    type: 'New Testament',
    book: "Galatians"
  },
  {
    id: 'ephesians-letter',
    title: "Prison Epistle",
    date: "~60 AD",
    year: 60,
    location: { lat: 41.90, lng: 12.49, name: "Rome" },
    description: "Paul writes to Ephesus from prison.",
    significance: "The Church as the Body of Christ.",
    people: ["Paul"],
    type: 'New Testament',
    book: "Ephesians"
  },
  {
    id: 'revelation-patmos',
    title: "Vision on Patmos",
    date: "~95 AD",
    year: 95,
    location: { lat: 37.32, lng: 26.54, name: "Patmos" },
    description: "John receives the Revelation of Jesus Christ.",
    significance: "Prophecy of the end times and new creation.",
    people: ["John"],
    type: 'New Testament',
    book: "Revelation"
  }
];
