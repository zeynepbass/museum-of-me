import type {
  Exhibition,
  GuestbookNote,
  Memory,
  Museum,
  User,
  WallColor,
} from '@/types/domain'

export const DEMO_CREDENTIALS = {
  email: 'defne@ornek.com',
  password: 'Muze2026!',
} as const

export const SEED_PASSWORD = DEMO_CREDENTIALS.password

const img = (name: string) => `/images/${name}.jpg`

type SeedUser = Omit<User, 'createdAt' | 'socials' | 'website' | 'location'> &
  Partial<Pick<User, 'socials' | 'website' | 'location'>> & { createdAt?: string }

function user(data: SeedUser): User {
  return {
    socials: [],
    website: '',
    location: '',
    createdAt: '2025-03-12T10:00:00.000Z',
    ...data,
  }
}

export const seedUsers: User[] = [
  user({
    id: 'u-defne',
    username: 'defneaksoy',
    email: DEMO_CREDENTIALS.email,
    fullName: 'Defne Aksoy',
    avatar: img('avatar-defne'),
    bio: 'Fotoğrafçıyım. Ege kıyılarını, şehirlerin akşam saatlerini ve insanların sakladığı küçük şeyleri belgeliyorum. Bu müze, o küçük şeylerin bende kalanları.',
    location: 'İzmir',
    website: 'https://defneaksoy.com',
    socials: [
      { kind: 'instagram', label: 'defneaksoy', url: 'https://instagram.com/defneaksoy' },
      { kind: 'website', label: 'defneaksoy.com', url: 'https://defneaksoy.com' },
      { kind: 'link', label: 'behance/defne', url: 'https://behance.net/defne' },
    ],
    createdAt: '2025-03-04T09:00:00.000Z',
  }),
  user({
    id: 'u-emre',
    username: 'emrekaya',
    email: 'emre@ornek.com',
    fullName: 'Emre Kaya',
    avatar: img('avatar-emre'),
    bio: 'Şehir plancısı. İstanbul’u semt semt yürüyerek öğreniyorum.',
    location: 'İstanbul',
  }),
  user({
    id: 'u-selin',
    username: 'selinari',
    email: 'selin@ornek.com',
    fullName: 'Selin Arı',
    avatar: img('avatar-selin'),
    bio: 'Mimar. Maket kokusunu hâlâ özlüyorum.',
    location: 'Ankara',
  }),
  user({
    id: 'u-zeynep',
    username: 'zeynepbas',
    email: 'zeynep@ornek.com',
    fullName: 'Zeynep Baş',
    avatar: img('avatar-zeynep'),
    bio: 'Dağcı, yazılımcı. Zirveler ve kod satırları arasında.',
    location: 'Trabzon',
  }),
  user({
    id: 'u-kerem',
    username: 'keremyilmaz',
    email: 'kerem@ornek.com',
    fullName: 'Kerem Yılmaz',
    avatar: null,
    bio: 'Uzun yolların insanı.',
  }),
  user({
    id: 'u-ada',
    username: 'adademir',
    email: 'ada@ornek.com',
    fullName: 'Ada Demir',
    avatar: null,
    bio: 'Ressam. Her yıl bir renk seçiyorum.',
  }),
  user({
    id: 'u-mert',
    username: 'mertsahin',
    email: 'mert@ornek.com',
    fullName: 'Mert Şahin',
    avatar: null,
    bio: 'Basamak basamak bir kariyer.',
  }),
  user({
    id: 'u-elif',
    username: 'elifkoc',
    email: 'elif@ornek.com',
    fullName: 'Elif Koç',
    avatar: null,
    bio: 'Annemin evinden kalan her şeyi saklıyorum.',
  }),
]

type SeedMemory = {
  title: string
  date: string
  location: string
  image: string
  imageAlt: string
  description: string
  isFeatured?: boolean
}

type SeedRoom = {
  title: string
  description: string
  wallColor: WallColor
  coverImage: string | null
  visitorCount: number
  memories: SeedMemory[]
}

type SeedMuseum = Omit<Museum, 'id' | 'userId' | 'createdAt' | 'updatedAt' | 'likedBy' | 'publishedAt'> & {
  ownerId: string
  likes: number
  createdAt: string
  rooms: SeedRoom[]
}

const LIKER_POOL = Array.from({ length: 400 }, (_, index) => `seed-visitor-${index}`)

const museums: SeedMuseum[] = [
  {
    ownerId: 'u-defne',
    slug: 'kiyidan-kiyiya',
    title: 'Kıyıdan Kıyıya',
    description:
      "İzmir'de geçen bir çocukluk, üç şehirde öğrencilik ve bir fotoğraf makinesiyle başlayan bir meslek.",
    welcome:
      'Bu müzede beş salon var. Kronolojik bir sırayla ilerliyorlar ama istediğin salondan başlayabilirsin. Her eserin yanındaki etiket, o anın kısa hikâyesini anlatıyor.',
    coverImage: img('travel-aegean-dusk'),
    category: 'travel',
    isPublic: true,
    isFeatured: true,
    visitorCount: 1284,
    likes: 212,
    createdAt: '2025-03-04T09:00:00.000Z',
    milestones: [
      { id: 'ms-1', year: '1993', title: "İzmir'de doğdum", description: 'Karşıyaka, deniz kenarında bir ev.', isMajor: false },
      { id: 'ms-2', year: '2011', title: "İstanbul'a taşındım", description: "Mimar Sinan'da fotoğraf bölümü.", isMajor: false },
      { id: 'ms-3', year: '2015', title: 'İlk sergi', description: "Ürgüp'te bir kafede altı fotoğraf.", isMajor: true },
      { id: 'ms-4', year: '2017', title: 'Kendi atölyem', description: "Kadıköy'de 14 metrekarelik karanlık oda.", isMajor: false },
      { id: 'ms-5', year: '2024', title: "İzmir'e dönüş", description: 'Kıyıdan kıyıya, yeniden.', isMajor: false },
    ],
    achievements: [
      { id: 'ac-1', title: 'Genç Fotoğrafçılar Ödülü, mansiyon', year: '2016' },
      { id: 'ac-2', title: '“Kıyı” kişisel sergisi, İzmir', year: '2022' },
      { id: 'ac-3', title: 'Bir doğa dergisinin kapak fotoğrafı', year: '2023' },
    ],
    goals: [
      { id: 'g-1', title: 'Kendi atölyemi açmak', status: 'done' },
      { id: 'g-2', title: 'Ege kıyılarını belgeleyen bir kitap', status: 'inProgress' },
      { id: 'g-3', title: "Lizbon'da bir yıl yaşamak", status: 'dream' },
    ],
    learning: [
      { id: 'l-1', title: 'Analog fotoğraf ve karanlık oda', detail: '2011 – 2013 · Üniversite' },
      { id: 'l-2', title: 'Belgesel anlatım', detail: '2018 · Atölye programı' },
      { id: 'l-3', title: 'Portekizce A2', detail: '2025 · Devam ediyor' },
    ],
    rooms: [
      {
        title: 'Çocukluk',
        description: "Karşıyaka'da bir apartman dairesi, balkonda kurutulan domatesler ve babamın eski fotoğraf makinesi.",
        wallColor: 'ivory',
        coverImage: img('memory-morning-light'),
        visitorCount: 1640,
        memories: [
          { title: 'Babaannemin balkonu', date: '1998-06-01', location: 'İzmir', image: img('memory-morning-light'), imageAlt: 'Duvara düşen sabah ışığı', description: 'Yaz sabahları balkona vuran ışık. Babaannem domatesleri bu ışıkta kuruturdu.' },
          { title: 'İlk mürekkep lekeleri', date: '2001-02-01', location: 'İzmir', image: img('art-ink-circles'), imageAlt: 'İç içe geçmiş mürekkep halkaları', description: 'Okuldan dönünce masada bıraktığım hokka devrilmişti. Lekeleri saklamak istedim.' },
          { title: 'Pazar sabahı', date: '2003-09-01', location: 'Karşıyaka', image: img('architecture-stairs'), imageAlt: 'Işık düşen beyaz merdiven', description: 'Apartmanın merdivenlerinde aşağı inen ışık. En sevdiğim saat.' },
          { title: 'Efes’te okul gezisi', date: '2009-05-01', location: 'Selçuk', image: img('architecture-colonnade'), imageAlt: 'Güneş ışığı alan kemerli bir revak', description: 'İlk fotoğraf makinem babamın eski makinesiydi. Bütün filmi sütunlara harcadım.' },
        ],
      },
      {
        title: 'İlk Yolculuklar',
        description: "Tek başına bindiğim ilk otobüsten Kapadokya'daki ilk sergime kadar. Bu salonda, dünyanın evden daha büyük olduğunu fark ettiğim yıllar var.",
        wallColor: 'burgundy',
        coverImage: img('travel-istanbul-silhouette'),
        visitorCount: 3120,
        memories: [
          { title: "Haliç'te bir akşam", date: '2012-10-01', location: 'İstanbul', image: img('travel-istanbul-silhouette'), imageAlt: "Gün batımında Haliç'ten İstanbul silueti", description: 'Okulun ilk haftası. Vapurdan inip karşıya yürürken şehrin bana ait olabileceğini ilk kez düşündüm.', isFeatured: true },
          { title: "Bodrum'da ilk yaz", date: '2014-07-01', location: 'Muğla', image: img('travel-aegean-dusk'), imageAlt: 'Gün batımında Ege denizi', description: 'Denizi ilk kez tek başıma gördüğüm akşam. Defterime “buraya döneceğim” yazdım.' },
          { title: 'Kapadokya yolu', date: '2015-05-01', location: 'Nevşehir', image: img('travel-desert-dunes'), imageAlt: 'Kum tepeleri', description: "Ürgüp'teki ilk sergiye giden otobüs. Camdan dışarıyı hiç izlemedim, fotoğrafları sıraladım." },
          { title: "Kaçkarlar'da sis", date: '2019-08-01', location: 'Rize', image: img('travel-mountains-mist'), imageAlt: 'Sisli dağ sıraları', description: 'Üç gün boyunca zirveyi göremedik. Dördüncü sabah sis kalktığında makinemde tek bir kare kalmıştı. Bu, o kare.', isFeatured: true },
        ],
      },
      {
        title: 'Atölye',
        description: 'Karanlık odada geçen geceler, ilk müşteriler ve ilk kez kendi adımla imzaladığım baskılar.',
        wallColor: 'verdigris',
        coverImage: img('memory-notebook-desk'),
        visitorCount: 2210,
        memories: [
          { title: 'İlk atölye defteri', date: '2017-03-01', location: 'Kadıköy', image: img('memory-notebook-desk'), imageAlt: 'Ahşap masada açık bir defter ve kahve', description: 'Her baskının pozlama süresini bu deftere yazdım. Kahve lekeleri de arşivin parçası.' },
          { title: 'Renk denemeleri', date: '2017-11-01', location: 'Kadıköy', image: img('art-geometric-composition'), imageAlt: 'Geometrik soyut kompozisyon', description: 'Bir müşteri afişi için yaptığım kompozisyon. Sonunda kendime sakladım.' },
          { title: 'Atölye duvarı', date: '2018-04-01', location: 'Kadıköy', image: img('art-color-field-stone'), imageAlt: 'Taş tonlarında renk alanı resmi', description: 'Duvarı üç kez boyadım. Bu ton, karanlık odadan çıkınca gözü dinlendiren tek renkti.' },
        ],
      },
      {
        title: 'Öğrendiklerim',
        description: 'Okullardan, atölyelerden ve yanlış pozlanmış filmlerden öğrendiğim her şey.',
        wallColor: 'sage',
        coverImage: img('art-ink-circles'),
        visitorCount: 1180,
        memories: [
          { title: 'Belgesel atölyesi', date: '2018-09-01', location: 'İstanbul', image: img('gallery-hall-ivory'), imageAlt: 'Duvarında üç eser asılı aydınlık bir galeri salonu', description: 'Bir hikâyeyi tek kareyle değil, bir dizi fotoğrafla anlatmayı burada öğrendim.' },
          { title: 'Jüri günü', date: '2013-06-01', location: 'İstanbul', image: img('gallery-corridor-stone'), imageAlt: 'Taş tonlu bir galeri koridoru', description: 'Portfolyomu ilk kez bir jüriye sundum. Eleştiriler hâlâ duvarımda asılı.' },
        ],
      },
      {
        title: 'Hedefler',
        description: 'Henüz yaşanmamış olanlar için ayrılmış salon. Gerçekleştikçe diğer salonlara taşınıyorlar.',
        wallColor: 'ochre',
        coverImage: img('travel-desert-dunes'),
        visitorCount: 960,
        memories: [
          { title: 'Kıyı kitabı için ilk maket', date: '2025-02-01', location: 'İzmir', image: img('art-color-field-burgundy'), imageAlt: 'Bordo ve toprak tonlarında renk alanı resmi', description: 'Ege kıyılarını belgeleyen kitabın kapağı için ilk renk denemesi.' },
        ],
      },
    ],
  },
  {
    ownerId: 'u-emre',
    slug: 'bir-sehri-sevmek',
    title: 'Bir Şehri Sevmek',
    description: 'İstanbul’u semt semt, mevsim mevsim sevmeyi öğrendiğim on iki yıl.',
    welcome: 'Her salon bir semt. Kadıköy’den başlayıp Haliç’te bitiyor.',
    coverImage: img('travel-istanbul-silhouette'),
    category: 'travel',
    isPublic: true,
    isFeatured: true,
    visitorCount: 984,
    likes: 140,
    createdAt: '2026-11-22T12:00:00.000Z',
    milestones: [],
    achievements: [],
    goals: [],
    learning: [],
    rooms: [
      {
        title: 'Haliç Akşamları',
        description: 'İşten dönüş yolunda her akşam aynı vapur, aynı ışık.',
        wallColor: 'burgundy',
        coverImage: img('travel-istanbul-silhouette'),
        visitorCount: 860,
        memories: [
          { title: 'Son vapur', date: '2014-11-01', location: 'İstanbul', image: img('travel-istanbul-silhouette'), imageAlt: 'İstanbul siluetinin gün batımı görünümü', description: 'Son vapuru kaçırmamak için koştuğum her akşamın hatırası.' },
          { title: 'Yokuşun başı', date: '2016-03-01', location: 'Galata', image: img('architecture-stairs'), imageAlt: 'Işık düşen beyaz merdiven', description: 'Galata’dan inen merdivenlerde bir mart sabahı.' },
        ],
      },
      {
        title: 'Kadıköy',
        description: 'Moda sahili, pazar kahvaltıları ve sahaf dükkânları.',
        wallColor: 'ivory',
        coverImage: img('memory-notebook-desk'),
        visitorCount: 540,
        memories: [
          { title: 'Sahaftan bir defter', date: '2013-09-01', location: 'Kadıköy', image: img('memory-notebook-desk'), imageAlt: 'Ahşap masada açık bir defter', description: 'Eski sahibinin notlarıyla aldığım ilk defter.' },
        ],
      },
    ],
  },
  {
    ownerId: 'u-selin',
    slug: 'mimarlik-okulu-yillari',
    title: 'Mimarlık Okulu Yılları',
    description: 'Maketler, jüri günleri ve stüdyoda sabahlanan geceler.',
    welcome: 'Dört yılın dört salonu. Kesik parmaklar dahil.',
    coverImage: img('architecture-colonnade'),
    category: 'education',
    isPublic: true,
    isFeatured: true,
    visitorCount: 812,
    likes: 96,
    createdAt: '2026-11-24T08:00:00.000Z',
    milestones: [],
    achievements: [],
    goals: [],
    learning: [],
    rooms: [
      {
        title: 'Jüri Günü',
        description: 'Panolar, eleştiriler ve sonrasındaki uzun sessizlik.',
        wallColor: 'sage',
        coverImage: img('gallery-corridor-stone'),
        visitorCount: 2301,
        memories: [
          { title: 'Revak çalışması', date: '2018-05-01', location: 'Ankara', image: img('architecture-colonnade'), imageAlt: 'Güneş ışığı alan kemerli bir revak', description: 'Işığın kemerlerden geçişini anlamak için bir hafta aynı revakta oturdum.' },
          { title: 'Koridor', date: '2019-01-01', location: 'Ankara', image: img('gallery-corridor-stone'), imageAlt: 'Taş tonlu bir galeri koridoru', description: 'Final projesinin giriş koridoru. Jüri burada beş dakika durdu.' },
        ],
      },
    ],
  },
  {
    ownerId: 'u-zeynep',
    slug: 'zirveye-giden-yol',
    title: 'Zirveye Giden Yol',
    description: 'Karadeniz yaylalarından ilk dört bin metreye uzanan bir yürüyüş.',
    welcome: 'Her salon bir zirve. Sırayla tırmanmanı öneririm.',
    coverImage: img('travel-mountains-mist'),
    category: 'sport',
    isPublic: true,
    isFeatured: true,
    visitorCount: 731,
    likes: 88,
    createdAt: '2026-11-25T08:00:00.000Z',
    milestones: [],
    achievements: [],
    goals: [],
    learning: [],
    rooms: [
      {
        title: 'Karadeniz Yazları',
        description: 'Yayla evleri, sis ve sabah çayları.',
        wallColor: 'sage',
        coverImage: img('gallery-room-sage'),
        visitorCount: 2874,
        memories: [
          { title: 'Sisin içinde', date: '2020-07-01', location: 'Rize', image: img('travel-mountains-mist'), imageAlt: 'Sisli dağ sıraları', description: 'Yaylaya çıktığımız ilk sabah, önümüzü göremedik.' },
          { title: 'Kamp sabahı', date: '2021-08-01', location: 'Artvin', image: img('memory-morning-light'), imageAlt: 'Duvara düşen sabah ışığı', description: 'Çadırın içine düşen ilk ışık.' },
        ],
      },
    ],
  },
  {
    ownerId: 'u-kerem',
    slug: 'colde-kirk-gun',
    title: 'Çölde Kırk Gün',
    description: 'Bir sırt çantası ve kırk gün süren bir çöl yolculuğu.',
    welcome: 'Kum, rüzgâr ve sessizlik. Yavaş gez.',
    coverImage: img('travel-desert-dunes'),
    category: 'travel',
    isPublic: true,
    isFeatured: false,
    visitorCount: 402,
    likes: 41,
    createdAt: '2026-11-26T08:00:00.000Z',
    milestones: [],
    achievements: [],
    goals: [],
    learning: [],
    rooms: [
      {
        title: 'Kum Tepeleri',
        description: 'Gün doğumundan gün batımına aynı tepeler, farklı renkler.',
        wallColor: 'ochre',
        coverImage: img('travel-desert-dunes'),
        visitorCount: 410,
        memories: [
          { title: 'Yirminci gün', date: '2023-03-01', location: 'Vadi', image: img('travel-desert-dunes'), imageAlt: 'Kum tepeleri', description: 'Yolun yarısı. Su hesabını ilk kez doğru yaptım.' },
        ],
      },
    ],
  },
  {
    ownerId: 'u-ada',
    slug: 'renklerle-bir-yil',
    title: 'Renklerle Bir Yıl',
    description: 'Her ay tek bir renkle çalıştığım bir yılın resimleri.',
    welcome: 'On iki ay, on iki renk. Bu salonlar onların bir kısmı.',
    coverImage: img('art-geometric-composition'),
    category: 'art',
    isPublic: true,
    isFeatured: false,
    visitorCount: 655,
    likes: 77,
    createdAt: '2026-11-20T08:00:00.000Z',
    milestones: [],
    achievements: [],
    goals: [],
    learning: [],
    rooms: [
      {
        title: 'İlk Sergim',
        description: 'Küçük bir galeride, büyük bir heyecanla.',
        wallColor: 'ivory',
        coverImage: img('gallery-hall-ivory'),
        visitorCount: 1986,
        memories: [
          { title: 'Bordo ay', date: '2024-01-01', location: 'İzmir', image: img('art-color-field-burgundy'), imageAlt: 'Bordo ve toprak tonlarında renk alanı resmi', description: 'Ocak ayının rengi. Kış boyunca sadece bu tonla çalıştım.' },
          { title: 'Geometri', date: '2024-04-01', location: 'İzmir', image: img('art-geometric-composition'), imageAlt: 'Geometrik soyut kompozisyon', description: 'Nisan’da renkler kesişmeye başladı.' },
          { title: 'Mürekkep', date: '2024-09-01', location: 'İzmir', image: img('art-ink-circles'), imageAlt: 'İç içe geçmiş mürekkep halkaları', description: 'Eylül’de fırçayı bırakıp mürekkebe döndüm.' },
        ],
      },
    ],
  },
  {
    ownerId: 'u-mert',
    slug: 'basamaklar',
    title: 'Basamaklar',
    description: 'Stajyerlikten ekip liderliğine, her basamağın bir hikâyesi var.',
    welcome: 'Merdivenden çıkar gibi gez.',
    coverImage: img('architecture-stairs'),
    category: 'career',
    isPublic: true,
    isFeatured: false,
    visitorCount: 318,
    likes: 22,
    createdAt: '2026-11-15T08:00:00.000Z',
    milestones: [],
    achievements: [],
    goals: [],
    learning: [],
    rooms: [
      {
        title: 'İlk İş Günü',
        description: 'Yanlış kata çıktığım sabah.',
        wallColor: 'verdigris',
        coverImage: img('architecture-stairs'),
        visitorCount: 300,
        memories: [
          { title: 'Merdivenler', date: '2016-09-01', location: 'İstanbul', image: img('architecture-stairs'), imageAlt: 'Işık düşen beyaz merdiven', description: 'Asansörü beklemek yerine merdivenden çıktığım ilk gün.' },
        ],
      },
    ],
  },
  {
    ownerId: 'u-elif',
    slug: 'annemin-evi',
    title: 'Annemin Evi',
    description: 'Annemin evinden kalan eşyalar ve onların anlattıkları.',
    welcome: 'Kapıdan girer girmez sabah ışığı karşılar seni.',
    coverImage: img('memory-morning-light'),
    category: 'family',
    isPublic: true,
    isFeatured: false,
    visitorCount: 529,
    likes: 64,
    createdAt: '2026-11-10T08:00:00.000Z',
    milestones: [],
    achievements: [],
    goals: [],
    learning: [],
    rooms: [
      {
        title: 'Salon',
        description: 'Annemin her sabah perdeleri açtığı oda.',
        wallColor: 'ivory',
        coverImage: img('memory-morning-light'),
        visitorCount: 520,
        memories: [
          { title: 'Perde aralığı', date: '1995-04-01', location: 'Bursa', image: img('memory-morning-light'), imageAlt: 'Duvara düşen sabah ışığı', description: 'Annem perdeyi tam bu kadar aralık bırakırdı.' },
        ],
      },
    ],
  },
]

export type SeedData = {
  users: User[]
  museums: Museum[]
  exhibitions: Exhibition[]
  memories: Memory[]
  guestbook: GuestbookNote[]
}

export function buildSeed(): SeedData {
  const result: SeedData = {
    users: seedUsers.map((entry) => ({ ...entry, socials: [...entry.socials] })),
    museums: [],
    exhibitions: [],
    memories: [],
    guestbook: [],
  }

  museums.forEach((entry, museumIndex) => {
    const museumId = `m-${entry.slug}`
    const { ownerId, likes, rooms, ...museumData } = entry
    result.museums.push({
      ...museumData,
      id: museumId,
      userId: ownerId,
      likedBy: LIKER_POOL.slice(0, likes),
      publishedAt: entry.isPublic ? entry.createdAt : null,
      updatedAt: entry.createdAt,
    })

    rooms.forEach((room, roomIndex) => {
      const exhibitionId = `e-${museumIndex}-${roomIndex}`
      const { memories, ...roomData } = room
      result.exhibitions.push({
        ...roomData,
        id: exhibitionId,
        museumId,
        position: roomIndex,
        createdAt: entry.createdAt,
      })
      memories.forEach((memory, memoryIndex) => {
        result.memories.push({
          id: `mem-${museumIndex}-${roomIndex}-${memoryIndex}`,
          exhibitionId,
          title: memory.title,
          description: memory.description,
          image: memory.image,
          imageAlt: memory.imageAlt,
          date: memory.date,
          location: memory.location,
          isFeatured: memory.isFeatured ?? false,
          position: memoryIndex,
          createdAt: entry.createdAt,
        })
      })
    })
  })

  result.guestbook.push(
    {
      id: 'gb-1',
      museumId: 'm-kiyidan-kiyiya',
      userId: 'u-emre',
      message: 'İlk Yolculuklar salonu çok iyi. Haliç fotoğrafının hikâyesini okuyunca ben de eski defterlerimi açtım.',
      createdAt: '2026-11-25T18:00:00.000Z',
    },
    {
      id: 'gb-2',
      museumId: 'm-kiyidan-kiyiya',
      userId: 'u-selin',
      message: 'Salon planı fikrine bayıldım. Atölye salonunun rengi tam olması gerektiği gibi.',
      createdAt: '2026-11-20T10:00:00.000Z',
    },
    {
      id: 'gb-3',
      museumId: 'm-kiyidan-kiyiya',
      userId: 'u-zeynep',
      message: 'Lizbon hayali gerçekleşince o salonu da görmek istiyorum.',
      createdAt: '2026-11-06T10:00:00.000Z',
    },
  )

  return result
}
