// Clueboard clue batch 6 (Nov 26, 2026): Old Testament and New Testament categories, plus 4 Bible finals.
// Loaded after clues-batch5.js; the main script merges CLUE_BATCH into the catalog.
window.CLUE_BATCH = window.CLUE_BATCH || { more: [], cats: [], finals: [] };
CLUE_BATCH.cats.push(
  { k: "ot", n: "Old Testament", c: [
    // Set 1, $200 to $1000
    ["The first book of the Bible opens with the words \"In the beginning\"", "Genesis", ["Book of Genesis"], "Its name means \"origin.\"", ["Exodus", "Leviticus", "Deuteronomy"]],
    ["Moses received these on Mount Sinai, written on tablets of stone", "Ten Commandments", ["the commandments", "commandments", "Decalogue", "tablets"], "There are ten of them.", ["Psalms", "Proverbs", "Beatitudes"]],
    ["This son of David, famed for his wisdom, built the first Temple in Jerusalem", "Solomon", ["King Solomon"], "He offered to divide a baby to find its true mother.", ["Saul", "Hezekiah", "Josiah"]],
    ["Abraham's wife, she gave birth to Isaac in her old age", "Sarah", ["Sarai"], "She laughed when told she would have a son.", ["Rebekah", "Rachel", "Hagar"]],
    ["This queen of Persia saved her fellow Jews from Haman's plot", "Esther", ["Queen Esther"], "The festival of Purim celebrates her story.", ["Ruth", "Vashti", "Deborah"]],
    // Set 2
    ["Adam and Eve lived in this garden until they ate the forbidden fruit", "Garden of Eden", ["Eden"], "Its name may mean \"delight.\"", ["Gethsemane", "Babylon", "Canaan"]],
    ["His father's favorite son, he received a richly decorated coat that made his brothers jealous", "Joseph", [], "His brothers sold him into slavery in Egypt.", ["Benjamin", "Reuben", "Judah"]],
    ["Daniel survived a night in a den of these animals", "Lions", ["lion"], "They're big cats.", ["Bears", "Wolves", "Snakes"]],
    ["This book of 150 songs and poems is traditionally linked to King David", "Psalms", ["Book of Psalms", "Psalm", "the Psalms"], "No. 23 begins \"The Lord is my shepherd.\"", ["Proverbs", "Lamentations", "Song of Solomon"]],
    ["The fifth book of the Bible, it ends the Torah with the death of Moses", "Deuteronomy", [], "Its name means \"second law.\"", ["Numbers", "Leviticus", "Joshua"]],
    // Set 3
    ["A Philistine woman betrayed this strongman by having his hair cut", "Samson", [], "He was one of the judges of Israel.", ["Gideon", "Goliath", "Saul"]],
    ["In the Bible's first murder, Cain killed this brother", "Abel", [], "He was a shepherd.", ["Seth", "Enoch", "Lamech"]],
    ["Esau sold his birthright to this twin brother for a bowl of stew", "Jacob", [], "He was later renamed Israel.", ["Isaac", "Joseph", "Laban"]],
    ["This Moabite widow told her mother-in-law, \"Whither thou goest, I will go\"", "Ruth", [], "Her mother-in-law was Naomi.", ["Esther", "Orpah", "Deborah"]],
    ["This book's hero loses his children, wealth and health but refuses to curse God", "Job", ["Book of Job"], "His patience is proverbial.", ["Lot", "Jonah", "Hosea"]],
    // Set 4
    ["Swallowed by a great fish, this prophet spent three days and nights inside it", "Jonah", [], "He'd tried to sail away instead of preaching to Nineveh.", ["Elijah", "Daniel", "Ezekiel"]],
    ["The giant Goliath fought for this people", "Philistines", ["Philistine"], "They lived along the coast near Gaza.", ["Canaanites", "Amalekites", "Assyrians"]],
    ["These walls fell after Joshua's army marched around the city and blew trumpets", "Jericho", ["walls of Jericho"], "It's often called one of the oldest cities in the world.", ["Babylon", "Nineveh", "Ai"]],
    ["This prophet was taken up to heaven in a whirlwind, with a chariot of fire", "Elijah", ["Elias"], "His successor was Elisha.", ["Elisha", "Enoch", "Isaiah"]],
    ["The only woman among Israel's judges, she led the victory over Sisera's army with Barak", "Deborah", [], "She held court under a palm tree.", ["Jael", "Miriam", "Huldah"]],
  ]},
  { k: "nt", n: "New Testament", c: [
    // Set 1
    ["According to Matthew and Luke, Jesus was born in this town", "Bethlehem", [], "It's just south of Jerusalem.", ["Nazareth", "Jericho", "Capernaum"]],
    ["At a wedding in Cana, Jesus's first miracle turned water into this", "Wine", [], "It's made from grapes.", ["Milk", "Honey", "Oil"]],
    ["This disciple doubted the resurrection until he could see and touch Jesus's wounds", "Thomas", ["Doubting Thomas"], "His nickname is \"Doubting.\"", ["Philip", "Bartholomew", "Andrew"]],
    ["This Roman governor of Judea washed his hands at Jesus's trial", "Pontius Pilate", ["Pilate"], "His first name is Pontius.", ["Herod Antipas", "Caiaphas", "Augustus"]],
    ["The last book of the Bible, it describes visions of the end times", "Revelation", ["Book of Revelation", "Revelations", "Apocalypse"], "Its author, John, wrote on the island of Patmos.", ["Acts", "Jude", "Hebrews"]],
    // Set 2
    ["This disciple betrayed Jesus for 30 pieces of silver", "Judas Iscariot", ["Judas", "Iscariot"], "He identified Jesus with a kiss.", ["Peter", "Thomas", "Matthew"]],
    ["This fisherman disciple denied knowing Jesus three times", "Peter", ["Simon Peter", "Saint Peter", "Simon"], "His name means \"rock.\"", ["Andrew", "John", "James"]],
    ["Before his conversion on the road to Damascus, Paul was known by this name", "Saul", ["Saul of Tarsus"], "Israel's first king had the same name.", ["Silas", "Stephen", "Barnabas"]],
    ["This short tax collector climbed a sycamore tree to see Jesus pass by", "Zacchaeus", ["Zaccheus", "Zacchaeus the tax collector"], "Jesus then invited himself to his house.", ["Matthew", "Levi", "Nicodemus"]],
    ["Considered the first Christian martyr, he was stoned to death in the Book of Acts", "Stephen", ["Saint Stephen", "St. Stephen"], "Saul looked after the coats of the men who stoned him.", ["James", "Barnabas", "Philip"]],
    // Set 3
    ["The first four books of the New Testament, telling the life of Jesus, are called these", "Gospels", ["the Gospels", "Gospel"], "Matthew, Mark, Luke and John.", ["Epistles", "Psalms", "Acts"]],
    ["John the Baptist baptized Jesus in this river", "Jordan", ["Jordan River", "River Jordan"], "A country shares its name.", ["Nile", "Euphrates", "Tigris"]],
    ["Jesus's \"Sermon on the\" this includes the Beatitudes", "Mount", ["Sermon on the Mount", "mountain"], "It's a hill or mountain.", ["Sea", "Plain", "Temple"]],
    ["Just outside Jerusalem's walls, Jesus prayed in this garden on the night of his arrest", "Gethsemane", ["Garden of Gethsemane"], "Its name may mean \"oil press.\"", ["Golgotha", "Eden", "Bethany"]],
    ["The place where Jesus was crucified, its name means \"place of the skull\"", "Golgotha", ["Calvary"], "Its Latin name is Calvary.", ["Gethsemane", "Bethany", "Emmaus"]],
    // Set 4
    ["This woman was the mother of Jesus", "Mary", ["Virgin Mary", "Mary of Nazareth", "Saint Mary"], "Her husband was Joseph.", ["Martha", "Elizabeth", "Anna"]],
    ["In this parable, a man from a despised group stops to help a beaten traveler", "Good Samaritan", ["Samaritan", "the Good Samaritan"], "A priest and a Levite had passed by first.", ["Prodigal Son", "Lost Sheep", "Sower"]],
    ["In this parable, a father throws a feast when his wasteful younger son comes home", "Prodigal Son", ["the Prodigal Son", "Prodigal", "Lost Son"], "The older brother resents the celebration.", ["Lost Coin", "Talents", "Mustard Seed"]],
    ["Jesus raised this friend after he'd been in the tomb four days", "Lazarus", [], "His sisters were Mary and Martha.", ["Jairus", "Nicodemus", "Bartimaeus"]],
    ["Paul's companion and \"beloved physician,\" he's traditionally credited with a Gospel and the Book of Acts", "Luke", ["Saint Luke", "St. Luke"], "He was a doctor.", ["Mark", "Timothy", "Titus"]],
  ]},
);
CLUE_BATCH.finals.push(
  ["The Bible", "With 176 verses, this is the longest chapter in the Bible", "Psalm 119", ["Psalms 119", "119"], "It's an acrostic on the Hebrew alphabet.", ["Psalm 23", "Psalm 1", "Isaiah 53"]],
  ["The Bible", "The shortest verse in the King James Bible, John 11:35, is these two words", "Jesus wept", [], "He was mourning his friend Lazarus.", ["God is love", "Pray continually", "Rejoice evermore"]],
  ["Biblical Places", "Paul wrote to the church in this Greek city, \"Love is patient, love is kind\"", "Corinth", ["Corinthians"], "A canal near it was finished in 1893.", ["Ephesus", "Philippi", "Thessalonica"]],
  ["The Bible", "This Hebrew word, meaning \"teaching\" or \"law,\" names the first five books of the Bible", "Torah", ["Pentateuch"], "It's read from scrolls in synagogues.", ["Talmud", "Mishnah", "Tanakh"]],
);
