// TES READING: 4 teks panjang (cerita, berita, informasi, biografi), 6 soal per teks.
// topic = jenis teks, subtopic = jenis soal. answer = indeks opsi benar sebelum diacak.
(function () {
const TOPICS = {
  STORY: 'Narrative (cerita)',
  NEWS: 'News report (berita)',
  INFO: 'Informational text (teks ilmiah)',
  BIO: 'Biography (biografi)',
};

const PASSAGES = {
  kite: {
    title: 'Text 1 — The Hornbill Kite',
    text:
`Every year in August, the people of Teluk Bayu held a kite festival on the long beach near the village. Arif, who was twelve, had watched it since he was small, but he had never joined. This year, he decided, would be different.

For three weeks, he worked on his kite every afternoon with his grandfather, a retired fisherman who knew more about the wind than anyone in the village. They cut thin strips of bamboo, tied them into a frame, and covered it with paper painted like a hornbill. "A kite is like a promise," his grandfather said as he checked every knot. "If you make it carelessly, it will let you down when you need it most."

On the morning of the festival, the beach was crowded with families and colourful kites. Arif's hornbill rose quickly and soon flew higher than most of the others. He felt as light as the kite itself. Then, without warning, a strong gust of wind pulled the string so hard that it slipped through his fingers. Arif watched in horror as his hornbill drifted away over the water.

He walked back to his grandfather with his head down, expecting to be scolded. Instead, the old man simply pointed at the sky. Far out over the sea, the hornbill had become caught on the mast of a fishing boat that was returning to shore. When the boat landed, a young fisherman jumped down and handed the kite back to Arif. One wing was torn, but the frame was still perfect.

"You see," his grandfather said, smiling. "The knots held. It was the hand that let go."

Arif did not win a prize that year. The judges gave first place to a girl from the next village whose dragon kite stayed in the air for nearly two hours. But that evening, as he repaired the torn wing by the light of an oil lamp, Arif was already planning a better kite for next August, and a new way to tie the string around his wrist.`,
  },
  plastic: {
    title: 'Text 2 — Students Turn Plastic Waste into Paving Blocks (fictional news report)',
    text:
`PEKANBARU — A group of junior high school students in Riau has found a creative way to deal with one of the province's biggest environmental problems: plastic waste.

Over the past six months, twenty members of the science club at SMP Harapan Bangsa have collected more than 800 kilograms of plastic bags and bottles from their neighbourhood. Instead of sending the waste to a landfill, the students melt it and mix it with sand to make paving blocks, which can be used to build paths and parking areas.

"At first, people laughed at us when we went from house to house asking for their rubbish," said Nadia Putri, 14, the leader of the club. "Now they bring the plastic to our school themselves."

The idea began when the club's adviser, Mr. Hendra Saputra, showed the students a video about a similar project in Kenya. The students then spent two months testing different mixtures before they found one that was strong enough. According to Mr. Hendra, each block contains about one kilogram of plastic and is around twice as strong as an ordinary concrete block of the same size.

Not everyone is convinced, however. Dr. Rina Wulandari, an environmental scientist at a local university, praised the students' effort but warned that melting plastic can release harmful smoke. "The project is a good start," she said, "but the students must work in an open area and wear proper masks. Melting plastic without protection is dangerous."

The school has responded by building a covered workshop with large fans and providing masks for every student. The head of the school, Mrs. Siti Aminah, said the school also plans to invite experts to check the air quality during production.

So far, the blocks have been used to build a 50-metre path around the school garden. The local government has shown interest in the project and may buy blocks for a new park next year. For the students, however, the greatest reward is seeing their neighbours change their habits. "People now separate their plastic at home," Nadia said proudly. "That is something we never expected."`,
  },
  bees: {
    title: 'Text 3 — How Honeybees Share Directions',
    text:
`A honeybee that finds a field full of flowers faces a problem. The flowers may be several kilometres from the hive, and the bee cannot carry enough nectar alone to feed the whole colony. It needs to tell the other bees where the food is. Since bees cannot speak, how do they do it?

The answer was discovered by the Austrian scientist Karl von Frisch, who studied bees for more than fifty years. He noticed that when a worker bee returned to the hive after finding food, it performed a special movement on the wall of the honeycomb. Von Frisch called this movement the "waggle dance." His work was so important that he received the Nobel Prize in 1973.

In the waggle dance, the bee runs in a straight line while shaking its body from side to side. Then it turns, circles back to the starting point, and repeats the run again and again. The direction of the straight run tells the other bees which way to fly. If the bee runs straight up the honeycomb, the food is in the same direction as the sun. If it runs at an angle to the right of straight up, the food lies at the same angle to the right of the sun. The length of the waggle run gives information about distance: the longer the bee waggles, the farther away the food is.

When the flowers are very close to the hive, the bee performs a simpler "round dance," moving in small circles. This dance does not show direction; it simply tells the other bees to search nearby. The dancing bee also carries the smell of the flowers on its body, which helps its sisters recognise the right plants when they arrive.

What makes the waggle dance remarkable is that it takes place inside the dark hive, where the sun cannot be seen. The bees must translate the position of the sun outside into a direction on a vertical wall inside. Scientists today still study the dance, not only to understand bees better, but also because it shows that even tiny animals can share surprisingly complex information.`,
  },
  dewantara: {
    title: 'Text 4 — Ki Hajar Dewantara',
    text:
`Every year on 2 May, Indonesians celebrate National Education Day. The date was chosen to honour the birthday of Ki Hajar Dewantara, a man who believed that education should belong to everyone, not only to the rich and powerful.

He was born in Yogyakarta in 1889 with the name Raden Mas Soewardi Soerjaningrat. As a member of a noble family, he was able to attend Dutch schools, which most Indonesian children at that time could not do. Instead of enjoying his privileges quietly, however, he became a journalist and used his writing to criticise the colonial government.

In 1913, the Dutch government planned a celebration of one hundred years of the Netherlands' independence from France, and it asked the people of the Indies to help pay for it. Soewardi responded with a sharp article titled "If I Were a Dutchman." In it, he wrote that if he were Dutch, he would be ashamed to ask a colonised people to celebrate someone else's freedom. The article made the authorities so angry that he was exiled to the Netherlands, together with his friends Tjipto Mangoenkoesoemo and Ernest Douwes Dekker.

Rather than giving up, he used his years in exile to study education. After returning home, he founded the Taman Siswa school in Yogyakarta in 1922. Unlike colonial schools, Taman Siswa was open to ordinary Indonesian children and taught them to be proud of their own culture. Around this time, he also changed his name to Ki Hajar Dewantara, partly to leave behind his noble title and be closer to the common people.

His ideas about teaching are still well known today. He believed that a teacher should set an example in front, build spirit in the middle, and give support from behind. The last part of this idea, "Tut Wuri Handayani," is now the motto of Indonesia's Ministry of Education.

After independence, Ki Hajar Dewantara became the country's first Minister of Education. He died in 1959, but his belief that every child deserves to learn continues to guide Indonesian schools today.`,
  },
};

const { STORY, NEWS, INFO, BIO } = TOPICS;
const q = (topic, passage, subtopic, prompt, options, explanation) => ({ topic, passage, subtopic, prompt, options, answer: 0, explanation });

const RAW = [
  // ===== TEXT 1: NARRATIVE =====
  q(STORY, 'kite', 'Main idea & judul', 'What is the story mainly about?',
    ['A boy who learns a lesson after losing his kite at a festival', 'How to make a kite from bamboo and paper', 'A fisherman who finds a kite on his boat', 'A girl who wins a kite festival'],
    'Seluruh cerita mengikuti Arif: membuat layang-layang, kehilangannya, lalu belajar dari kejadian itu. Pilihan lain hanya bagian kecil cerita.'),
  q(STORY, 'kite', 'Vocabulary in context', '"If you make it carelessly, it will let you down when you need it most." (paragraph 2)\nThe phrase "let you down" is closest in meaning to ...',
    ['disappoint you', 'bring you to the ground', 'help you', 'follow you'],
    '"let someone down" = mengecewakan. Jebakannya arti harfiah "menurunkan ke tanah". Konteksnya janji: janji yang dibuat asal-asalan akan mengecewakan.'),
  q(STORY, 'kite', 'Detail', 'Why did Arif lose his kite?',
    ['A strong wind pulled the string out of his hand.', 'The string broke in the middle.', 'The frame of the kite was badly made.', 'Another kite crashed into it.'],
    'Paragraf 3: "a strong gust of wind pulled the string so hard that it slipped through his fingers". Talinya tidak putus; terlepas dari tangan.'),
  q(STORY, 'kite', 'Inference', 'What did the grandfather mean when he said, "The knots held. It was the hand that let go."?',
    ['The kite was well made; the problem was Arif\'s grip.', 'Arif should never fly kites near the sea.', 'The fisherman had been careless.', 'The kite needed stronger knots.'],
    'Ikatannya kuat (frame masih "perfect"), yang gagal adalah pegangan tangan Arif. Itu juga sebabnya di akhir Arif merencanakan cara baru mengikat tali di pergelangan tangannya.'),
  q(STORY, 'kite', 'NOT / EXCEPT', 'Which of the following is NOT true according to the story?',
    ['Arif won second place at the festival.', "Arif's grandfather used to be a fisherman.", 'The kite was painted like a hornbill.', 'The winning kite was shaped like a dragon.'],
    'Teks: "Arif did not win a prize that year." Tidak ada juara kedua yang disebut. Tiga pernyataan lain ada di teks.'),
  q(STORY, 'kite', 'Inference', 'What can be inferred about Arif at the end of the story?',
    ['He is determined to try again next year.', 'He has decided to stop flying kites.', 'He is angry with the judges.', 'He wants to become a fisherman.'],
    'Malam itu ia memperbaiki sayap dan "already planning a better kite for next August" — tanda ia bertekad mencoba lagi.'),

  // ===== TEXT 2: NEWS =====
  q(NEWS, 'plastic', 'Main idea & judul', 'Which of the following would be the best alternative title for the news report?',
    ['Teenagers Recycle Plastic into Paving Blocks', 'Kenya Solves Its Plastic Problem', 'Scientist Warns Against All Recycling', 'New Park to Open in Pekanbaru'],
    'Inti berita: siswa SMP mengolah sampah plastik menjadi paving block. Kenya, peringatan ilmuwan, dan taman hanya detail pendukung.'),
  q(NEWS, 'plastic', 'Detail', 'How did the project begin?',
    ['The club adviser showed the students a video about a project in Kenya.', 'The local government asked the school to recycle plastic.', 'Neighbours brought their plastic waste to the school.', 'An environmental scientist visited the science club.'],
    'Paragraf 4: "The idea began when the club\'s adviser ... showed the students a video about a similar project in Kenya."'),
  q(NEWS, 'plastic', 'Reference', '"Now they bring the plastic to our school themselves." (paragraph 3)\nThe word "they" refers to ...',
    ['the people in the neighbourhood', 'the students in the science club', 'the teachers at the school', 'the experts from the university'],
    'Kalimat sebelumnya: "people laughed at us when we went from house to house". Yang dulu menertawakan, sekarang malah membawa plastik sendiri, yaitu warga sekitar.'),
  q(NEWS, 'plastic', 'Vocabulary in context', '"Not everyone is convinced, however." (paragraph 5)\nThe word "convinced" is closest in meaning to ...',
    ['sure that something is good or true', 'invited to join', 'interested in science', 'surprised by the news'],
    '"convinced" = yakin. Kalimat berikutnya menunjukkan Dr. Rina belum sepenuhnya yakin karena ada masalah keamanan.'),
  q(NEWS, 'plastic', 'Sequence (urutan kejadian)', 'Which of these events happened FIRST?',
    ['The students watched a video about a project in Kenya.', 'The students tested different mixtures for two months.', 'The school built a covered workshop with fans.', 'The students built a path around the school garden.'],
    'Urutannya: menonton video → menguji campuran selama dua bulan → membuat blok → (setelah peringatan ilmuwan) membangun workshop. Jalan setapak adalah hasil yang sudah jadi.'),
  q(NEWS, 'plastic', "Tujuan & sikap penulis", "Why does the writer include Dr. Rina Wulandari's comments in the report?",
    ["To present a concern about the project's safety", 'To show that the project has failed', 'To explain how to make paving blocks', 'To advertise her university'],
    'Berita yang baik menampilkan sisi lain. Dr. Rina memuji tapi mengingatkan bahaya asap. Proyeknya tidak gagal; sekolah justru menanggapinya dengan membangun workshop.'),

  // ===== TEXT 3: INFORMATIONAL =====
  q(INFO, 'bees', 'Main idea & judul', 'What is the passage mainly about?',
    ['How honeybees tell each other where to find food', 'The life and career of Karl von Frisch', 'How honeybees make honey from nectar', 'Why honeybees need sunlight to survive'],
    'Teks dibuka dengan pertanyaan "how do they do it?" lalu menjelaskan waggle dance dan round dance. Von Frisch hanya disebut sebagai penemunya.'),
  q(INFO, 'bees', 'Detail', 'According to the passage, what does the length of the waggle run show?',
    ['How far away the food is', 'Which direction to fly', 'What kind of flowers they are', 'How much nectar is available'],
    'Paragraf 3: "The length of the waggle run gives information about distance". Arah ditunjukkan oleh arah lari lurusnya, bukan panjangnya.'),
  q(INFO, 'bees', 'Inference', 'Based on the passage, if a bee does its straight run directly DOWN the honeycomb, the food is most likely ...',
    ['in the direction opposite the sun', 'in the same direction as the sun', 'very close to the hive', 'inside the hive itself'],
    'Soal analisis: lurus ke atas = searah matahari, jadi lurus ke bawah = arah sebaliknya (membelakangi matahari). Makanan yang sangat dekat ditunjukkan dengan round dance, bukan waggle dance.'),
  q(INFO, 'bees', 'Vocabulary in context', 'The word "remarkable" in paragraph 5 is closest in meaning to ...',
    ['surprising and impressive', 'difficult to see', 'very old', 'dangerous'],
    '"remarkable" = luar biasa / patut dikagumi. Kalimat selanjutnya menjelaskan kenapa: lebah menerjemahkan posisi matahari di dalam sarang yang gelap.'),
  q(INFO, 'bees', 'NOT / EXCEPT', 'Which of the following is NOT mentioned as a way bees share information about food?',
    ['Making buzzing sounds of different lengths', 'The direction of a straight run', 'The smell of flowers on the dancing bee', 'Moving in small circles'],
    'Suara dengungan tidak disebut. Arah lari (waggle dance), bau bunga, dan gerakan melingkar (round dance) semuanya ada di teks.'),
  q(INFO, 'bees', 'Reference', '"... which helps its sisters recognise the right plants when they arrive." (paragraph 4)\nThe phrase "its sisters" refers to ...',
    ['the other bees from the same hive', 'the flowers in the field', 'the scientists who study bees', 'the two kinds of dances'],
    'Lebah pekerja dalam satu koloni semuanya betina dan bersaudara. "its sisters" = lebah lain dari sarang yang sama yang akan terbang mencari bunga.'),

  // ===== TEXT 4: BIOGRAPHY =====
  q(BIO, 'dewantara', "Tujuan & sikap penulis", 'What is the main purpose of the passage?',
    ['To describe the life and ideas of Ki Hajar Dewantara', 'To explain how National Education Day is celebrated', 'To criticise Dutch schools in the colonial era', 'To compare Taman Siswa with modern schools'],
    'Teks disusun kronologis: kelahiran, tulisan, pengasingan, Taman Siswa, gagasan mengajar, hingga menjadi menteri. Itu ciri teks biografi.'),
  q(BIO, 'dewantara', 'Detail', 'Why was Soewardi exiled to the Netherlands?',
    ['He wrote an article that angered the colonial government.', 'He refused to attend Dutch schools.', 'He founded the Taman Siswa school.', 'He changed his noble name.'],
    'Paragraf 3: artikel "If I Were a Dutchman" "made the authorities so angry that he was exiled". Taman Siswa dan pergantian nama terjadi SETELAH pengasingan.'),
  q(BIO, 'dewantara', 'Vocabulary in context', '"Instead of enjoying his privileges quietly, ..." (paragraph 2)\nThe word "privileges" is closest in meaning to ...',
    ['special advantages', 'difficulties', 'duties', 'close friends'],
    '"privileges" = hak istimewa. Konteksnya: sebagai bangsawan ia boleh masuk sekolah Belanda, sesuatu yang tidak bisa dilakukan kebanyakan anak Indonesia.'),
  q(BIO, 'dewantara', 'Sequence (urutan kejadian)', 'Which of these events happened FIRST?',
    ['He was exiled to the Netherlands.', 'He founded the Taman Siswa school.', 'He changed his name to Ki Hajar Dewantara.', 'He became Minister of Education.'],
    'Urutannya: diasingkan (1913) → mendirikan Taman Siswa (1922) dan berganti nama sekitar waktu itu → menjadi menteri setelah kemerdekaan.'),
  q(BIO, 'dewantara', 'Inference', 'What can be inferred about the article "If I Were a Dutchman"?',
    ['It pointed out the unfairness of the celebration by imagining himself as Dutch.', 'It supported the Dutch celebration of independence.', 'It praised France for its role in history.', 'It explained his plans for the Taman Siswa school.'],
    'Ia membayangkan dirinya orang Belanda yang akan malu meminta bangsa terjajah merayakan kemerdekaan bangsa lain. Itu sindiran untuk menunjukkan ketidakadilan, bukan dukungan.'),
  q(BIO, 'dewantara', "Tujuan & sikap penulis", "What is the author's attitude toward Ki Hajar Dewantara?",
    ['Admiring', 'Critical', 'Uninterested', 'Doubtful'],
    'Pilihan kata seperti "Rather than giving up", "still well known today", dan "continues to guide" menunjukkan penulis mengagumi tokohnya.'),
];

const SEED = 20270590;
const QUESTIONS = RAW.map((x, i) => ({ id: i + 1, ...x }));
const api = { TOPICS, PASSAGES, QUESTIONS, SEED };
if (typeof module !== 'undefined') module.exports = api;
if (typeof window !== 'undefined') window.QBANK4 = api;
})();
