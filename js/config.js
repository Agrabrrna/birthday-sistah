// SEMUA konten personal ada di file ini. Ganti teks dan foto di sini saja.
// Foto: letakkan file di assets/images/memories/ lalu sesuaikan "src" dan "alt".
const CONFIG = {
  recipientName: "Mahisa Deya Inge Kanaya",
  senderName: "adekmu yang ga pinter bikin kado",

  welcome: {
    title: "A lil' birthday moment, just for you",
    subtitle: "Cake, core memories, and all the love you deserve.",
    startButton: "Start",
  },

  birthday: {
    greeting: "Selamat ulang tahun, mbak.",
    photo: "assets/images/memories/ingebesar.jpg",
    lines: [
      "Hari ini langit terasa sedikit lebih terang,",
      "Karena dunia sedang merayakan seseorang yang baik hati.",
      "Hope you’re happy with my gift, walau yang enggak seberapa ini.",
    ],
  },

  // Ganti src dengan foto asli, mis. "assets/images/memories/foto-1.webp".
  // Jika src null, ditampilkan placeholder bernomor sampai foto diisi.
  memories: [
    { src: "assets/images/memories/abahbunda.jpg", caption: "Such a warm photo, isn't it?", alt: "Foto kenangan 1" },
    { src: "assets/images/memories/bersamakusink.jpg", caption: "Kamu dengan kusink", alt: "Foto kenangan 2" },
    { src: "assets/images/memories/senyum.jpg", caption: "Waw, teteh manis syekali senyumnya dan heartwarming smilenya", alt: "Foto kenangan 3" },
    { src: "assets/images/memories/fotokita.jpg", caption: "Kita jarang foto berdua. jadi, yah adanya cuman ini", alt: "Foto kenangan 4" },
    { src: "assets/images/memories/senyum2.jpg", caption: "A smile that warms the heart", alt: "Foto kenangan 5" },
    { src: "assets/images/memories/wisuda.jpg", caption: "Ini kamu di wisuda cakep banget, soon aku yang wisuda", alt: "Foto kenangan 6" },
  ],

  letter: [
    "Selamat bertambah usia mba. banyak hal yang udah mbak lewati sampai akhirnya bisa berada di titik ini. Di antara banyak hal yang ingin aku ucapkan, ada satu hal yang paling ingin kusampaikan: terima kasih karena telah hadir sebagai kakakku.",
    "Semoga hal-hal yang selama ini mbak usahakan bisa menemukan hasil terbaiknya. Semoga selalu dikelilingi orang-orang yang tulus, dipertemukan dengan banyak kebahagiaan kecil, dan enggak pernah kehilangan alasan untuk tersenyum.",
    "Kalau suatu hari semuanya terasa berat, semoga mbak ingat kalau mbak enggak harus selalu baik-baik saja. Tidak apa-apa untuk istirahat, bingung, atau bahkan merasa tertinggal. Mba punya waktu sendiri, jadi jangan terlalu sering membandingkan perjalanan mbak dengan orang lain.",
    "Terima kasih sudah menjadi bagian dari cerita dan hari-hari yang ada. Aku harap di usia 24 ini, mbak bisa lebih banyak menemukan hal yang membuat mbak bahagia, lebih sedikit memikirkan hal yang menyakitkan, dan semakin menyayangi diri sendiri.",
    "Terima kasih sudah menjadi sosok yang baik, yang tanpa sadar bisa memberikan banyak pelajaran. Maaf kalau belum bisa jadi adik yang dapat membalas semua kebaikan dan perhatian yang mbak kasih.",
    "Pokoknya, semoga dunia memperlakukan mbak dengan baik. You deserve so many good things. Happy 24th birthday in advance!",
  ],

  gifts: [
    {
      title: "Kado Pertama",
      icon: "flower",
      // Buket bunga dari foto (assets/images/ui/bouquet.jpg).
      flowerPhoto: "assets/images/ui/bouquet.jpg",
      message: "Ini kado pertama gw kasih bunga ya, walau cuman tampilan doang, ehe. Kalau bunga saja punya banyak warna, semoga hidup mba juga dipenuhi banyak alasan untuk bahagia. Jangan pernah berhenti berharap, ya.",
    },
    {
      title: "Kado Kedua",
      icon: "cake",
          cake: true,
          message: "Birthday cake to someone who deserves all the beautiful things in life, before turn off the candles, don't forget to make a wish. May this year bring you more happiness than you imagined, more love than you expected, and more beautiful moments than you could ever count.",
        },
    {
      title: "Kado Terakhir",
      icon: "small",
      // Ganti photo dengan foto kejutan, mis. "assets/images/memories/kejutan.webp"
      photo: "assets/images/memories/ingekecil2.jpg",
      message: "Mungkin mbak enggak sadar, tetapi kehadiran mu bisa memberikan kesan baik untuk orang-orang di sekitar termasuk aku. Terima kasih sudah menjadi sosok pelindungku. Tapi, sudah saatnya bukan? sekarang aku yang harus melindungi kalian. ",
    },
  ],

  // Hadiah rahasia: pesan ulang tahun yang dibayangkan dari seorang ayah.
  secretGift: {
    contactName: "Abah",
    photo: "assets/images/ui/fotoabah.jpg",
    messages: [
      "Nduk, selamat ulang tahun, ya sayang. Andai Abah bisa ada di samping nduk hari ini, Abah ingin peluk nduk erat.",
      "Abah selalu bangga melihat nduk bertahan, tumbuh, dan terus melangkah, bahkan saat hidup terasa berat.",
      "Kalau hari ini rasa rindu datang, tak apa. Nduk boleh merindukan Abah sekaligus tetap menemukan bahagia.",
      "Meski Abah tak lagi menemani nduk seperti dulu, kasih sayang dan semua kenangan kita akan selalu menjadi bagian dari dirimu.",
      "Jaga diri baik-baik, ya Nduk. Bahagialah tanpa merasa bersalah. Selamat bertambah usia anak abah yang paling cantik. Abah menyayangi nduk, selalu. 🤍",
    ],
  },

  endingPhoto: "assets/images/memories/ingekecil.png",
  ending: [
    "And finally, here we are, at the end of this little journey.",
    "Mba, mungkin halaman ini sederhana dan ga seberapa dibandingkan dengan banyak hal lain yang mbak dapatkan. Tapi ku berharap, setidaknya ada sedikit senyum yang muncul ketika mbak membacanya.",
    "Kalau suatu hari nanti kita sibuk dengan jalan masing-masing, aku berharap semoga kita tetap menjadi bagian kecil dari cerita baik yang pernah kita temui dalam hidup.",
    "So, here’s to 24. More laughter, more beautiful memories, more unexpected happiness, and more reasons to be proud of yourself.",
    "Hope this birthday leaves you with the kind of core memories that stay forever.",
    "Happy 24th birthday, Mba.",
    "With lots of warmth, from someone who’s always rooting for you.",
  ],
  endingSignature: "-adek",
    // Foto besar di bagian ending. Kosongkan dengan "" untuk menyembunyikan.

  music: {
    // Video dari brief: https://youtu.be/kiTSuy6kwAc ("Coming Up Roses" loop).
    // Sudah diuji bisa di-embed dan berputar di Chrome asli.
    videoId: "kiTSuy6kwAc",
    title: "Coming Up Roses · Harry Styles",
    fallbackUrl: "https://youtu.be/kiTSuy6kwAc",
  },
};