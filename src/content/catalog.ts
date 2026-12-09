import type { AnswerField, Card, CatalogField, LocalizedText, OpenCard, QuestionCatalog, TrueFalseCard, WallLabel } from './types.ts';
import type { Content } from './validate.ts';
import { validateCatalog, validateFieldReview } from './validate.ts';
import { importedCards } from './imported.ts';

type Pair = readonly [string, string, string, string];

const l = (en: string, lv: string): LocalizedText => ({ en, lv });
const p = (hint: string, en: string, lv: string, lvHint = hint): Pair => [hint, lvHint, en, lv];

const categories: WallLabel[] = [
  { id: 'music', name: l('Music', 'Mūzika') },
  { id: 'screen', name: l('Film & TV', 'Filmas un seriāli') },
  { id: 'sport', name: l('Sport', 'Sports') },
  { id: 'world', name: l('Around the world', 'Apkārt pasaulei') },
  { id: 'science', name: l('Everyday science', 'Ikdiena un zinātne') },
  { id: 'food', name: l('Food & drink', 'Ēdieni un dzērieni') },
];

const difficulties: WallLabel[] = [
  { id: 'warmup', name: l('Warm-up', 'Iesildīšanās') },
  { id: 'easy', name: l('Nice and easy', 'Pa spēkam') },
  { id: 'brain', name: l('Brain teaser', 'Prāta mežģis') },
  { id: 'tough', name: l('Tough nut', 'Ciets rieksts') },
  { id: 'master', name: l('Quiz masters', 'Erudītu izaicinājums') },
];

const songs: Pair[] = [
  p('Dancing Queen', 'ABBA', 'ABBA'), p('Imagine', 'John Lennon', 'John Lennon'), p('Billie Jean', 'Michael Jackson', 'Michael Jackson'), p('Like a Virgin', 'Madonna', 'Madonna'), p('Hey Jude', 'The Beatles', 'The Beatles'),
  p('Purple Rain', 'Prince', 'Prince'), p('Jolene', 'Dolly Parton', 'Dolly Parton'), p('Rolling in the Deep', 'Adele', 'Adele'), p('Poker Face', 'Lady Gaga', 'Lady Gaga'), p('Hips Don’t Lie', 'Shakira', 'Shakira'),
  p('Waterloo', 'ABBA', 'ABBA'), p('Yesterday', 'The Beatles', 'The Beatles'), p('Respect', 'Aretha Franklin', 'Aretha Franklin'), p('Rocket Man', 'Elton John', 'Elton John'), p('Heroes', 'David Bowie', 'David Bowie'),
  p('I Will Always Love You', 'Whitney Houston', 'Whitney Houston'), p('Bad Romance', 'Lady Gaga', 'Lady Gaga'), p('Halo', 'Beyoncé', 'Beyoncé'), p('Umbrella', 'Rihanna', 'Rihanna'), p('Shape of You', 'Ed Sheeran', 'Ed Sheeran'),
  p('Take On Me', 'a-ha', 'a-ha'), p('Africa', 'Toto', 'Toto'), p('Every Breath You Take', 'The Police', 'The Police'), p('Sweet Dreams (Are Made of This)', 'Eurythmics', 'Eurythmics'), p('Livin’ on a Prayer', 'Bon Jovi', 'Bon Jovi'),
  p('Smells Like Teen Spirit', 'Nirvana', 'Nirvana'), p('Wonderwall', 'Oasis', 'Oasis'), p('Yellow', 'Coldplay', 'Coldplay'), p('Zombie', 'The Cranberries', 'The Cranberries'), p('Viva la Vida', 'Coldplay', 'Coldplay'),
  p('What a Wonderful World', 'Louis Armstrong', 'Louis Armstrong'), p('My Way', 'Frank Sinatra', 'Frank Sinatra'), p('La Vie en rose', 'Édith Piaf', 'Édith Piaf'), p('Hound Dog', 'Elvis Presley', 'Elvis Presley'), p('Johnny B. Goode', 'Chuck Berry', 'Chuck Berry'),
  p('I Walk the Line', 'Johnny Cash', 'Johnny Cash'), p('Superstition', 'Stevie Wonder', 'Stevie Wonder'), p('Lovely Day', 'Bill Withers', 'Bill Withers'), p('No Woman, No Cry', 'Bob Marley and the Wailers', 'Bob Marley and the Wailers'), p('One Love', 'Bob Marley and the Wailers', 'Bob Marley and the Wailers'),
  p('Chandelier', 'Sia', 'Sia'), p('Royals', 'Lorde', 'Lorde'), p('Bad Guy', 'Billie Eilish', 'Billie Eilish'), p('Flowers', 'Miley Cyrus', 'Miley Cyrus'), p('Blinding Lights', 'The Weeknd', 'The Weeknd'),
  p('Watermelon Sugar', 'Harry Styles', 'Harry Styles'), p('Shake It Off', 'Taylor Swift', 'Taylor Swift'), p('Firework', 'Katy Perry', 'Katy Perry'), p('Happy', 'Pharrell Williams', 'Pharrell Williams'), p('Uptown Funk', 'Mark Ronson featuring Bruno Mars', 'Mark Ronson un Bruno Mars'),
];

const films: Pair[] = [
  p('Albus Dumbledore', 'Harry Potter and the Philosopher’s Stone', 'Harry Potter and the Philosopher’s Stone'), p('Simba', 'The Lion King', 'The Lion King'), p('Elsa', 'Frozen', 'Frozen'), p('Woody', 'Toy Story', 'Toy Story'), p('Donkey', 'Shrek', 'Shrek'),
  p('Jenny Curran', 'Forrest Gump', 'Forrest Gump'), p('Jack Sparrow', 'Pirates of the Caribbean: The Curse of the Black Pearl', 'Pirates of the Caribbean: The Curse of the Black Pearl'), p('Marty McFly', 'Back to the Future', 'Back to the Future'), p('Elliott Taylor', 'E.T. the Extra-Terrestrial', 'E.T. the Extra-Terrestrial'), p('Maui', 'Moana', 'Moana'),
  p('Darth Vader', 'Star Wars', 'Star Wars'), p('Indiana Jones', 'Raiders of the Lost Ark', 'Raiders of the Lost Ark'), p('Adrian Pennino', 'Rocky', 'Rocky'), p('Dorothy Gale', 'The Wizard of Oz', 'The Wizard of Oz'), p('Bert', 'Mary Poppins', 'Mary Poppins'),
  p('James Bond', 'Dr. No', 'Dr. No'), p('Clarice Starling', 'The Silence of the Lambs', 'The Silence of the Lambs'), p('Ellen Ripley', 'Alien', 'Alien'), p('Travis Bickle', 'Taxi Driver', 'Taxi Driver'), p('Rick Blaine', 'Casablanca', 'Casablanca'),
  p('Nemo', 'Finding Nemo', 'Finding Nemo'), p('Remy', 'Ratatouille', 'Ratatouille'), p('Lightning McQueen', 'Cars', 'Cars'), p('Buzz Lightyear', 'Toy Story', 'Toy Story'), p('Po', 'Kung Fu Panda', 'Kung Fu Panda'),
  p('Mushu', 'Mulan', 'Mulan'), p('Ariel', 'The Little Mermaid', 'The Little Mermaid'), p('Genie', 'Aladdin', 'Aladdin'), p('Hiccup', 'How to Train Your Dragon', 'How to Train Your Dragon'), p('Miguel Rivera', 'Coco', 'Coco'),
  p('Neo', 'The Matrix', 'The Matrix'), p('Katniss Everdeen', 'The Hunger Games', 'The Hunger Games'), p('Shuri', 'Black Panther', 'Black Panther'), p('Groot', 'Guardians of the Galaxy', 'Guardians of the Galaxy'), p('Charlie Bucket', 'Willy Wonka & the Chocolate Factory', 'Willy Wonka & the Chocolate Factory'),
  p('Nino Quincampoix', 'Amélie', 'Amélie'), p('Maximus Decimus Meridius', 'Gladiator', 'Gladiator'), p('Kim Boggs', 'Edward Scissorhands', 'Edward Scissorhands'), p('Mark Darcy', 'Bridget Jones’s Diary', 'Bridget Jones’s Diary'), p('Elle Woods', 'Legally Blonde', 'Legally Blonde'),
  p('Luke Skywalker', 'Star Wars', 'Star Wars'), p('Frodo Baggins', 'The Lord of the Rings: The Fellowship of the Ring', 'The Lord of the Rings: The Fellowship of the Ring'), p('Gandalf', 'The Hobbit: An Unexpected Journey', 'The Hobbit: An Unexpected Journey'), p('Hermione Granger', 'Harry Potter and the Philosopher’s Stone', 'Harry Potter and the Philosopher’s Stone'), p('Hannibal Lecter', 'The Silence of the Lambs', 'The Silence of the Lambs'),
  p('Rose DeWitt Bukater', 'Titanic', 'Titanic'), p('Mia Thermopolis', 'The Princess Diaries', 'The Princess Diaries'), p('Don Vito Corleone', 'The Godfather', 'The Godfather'), p('Ferris Bueller', 'Ferris Bueller’s Day Off', 'Ferris Bueller’s Day Off'), p('Truman Burbank', 'The Truman Show', 'The Truman Show'),
];

const athletes: Pair[] = [
  p('Lionel Messi', 'Football', 'Futbols'), p('Serena Williams', 'Tennis', 'Teniss'), p('Usain Bolt', 'Athletics', 'Vieglatlētika'), p('Michael Jordan', 'Basketball', 'Basketbols'), p('Michael Phelps', 'Swimming', 'Peldēšana'),
  p('Simone Biles', 'Gymnastics', 'Vingrošana'), p('Tiger Woods', 'Golf', 'Golfs'), p('Cristiano Ronaldo', 'Football', 'Futbols'), p('Roger Federer', 'Tennis', 'Teniss'), p('Muhammad Ali', 'Boxing', 'Bokss'),
  p('Pelé', 'Football', 'Futbols'), p('Diego Maradona', 'Football', 'Futbols'), p('Mia Hamm', 'Football', 'Futbols'), p('Marta', 'Football', 'Futbols'), p('David Beckham', 'Football', 'Futbols'),
  p('Zinedine Zidane', 'Football', 'Futbols'), p('Ronaldinho', 'Football', 'Futbols'), p('Alex Morgan', 'Football', 'Futbols'), p('Megan Rapinoe', 'Football', 'Futbols'), p('Andrés Iniesta', 'Football', 'Futbols'),
  p('Rafael Nadal', 'Tennis', 'Teniss'), p('Novak Djokovic', 'Tennis', 'Teniss'), p('Steffi Graf', 'Tennis', 'Teniss'), p('Venus Williams', 'Tennis', 'Teniss'), p('Martina Navratilova', 'Tennis', 'Teniss'),
  p('Billie Jean King', 'Tennis', 'Teniss'), p('Andre Agassi', 'Tennis', 'Teniss'), p('Pete Sampras', 'Tennis', 'Teniss'), p('Iga Świątek', 'Tennis', 'Teniss'), p('Naomi Osaka', 'Tennis', 'Teniss'),
  p('LeBron James', 'Basketball', 'Basketbols'), p('Kobe Bryant', 'Basketball', 'Basketbols'), p('Stephen Curry', 'Basketball', 'Basketbols'), p('Shaquille O’Neal', 'Basketball', 'Basketbols'), p('Larry Bird', 'Basketball', 'Basketbols'),
  p('Magic Johnson', 'Basketball', 'Basketbols'), p('Dirk Nowitzki', 'Basketball', 'Basketbols'), p('Lisa Leslie', 'Basketball', 'Basketbols'), p('Diana Taurasi', 'Basketball', 'Basketbols'), p('Kareem Abdul-Jabbar', 'Basketball', 'Basketbols'),
  p('Jesse Owens', 'Athletics', 'Vieglatlētika'), p('Carl Lewis', 'Athletics', 'Vieglatlētika'), p('Florence Griffith Joyner', 'Athletics', 'Vieglatlētika'), p('Allyson Felix', 'Athletics', 'Vieglatlētika'), p('Eliud Kipchoge', 'Athletics', 'Vieglatlētika'),
  p('Paavo Nurmi', 'Athletics', 'Vieglatlētika'), p('Shelly-Ann Fraser-Pryce', 'Athletics', 'Vieglatlētika'), p('Jackie Joyner-Kersee', 'Athletics', 'Vieglatlētika'), p('Armand Duplantis', 'Athletics', 'Vieglatlētika'), p('Mo Farah', 'Athletics', 'Vieglatlētika'),
];

const capitals: Pair[] = [
  p('Riga', 'Latvia', 'Latvija', 'Rīga'), p('Tallinn', 'Estonia', 'Igaunija', 'Tallina'), p('Vilnius', 'Lithuania', 'Lietuva', 'Viļņa'), p('Paris', 'France', 'Francija', 'Parīze'), p('London', 'United Kingdom', 'Apvienotā Karaliste', 'Londona'),
  p('Berlin', 'Germany', 'Vācija', 'Berlīne'), p('Rome', 'Italy', 'Itālija', 'Roma'), p('Madrid', 'Spain', 'Spānija', 'Madride'), p('Helsinki', 'Finland', 'Somija', 'Helsinki'), p('Stockholm', 'Sweden', 'Zviedrija', 'Stokholma'),
  p('Oslo', 'Norway', 'Norvēģija', 'Oslo'), p('Copenhagen', 'Denmark', 'Dānija', 'Kopenhāgena'), p('Warsaw', 'Poland', 'Polija', 'Varšava'), p('Prague', 'Czechia', 'Čehija', 'Prāga'), p('Vienna', 'Austria', 'Austrija', 'Vīne'),
  p('Lisbon', 'Portugal', 'Portugāle', 'Lisabona'), p('Athens', 'Greece', 'Grieķija', 'Atēnas'), p('Dublin', 'Ireland', 'Īrija', 'Dublina'), p('Budapest', 'Hungary', 'Ungārija', 'Budapešta'), p('Brussels', 'Belgium', 'Beļģija', 'Brisele'),
  p('Tokyo', 'Japan', 'Japāna', 'Tokija'), p('Beijing', 'China', 'Ķīna', 'Pekina'), p('New Delhi', 'India', 'Indija', 'Ņūdeli'), p('Bangkok', 'Thailand', 'Taizeme', 'Bangkoka'), p('Seoul', 'South Korea', 'Dienvidkoreja', 'Seula'),
  p('Ottawa', 'Canada', 'Kanāda', 'Otava'), p('Washington, D.C.', 'United States', 'Amerikas Savienotās Valstis', 'Vašingtona'), p('Canberra', 'Australia', 'Austrālija', 'Kanbera'), p('Wellington', 'New Zealand', 'Jaunzēlande', 'Velingtona'), p('Brasília', 'Brazil', 'Brazīlija', 'Brazilja'),
  p('Cairo', 'Egypt', 'Ēģipte', 'Kaira'), p('Nairobi', 'Kenya', 'Kenija', 'Nairobi'), p('Accra', 'Ghana', 'Gana', 'Akra'), p('Rabat', 'Morocco', 'Maroka', 'Rabāta'), p('Tunis', 'Tunisia', 'Tunisija', 'Tunisa'),
  p('Dakar', 'Senegal', 'Senegāla', 'Dakāra'), p('Kigali', 'Rwanda', 'Ruanda', 'Kigali'), p('Addis Ababa', 'Ethiopia', 'Etiopija', 'Adisabeba'), p('Abuja', 'Nigeria', 'Nigērija', 'Abudža'), p('Kampala', 'Uganda', 'Uganda', 'Kampala'),
  p('Reykjavík', 'Iceland', 'Islande', 'Reikjavīka'), p('Ljubljana', 'Slovenia', 'Slovēnija', 'Ļubļana'), p('Bratislava', 'Slovakia', 'Slovākija', 'Bratislava'), p('Sarajevo', 'Bosnia and Herzegovina', 'Bosnija un Hercegovina', 'Sarajeva'), p('Skopje', 'North Macedonia', 'Ziemeļmaķedonija', 'Skopje'),
  p('Tbilisi', 'Georgia', 'Gruzija', 'Tbilisi'), p('Yerevan', 'Armenia', 'Armēnija', 'Erevāna'), p('Baku', 'Azerbaijan', 'Azerbaidžāna', 'Baku'), p('Ulaanbaatar', 'Mongolia', 'Mongolija', 'Ulanbatora'), p('Astana', 'Kazakhstan', 'Kazahstāna', 'Astana'),
];

const elements: Pair[] = [
  p('H', 'Hydrogen', 'Ūdeņradis'), p('O', 'Oxygen', 'Skābeklis'), p('C', 'Carbon', 'Ogleklis'), p('N', 'Nitrogen', 'Slāpeklis'), p('He', 'Helium', 'Hēlijs'),
  p('Fe', 'Iron', 'Dzelzs'), p('Au', 'Gold', 'Zelts'), p('Ag', 'Silver', 'Sudrabs'), p('Cu', 'Copper', 'Varš'), p('Ca', 'Calcium', 'Kalcijs'),
  p('Na', 'Sodium', 'Nātrijs'), p('K', 'Potassium', 'Kālijs'), p('Cl', 'Chlorine', 'Hlors'), p('Mg', 'Magnesium', 'Magnijs'), p('Al', 'Aluminium', 'Alumīnijs'),
  p('Si', 'Silicon', 'Silīcijs'), p('P', 'Phosphorus', 'Fosfors'), p('S', 'Sulfur', 'Sērs'), p('Zn', 'Zinc', 'Cinks'), p('I', 'Iodine', 'Jods'),
  p('Li', 'Lithium', 'Litijs'), p('Ne', 'Neon', 'Neons'), p('Ar', 'Argon', 'Argons'), p('F', 'Fluorine', 'Fluors'), p('Br', 'Bromine', 'Broms'),
  p('Sn', 'Tin', 'Alva'), p('Pb', 'Lead', 'Svins'), p('Hg', 'Mercury', 'Dzīvsudrabs'), p('Pt', 'Platinum', 'Platīns'), p('U', 'Uranium', 'Urāns'),
  p('Co', 'Cobalt', 'Kobalts'), p('Ni', 'Nickel', 'Niķelis'), p('Cr', 'Chromium', 'Hroms'), p('Mn', 'Manganese', 'Mangāns'), p('Ti', 'Titanium', 'Titāns'),
  p('Ba', 'Barium', 'Bārijs'), p('Sr', 'Strontium', 'Stroncijs'), p('B', 'Boron', 'Bors'), p('Se', 'Selenium', 'Selēns'), p('Xe', 'Xenon', 'Ksenons'),
  p('W', 'Tungsten', 'Volframs'), p('Mo', 'Molybdenum', 'Molibdēns'), p('V', 'Vanadium', 'Vanādijs'), p('Ir', 'Iridium', 'Irīdijs'), p('Os', 'Osmium', 'Osmijs'),
  p('Pd', 'Palladium', 'Pallādijs'), p('Rb', 'Rubidium', 'Rubīdijs'), p('Cs', 'Caesium', 'Cēzijs'), p('Be', 'Beryllium', 'Berilijs'), p('Kr', 'Krypton', 'Kriptons'),
];

const foods: Pair[] = [
  p('Pizza Margherita', 'Tomato', 'Tomāts', 'Margaritas pica'), p('Guacamole', 'Avocado', 'Avokado', 'Gvakamole'), p('Hummus', 'Chickpeas', 'Turku zirņi', 'Humuss'), p('Tofu', 'Soybeans', 'Sojas pupas'), p('Popcorn', 'Corn', 'Kukurūza', 'Popkorns'),
  p('Patatas bravas', 'Potato', 'Kartupelis'), p('Gnocchi', 'Potato', 'Kartupelis', 'Ņoki'), p('Rösti', 'Potato', 'Kartupelis', 'Resti'), p('Hash browns', 'Potato', 'Kartupelis', 'Hašbrauni'), p('Aloo gobi', 'Cauliflower', 'Ziedkāposts', 'Alo gobi'),
  p('Falafel', 'Chickpeas', 'Turku zirņi', 'Falafels'), p('Polenta', 'Corn', 'Kukurūza', 'Polenta'), p('Miso', 'Soybeans', 'Sojas pupas'), p('Tempeh', 'Soybeans', 'Sojas pupas', 'Tempe'), p('Marzipan', 'Almonds', 'Mandeles', 'Marcipāns'),
  p('Tahini', 'Sesame seeds', 'Sezama sēklas', 'Tahini'), p('Pesto alla genovese', 'Basil', 'Baziliks', 'Dženovas pesto'), p('Tiramisu', 'Mascarpone', 'Maskarpone', 'Tiramisu'), p('Baba ganoush', 'Aubergine', 'Baklažāns', 'Baba ganušs'), p('Kimchi', 'Cabbage', 'Kāposti', 'Kimči'),
  p('Coleslaw', 'Cabbage', 'Kāposti', 'Kolslovs'), p('Dal', 'Lentils', 'Lēcas', 'Dāls'), p('Brownie', 'Chocolate', 'Šokolāde', 'Braunijs'), p('Moussaka', 'Aubergine', 'Baklažāns', 'Musaka'), p('Gazpacho', 'Tomato', 'Tomāts', 'Gaspačo'),
  p('Ratatouille', 'Aubergine', 'Baklažāns', 'Ratatui'), p('Borscht', 'Beetroot', 'Bietes', 'Borščs'), p('Tabbouleh', 'Parsley', 'Pētersīļi', 'Tabulē'), p('Vichyssoise', 'Leeks', 'Puravi', 'Višisuāza'), p('Shakshouka', 'Eggs', 'Olas', 'Šakšuka'),
  p('Risotto', 'Rice', 'Rīsi', 'Rizoto'), p('Arancini', 'Rice', 'Rīsi', 'Arančīni'), p('Paella', 'Rice', 'Rīsi', 'Paelja'), p('Sushi', 'Rice', 'Rīsi', 'Suši'), p('Bibimbap', 'Rice', 'Rīsi', 'Bibimbaps'),
  p('Pilaf', 'Rice', 'Rīsi', 'Plovs'), p('Dosa', 'Rice', 'Rīsi', 'Dosa'), p('Idli', 'Rice', 'Rīsi', 'Idli'), p('Onigiri', 'Rice', 'Rīsi', 'Onigiri'), p('Mochi', 'Glutinous rice', 'Lipīgie rīsi', 'Moči'),
  p('Espresso', 'Coffee beans', 'Kafijas pupiņas'), p('Matcha', 'Tea leaves', 'Tējas lapas', 'Mača'), p('Mexican horchata', 'Rice', 'Rīsi', 'Meksikāņu orčata'), p('Kefir', 'Milk', 'Piens', 'Kefīrs'), p('Lassi', 'Yogurt', 'Jogurts', 'Lasi'),
  p('Masala chai', 'Black tea', 'Melnā tēja', 'Masala čai'), p('Kvass', 'Rye bread', 'Rudzu maize', 'Kvass'), p('Ayran', 'Yogurt', 'Jogurts', 'Airāns'), p('Kombucha', 'Tea', 'Tēja', 'Kombuča'), p('Affogato', 'Coffee', 'Kafija', 'Afogato'),
];

function sourceFor(category: string, hint: string, answer: string): string {
  if (category === 'world') return 'https://en.wikipedia.org/wiki/List_of_national_capitals';
  if (category === 'science') return 'https://en.wikipedia.org/wiki/List_of_chemical_elements';
  const subject = category === 'screen' ? answer : hint;
  const screenSources: Record<string, string> = {
    'Star Wars': 'Star Wars (film)',
    'The Wizard of Oz': 'The Wizard of Oz (1939 film)',
    'Ratatouille': 'Ratatouille (film)',
    'Cars': 'Cars (film)',
    'Mulan': 'Mulan (1998 film)',
    'Aladdin': 'Aladdin (1992 Disney film)',
    'The Little Mermaid': 'The Little Mermaid (1989 film)',
    'How to Train Your Dragon': 'How to Train Your Dragon (2010 film)',
    'Gladiator': 'Gladiator (2000 film)',
    'Titanic': 'Titanic (1997 film)',
    'Bridget Jones’s Diary': "Bridget Jones's Diary (film)",
  };
  const specific: Record<string, string> = {
    'Livin’ on a Prayer': "Livin' on a Prayer",
    'Hips Don’t Lie': "Hips Don't Lie",
    'Waterloo': 'Waterloo (ABBA song)',
    'Africa': 'Africa (Toto song)',
    'Imagine': 'Imagine (John Lennon song)',
    'Jolene': 'Jolene (song)',
    'Respect': 'Respect (song)',
    'Purple Rain': 'Purple Rain (song)',
    'Halo': 'Halo (Beyoncé song)',
    'Umbrella': 'Umbrella (song)',
    'Yellow': 'Yellow (Coldplay song)',
    'Zombie': 'Zombie (The Cranberries song)',
    'Chandelier': 'Chandelier (song)',
    'Flowers': 'Flowers (Miley Cyrus song)',
    'Happy': 'Happy (Pharrell Williams song)',
    'Firework': 'Firework (song)',
    'Hound Dog': 'Hound Dog (song)',
    'Yesterday': 'Yesterday (Beatles song)',
    'Poker Face': 'Poker Face (Lady Gaga song)',
    'One Love': 'One Love/People Get Ready',
    'Like a Virgin': 'Like a Virgin (song)',
    'Heroes': 'Heroes (David Bowie song)',
    'Rocket Man': 'Rocket Man (song)',
    'Alien': 'Alien (film)',
    'Coco': 'Coco (2017 film)',
    'Royals': 'Royals (song)',
    'Frozen': 'Frozen (2013 film)',
    'Dr. No': 'Dr. No (film)',
    'Mary Poppins': 'Mary Poppins (film)',
    'The Silence of the Lambs': 'The Silence of the Lambs (film)',
    'Bad Guy': 'Bad Guy (Billie Eilish song)',
    'Moana': 'Moana (2016 film)',
    'Black Panther': 'Black Panther (film)',
    'Marta': 'Marta (footballer)',
    'Pesto alla genovese': 'Pesto',
    'Brownie': 'Chocolate brownie',
    'Dal': 'Dal',
    'Dosa': 'Dosa (food)',
    'Mexican horchata': 'Horchata de arroz',
    'Kvass': 'Kvass',
  };
  const title = (category === 'screen' ? screenSources[subject] : undefined) ?? specific[subject] ?? subject;
  return `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replaceAll(' ', '_'))}`;
}

function cardsFor(categoryId: string, prompt: LocalizedText, entries: Pair[]): Card[] {
  if (entries.length !== 50) throw new Error(`${categoryId}: expected 50 content entries`);
  const musicVariants: Record<string, LocalizedText[]> = {
    'I Will Always Love You': [l('Dolly Parton', 'Dolly Parton')],
    'Respect': [l('Otis Redding', 'Otis Redding')],
    'Hound Dog': [l('Big Mama Thornton', 'Big Mama Thornton')],
  };
  return difficulties.map((difficulty, level): OpenCard => ({
    id: `${categoryId}-${difficulty.id}`,
    categoryId,
    difficultyId: difficulty.id,
    type: 'open',
    prompt,
    fields: entries.slice(level * 10, level * 10 + 10).map(([enHint, lvHint, enAnswer, lvAnswer], index) => ({
      id: `${categoryId}-${difficulty.id}-${index + 1}`,
      hint: l(enHint, lvHint),
      solution: l(enAnswer, lvAnswer),
      variants: categoryId === 'music' ? musicVariants[enHint] ?? [] :
        categoryId === 'sport' && enAnswer === 'Football' ? [l('Soccer', 'Futbols')] : [],
      sources: [sourceFor(categoryId, enHint, enAnswer)],
    })),
  }));
}

function elementStatements(): TrueFalseCard {
  const difficulty = difficulties[1];
  if (!difficulty) throw new Error('Missing difficulty.');
  const entries = elements.slice(10, 20);
  return {
    id: `science-${difficulty.id}`,
    categoryId: 'science',
    difficultyId: difficulty.id,
    type: 'true-false',
    prompt: l('Does the symbol match the element?', 'Vai simbols atbilst ķīmiskajam elementam?'),
    fields: entries.map(([symbol], index) => {
      const truth = index % 2 === 0;
      const match = entries[truth ? index : (index + 1) % entries.length];
      if (!match) throw new Error('Missing element.');
      return {
        id: `science-${difficulty.id}-${index + 1}`,
        hint: l(`${symbol} — ${match[2]}`, `${symbol} — ${match[3]}`),
        solution: truth ? l('True', 'Patiesi') : l('False', 'Aplami'),
        truth,
        variants: [],
        sources: ['https://en.wikipedia.org/wiki/List_of_chemical_elements'],
      };
    }),
  };
}

const scienceCards = cardsFor('science', l('Which chemical element has this symbol?', 'Kuram ķīmiskajam elementam ir šis simbols?'), elements);
scienceCards[1] = elementStatements();
const mixedAthletes = [
  ...athletes.slice(0, 10),
  ...Array.from({ length: 40 }, (_, i) => athletes[10 + (i % 4) * 10 + Math.floor(i / 4)]).filter((entry): entry is Pair => entry !== undefined),
];
const worldCards = cardsFor('world', l('Which country has this capital?', 'Kurai valstij ir šī galvaspilsēta?'), capitals);
for (const index of [1, 3]) {
  const card = worldCards[index];
  if (!card || card.type !== 'open') throw new Error('Missing world card.');
  card.prompt = l('What is the capital of this country?', 'Kāda ir šīs valsts galvaspilsēta?');
  for (const field of card.fields) [field.hint, field.solution] = [field.solution, field.hint];
}

const originalContent: Content = {
  categories,
  difficulties,
  cards: [
    ...cardsFor('music', l('Who performed this song?', 'Kurš izpildīja šo dziesmu?'), songs),
    ...cardsFor('screen', l('Name a film featuring this character.', 'Nosauciet filmu, kurā parādās šis tēls.'), films),
    ...cardsFor('sport', l('Which sport is this athlete known for?', 'Kurā sporta veidā šis sportists ir pazīstams?'), mixedAthletes),
    ...worldCards,
    ...scienceCards,
    ...cardsFor('food', l('Name an ingredient of this food or drink.', 'Nosauciet vienu šī ēdiena vai dzēriena sastāvdaļu.'), foods),
  ],
};

const completedImports: Card[] = importedCards.map(card => {
  if (card.fields.length === 10) return card;
  const original = originalContent.cards.find(item =>
    item.categoryId === card.categoryId && item.difficultyId === card.difficultyId);
  if (!original || original.type !== 'open' || card.type !== 'open') {
    throw new Error(`Cannot complete imported card ${card.id}.`);
  }
  return {
    ...card,
    prompt: card.id === 'import-c5-1' ? original.prompt : card.prompt,
    fields: [...card.fields, ...original.fields.slice(0, 10 - card.fields.length)],
  };
});

// The original cards with the same concept share one wall position; the other
// positions use the imported cards' different concepts.
const originalConceptPosition: Record<string, string> = {
  music: 'warmup', screen: 'warmup', sport: 'warmup',
  world: 'warmup', science: 'brain', food: 'warmup',
};

function atConceptPosition(card: Card): Card {
  const difficultyId = originalConceptPosition[card.categoryId];
  if (!difficultyId) throw new Error(`Missing concept position for ${card.id}.`);
  return card.difficultyId === difficultyId ? card : { ...card, difficultyId };
}

export const content: Content = {
  categories,
  difficulties,
  cards: originalContent.cards.map(original => {
    if (original.difficultyId === originalConceptPosition[original.categoryId]) return original;
    const imported = completedImports.find(card =>
      card.categoryId === original.categoryId && card.difficultyId === original.difficultyId);
    if (!imported) throw new Error(`Missing different question concept for ${original.id}.`);
    return imported;
  }),
};

export const alternativeCards: Card[] = [
  ...originalContent.cards
    .filter(card => card.difficultyId !== originalConceptPosition[card.categoryId])
    .map(atConceptPosition),
  ...completedImports.filter(card => card.difficultyId === originalConceptPosition[card.categoryId]),
];

export function deriveReviewedCatalog(catalog: QuestionCatalog, today: string): Content & { exclusions: string[] } {
  const structuralErrors = validateCatalog(catalog);
  if (structuralErrors.length) throw new Error(`Invalid catalog: ${structuralErrors.join('; ')}`);
  const fields = new Map(catalog.fields.map(field => [field.id, field]));
  const categories = catalog.categories.filter(category => category.editorialStatus === 'active');
  const activeIds = new Set(categories.map(category => category.id));
  const exclusions: string[] = [];
  const cards: Card[] = [];
  function answer(field: CatalogField): AnswerField {
    return {
      id: field.id, hint: field.hint, solution: field.solution, variants: field.variants,
      sources: field.sources.map(source => source.url),
      ...(field.fact === undefined ? {} : { fact: field.fact }),
    };
  }
  for (const card of catalog.cards) {
    if (!activeIds.has(card.categoryId)) {
      exclusions.push(`${card.id}: category is not active`);
      continue;
    }
    const referenced = card.fieldIds.map(id => {
      const field = fields.get(id);
      if (!field) throw new Error(`${card.id}: missing field ${id}`);
      return field;
    });
    const errors = referenced.flatMap(field => validateFieldReview(catalog, field, today));
    if (errors.length) {
      exclusions.push(...errors.map(error => `${card.id}: ${error}`));
      continue;
    }
    const common = {
      id: card.id, categoryId: card.categoryId, difficultyId: card.difficultyId, prompt: card.prompt,
    };
    if (card.type === 'true-false') {
      cards.push({ ...common, type: 'true-false', fields: referenced.map(field => {
        if (typeof field.truth !== 'boolean') throw new Error(`${card.id}: ${field.id} has no truth value`);
        return { ...answer(field), truth: field.truth };
      }) });
    } else {
      cards.push({ ...common, type: 'open', fields: referenced.map(answer) });
    }
  }
  return structuredClone({
    categories: categories.map(({ id, name }) => ({ id, name })),
    difficulties: catalog.difficulties,
    cards,
    exclusions,
  });
}
