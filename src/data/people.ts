export interface Person {
  id: string;
  name: string;
  title: string;
  lineage: string;
  lifeEvents: string[];
  faith: string;
  inspiringActs: string;
  description: string;
}

export const biblePeople: Record<string, Person> = {
  "Noah": {
    id: "noah",
    name: "Noah",
    title: "Preacher of Righteousness",
    lineage: "Son of Lamech, 10th generation from Adam.",
    lifeEvents: [
      "Built the Ark according to God's specific instructions.",
      "Survived the Great Flood with his family.",
      "Built an altar to the Lord after the flood.",
      "Received the rainbow covenant."
    ],
    faith: "Noah found favor in the eyes of the Lord. He believed God's warning about things not yet seen and acted in reverent fear to save his family.",
    inspiringActs: "Persevered in building the Ark for 120 years amidst a corrupt generation.",
    description: "A righteous man, blameless among the people of his time, and he walked faithfully with God."
  },
  "Abraham": {
    id: "abraham",
    name: "Abraham",
    title: "Father of Many Nations",
    lineage: "Son of Terah, descendant of Shem. Husband of Sarah.",
    lifeEvents: [
      "Called to leave Ur for Canaan.",
      "Received God's covenant of land and descendants.",
      "Interceded for Sodom.",
      "Willingness to sacrifice Isaac."
    ],
    faith: "Abraham believed the Lord, and he credited it to him as righteousness. He is the father of all who believe.",
    inspiringActs: "Left his home and comfort zone to follow God's call to an unknown land.",
    description: "The patriarch of the Israelite nation and a model of obedience and trust in God."
  },
  "Moses": {
    id: "moses",
    name: "Moses",
    title: "The Lawgiver",
    lineage: "Levite, son of Amram and Jochebed. Brother to Aaron and Miriam.",
    lifeEvents: [
      "Rescued from the Nile and raised in Pharaoh's palace.",
      "Encountered God at the burning bush.",
      "Led the Exodus out of Egypt.",
      "Received the Ten Commandments on Mt. Sinai."
    ],
    faith: "By faith Moses refused to be known as the son of Pharaoh's daughter, choosing to be mistreated along with the people of God.",
    inspiringActs: "Interceded for Israel when God threatened to destroy them; spoke with God face to face.",
    description: "The greatest prophet of the Old Testament, who led Israel to the brink of the Promised Land."
  },
  "Jesus": {
    id: "jesus",
    name: "Jesus",
    title: "Son of God, Messiah",
    lineage: "Son of David, Son of Abraham. Born of the Virgin Mary.",
    lifeEvents: [
      "Born in Bethlehem.",
      "Baptized by John in the Jordan.",
      "Performed miracles (healing, nature, raising dead).",
      "Crucified, died, and buried.",
      "Rose again on the third day."
    ],
    faith: "The Author and Perfecter of our faith. He perfectly obeyed the Father's will even unto death.",
    inspiringActs: "Laid down His life for His friends; washed the disciples' feet as a servant.",
    description: "The Savior of the world, fully God and fully man, who came to seek and save the lost."
  },
  "David": {
    id: "david",
    name: "David",
    title: "Man After God's Own Heart",
    lineage: "Son of Jesse, tribe of Judah. Ancestor of Jesus.",
    lifeEvents: [
      "Anointed king by Samuel while a shepherd.",
      "Defeated Goliath.",
      "Fled from Saul.",
      "Reigned as King of Israel in Jerusalem."
    ],
    faith: "Trusted God to deliver him from the lion, the bear, and the giant. Repented deeply when he sinned.",
    inspiringActs: "Wrote many Psalms expressing raw emotion and deep trust in God.",
    description: "The greatest king of Israel, a warrior-poet who established Jerusalem as the capital."
  },
  "Paul": {
    id: "paul",
    name: "Paul",
    title: "Apostle to the Gentiles",
    lineage: "Tribe of Benjamin, Pharisee of Pharisees.",
    lifeEvents: [
      "Persecuted the church as Saul.",
      "Converted on the road to Damascus.",
      "Missionary journeys across the Roman Empire.",
      "Wrote much of the New Testament."
    ],
    faith: "Considered all his former gains as loss for the sake of Christ. Lived by faith in the Son of God.",
    inspiringActs: "Endured shipwrecks, beatings, and imprisonment to spread the Gospel.",
    description: "A zealous persecutor turned zealous apostle, instrumental in spreading Christianity to the nations."
  },
  "Peter": {
    id: "peter",
    name: "Peter",
    title: "The Rock",
    lineage: "Son of Jonah, fisherman from Galilee.",
    lifeEvents: [
      "Called by Jesus to be a fisher of men.",
      "Walked on water (briefly).",
      "Denied Jesus three times.",
      "Preached at Pentecost."
    ],
    faith: "Confessed Jesus as the Christ, the Son of the living God.",
    inspiringActs: "Boldly proclaimed the Gospel to the Sanhedrin: 'We must obey God rather than men.'",
    description: "A leader of the early church, known for his boldness and later his humility."
  },
  "Mary": {
    id: "mary",
    name: "Mary",
    title: "Mother of Jesus",
    lineage: "Relative of Elizabeth (Levite connection), likely Davidic line.",
    lifeEvents: [
      "Visited by Angel Gabriel.",
      "Gave birth to Jesus in a stable.",
      "Present at the cross.",
      "Present in the upper room at Pentecost."
    ],
    faith: "Responded to God's impossible call with: 'I am the Lord's servant. May your word to me be fulfilled.'",
    inspiringActs: "Treasured all these things in her heart; stood by her Son in His darkest hour.",
    description: "A humble woman chosen for the most significant role in history."
  }
};
