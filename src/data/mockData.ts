import { 
  SongProject, 
  MediaAsset, 
  ReviewItem, 
  FinalDeliverable, 
  ActivityLog, 
  StorageNode 
} from '../types';

export const CHOIR_SOUNDSTAGE_IMAGE = '/src/assets/images/fnot_eotc_choir_soundstage_1794232568718.jpg';
export const BEGENA_STUDIO_IMAGE = '/src/assets/images/fnot_begena_candlelight_studio_1794232568690.jpg';
export const CHURCH_CROSS_IMAGE = '/src/assets/images/fnot_church_cross_cinematic_1794232569761.jpg';
export const VOCALIST_MONITOR_IMAGE = '/src/assets/images/fnot_eotc_vocalist_camera_monitor_1794232570185.jpg';

export const INITIAL_PROJECTS: SongProject[] = [
  {
    id: 'FN-2026-089',
    title: 'Ney Ney Mariam',
    amharicTitle: 'ነይ ነይ ማርያም',
    artist: 'Zemarit Martha Hailu & Fnote Tsedik Choir',
    creator: 'Dawit Mengistu (Camera & Editing Lead)',
    coverImage: CHOIR_SOUNDSTAGE_IMAGE,
    heroImage: CHOIR_SOUNDSTAGE_IMAGE,
    category: 'Saint Mary Hymns',
    stage: 'POST-PRODUCTION',
    progress: 78,
    creationDate: '2026-09-14',
    lastUpdated: '2026-11-08',
    description: 'A reverent Ethiopian Orthodox Tewahedo Marian mezmur celebrating the intercession of the Virgin Mary. Filmed on ARRI Alexa Mini LF with liturgical Tsenatsil brass sistrums, sacred Kebero drums, and candlelit choir harmonies.',
    assignedDepartments: [
      'Camera & Editing',
      'Editorial & Finishing',
      'Sound & Liturgical Audio',
      'Lighting & Candlelight Grip',
      'Spiritual Council & Review'
    ],
    director: 'Dn. Nahom Berhanu',
    leadCinematographer: 'Dawit Mengistu',
    leadEditor: 'Abel Tesfaye',
    cameraPackage: 'ARRI Alexa Mini LF + Atlas Orion Anamorphic 2x Prime Set',
    aspectRatio: '2.39:1 CinemaScope',
    resolution: '4448 x 1856 (4.5K Open Gate)',
    targetReleaseDate: '2026-12-05',
    schedule: [
      { id: 's1', milestone: 'Entoto Maryam Sanctuary Scout & Lens Flare Test', date: '2026-09-20', location: 'Entoto St. Mary Monastery', status: 'Completed', notes: 'Verified candle flicker characteristics and natural gold highlights.' },
      { id: 's2', milestone: 'Choir & Liturgical Kebero Soundstage Shoot', date: '2026-10-02', location: 'FNOT Tsdeik Sacred Stage A', status: 'Completed', notes: '4 camera rolls offloaded; authentic white netela embroidery captured.' },
      { id: 's3', milestone: 'Monastery Twilight & Incense Vigils', date: '2026-10-18', location: 'Debre Libanos Historic Courtyard', status: 'Completed', notes: 'Atmospheric incense smoke backlit with warm 3200K tungsten fresnels.' },
      { id: 's4', milestone: 'Editorial Picture Lock & Gold Cross Color Grading', date: '2026-11-04', location: 'Edit Suite 01 (DaVinci Resolve)', status: 'Current', notes: 'FNOT Tsdeik Sacred Gold Print LUT applied; fine-tuning candle glow on choir faces.' },
      { id: 's5', milestone: 'Fnote Tsedik YouTube Master Delivery & Vault Archival', date: '2026-11-28', location: 'FNOT Archival Vault & YouTube Release', status: 'Upcoming', notes: 'LTO-9 tape backup and 4K ProRes 4444 XQ master export.' }
    ],
    departmentAssignments: [
      { name: 'Camera & Editing', lead: 'Dawit Mengistu', status: 'In Progress' },
      { name: 'Editorial & Finishing', lead: 'Meron Alemayehu', status: 'In Progress' },
      { name: 'Liturgical Sound Post', lead: 'Dn. Ermias Kebede', status: 'In Progress' },
      { name: 'Candlelight & Grip', lead: 'Yared Tadesse', status: 'Completed' },
      { name: 'Spiritual Review Council', lead: 'Kesis Solomon', status: 'In Progress' }
    ],
    notes: [
      'Choir Habesha netela robes require soft highlight roll-off in candlelit scenes; curve adjusted in Node 04.',
      'Kebero drum resonance in Roll 03-C synchronized with 96kHz boom recording.',
      'Editorial pass v2.1 submitted to Spiritual Council for liturgical verification.'
    ]
  },
  {
    id: 'FN-2026-092',
    title: 'Ye Dawit Begena',
    amharicTitle: 'የዳዊት በገና (ጌታ ሆይ ባንተ)',
    artist: 'Zemari Yilma Hailu',
    creator: 'Dawit Mengistu',
    coverImage: BEGENA_STUDIO_IMAGE,
    heroImage: BEGENA_STUDIO_IMAGE,
    category: 'Begena Sacred Hymns',
    stage: 'PRODUCTION',
    progress: 45,
    creationDate: '2026-10-05',
    lastUpdated: '2026-11-09',
    description: 'Contemplative Begena mezmur (Harp of King David) played in ancient church prayer sanctuary. Captured with authentic 10-string acoustic Begena, hand-painted Ge’ez Birana parchment, and warm beeswax candlelight.',
    assignedDepartments: [
      'Camera & Editing',
      'Lighting & Candlelight Grip',
      'Art Direction & Church Artifacts',
      'Acoustic Sacred Sound'
    ],
    director: 'Dn. Kalkidan Girma',
    leadCinematographer: 'Dawit Mengistu',
    leadEditor: 'Abel Tesfaye',
    cameraPackage: 'RED V-Raptor 8K VV + Canon K35 Vintage Primes',
    aspectRatio: '2.00:1 Univisium',
    resolution: '8192 x 4320 (8K DCI)',
    targetReleaseDate: '2026-12-22',
    schedule: [
      { id: 'an1', milestone: 'Acoustic Begena Sanctuary Test', date: '2026-10-12', location: 'FNOT Acoustic Chamber', status: 'Completed' },
      { id: 'an2', milestone: 'Shoot Day 1: Candlelight Begena Plucking', date: '2026-11-06', location: 'Holy Trinity Monastery Cell', status: 'Completed', notes: '4.2 TB 8K REDCODE raw offloaded; intimate macro shots of strings.' },
      { id: 'an3', milestone: 'Shoot Day 2: Ancient Ge’ez Manuscript Vignettes', date: '2026-11-12', location: 'Debre Damo Manuscript Room Set', status: 'Upcoming', notes: 'Dual-camera macro lighting on illuminated icon pages.' },
      { id: 'an4', milestone: 'Editorial Assembly & Sacred Sound Sync', date: '2026-11-20', location: 'Edit Suite 02', status: 'Upcoming' },
      { id: 'an5', milestone: 'Fnote Tsedik Broadcast Delivery', date: '2026-12-15', location: 'Archive Vault', status: 'Upcoming' }
    ],
    departmentAssignments: [
      { name: 'Camera & Editing', lead: 'Dawit Mengistu', status: 'In Progress' },
      { name: 'Lighting & Grip', lead: 'Yared Tadesse', status: 'In Progress' },
      { name: 'Artifact Preservation', lead: 'Hanna Solomon', status: 'In Progress' },
      { name: 'Editorial', lead: 'Abel Tesfaye', status: 'Standby' }
    ],
    notes: [
      'Begena gut strings vibration captured at 48fps slow motion for contemplative cinematic transcendence.',
      'Camera team scheduled for 18:00 call time for golden beeswax candle warmth.'
    ]
  },
  {
    id: 'FN-2026-084',
    title: 'Meskelu Selam Naw',
    amharicTitle: 'መስቀሉ ሰላም ነው',
    artist: 'Kesis Ashenafi & Debre Roha Choir',
    creator: 'Dawit Mengistu',
    coverImage: CHURCH_CROSS_IMAGE,
    heroImage: CHURCH_CROSS_IMAGE,
    category: 'Feasts & Epiphany',
    stage: 'FINAL ARCHIVE',
    progress: 100,
    creationDate: '2026-07-10',
    lastUpdated: '2026-10-30',
    description: 'Grand feast mezmur celebrating the Finding of the True Cross (Meskel). Filmed at the monolithic rock-hewn churches of Lalibela with ordained clergy, ceremonial umbrellas, and golden processional crosses.',
    assignedDepartments: [
      'Camera & Editing',
      'Editorial & Finishing',
      'Archival & Preservation'
    ],
    director: 'Biniyam Assefa',
    leadCinematographer: 'Dawit Mengistu',
    leadEditor: 'Meron Alemayehu',
    cameraPackage: 'ARRI Alexa 35 + Cooke S4/i Prime Lenses',
    aspectRatio: '1.85:1 Academy Flat',
    resolution: '4096 x 2214 (4K DCI)',
    targetReleaseDate: '2026-10-25',
    schedule: [
      { id: 'se1', milestone: 'Lalibela Rock-Hewn Courtyard Procession', date: '2026-08-01', location: 'Bete Giyorgis & Bete Maryam', status: 'Completed' },
      { id: 'se2', milestone: 'Priestly Blessing & Kebero Woreb Hymns', date: '2026-08-20', location: 'Roha Monolithic Court', status: 'Completed' },
      { id: 'se3', milestone: '4K Color Grading & Lalibela Sunset Palette', date: '2026-09-15', location: 'FNOT Grading Theater', status: 'Completed' },
      { id: 'se4', milestone: 'Preserved to Dual LTO-9 Tape & Fnote Vault', date: '2026-10-28', location: 'FNOT Tsdeik Secure Vault', status: 'Completed' }
    ],
    departmentAssignments: [
      { name: 'Camera & Editing', lead: 'Dawit Mengistu', status: 'Completed' },
      { name: 'Editorial & Finishing', lead: 'Meron Alemayehu', status: 'Completed' },
      { name: 'Archival & Preservation', lead: 'Tewodros Kassaye', status: 'Completed' }
    ],
    notes: [
      'Preservation package verified with xxHash64 checksums.',
      'Archived master tape: LTO9-FN-084-MESKEL-A and mirror clone B.'
    ]
  },
  {
    id: 'FN-2026-094',
    title: 'Yidres Le Gebriel',
    amharicTitle: 'ይድረስ ለገብርኤል',
    artist: 'Zemari Tewodros Yosef',
    creator: 'Dawit Mengistu',
    coverImage: VOCALIST_MONITOR_IMAGE,
    heroImage: VOCALIST_MONITOR_IMAGE,
    category: 'Saint Michael & Angels',
    stage: 'PRE-PRODUCTION',
    progress: 15,
    creationDate: '2026-11-01',
    lastUpdated: '2026-11-09',
    description: 'Devotional hymn in honor of Archangel Gabriel (ቅዱስ ገብርኤል). Registered on the Pending Site for camera gear reservations and Kullubi Gabriel pilgrimage shoot permits.',
    assignedDepartments: [
      'Camera & Editing',
      'Art Direction & Church Vestments'
    ],
    director: 'Dn. Liya Worku',
    leadCinematographer: 'Dawit Mengistu',
    leadEditor: 'Abel Tesfaye',
    cameraPackage: 'Sony FX9 + Zeiss Supreme Primes',
    aspectRatio: '1.66:1 European Widescreen',
    resolution: '3840 x 2160 (4K UHD)',
    targetReleaseDate: '2027-01-15',
    schedule: [
      { id: 'en1', milestone: 'Pending Site Clearance & Shot List Review', date: '2026-11-10', location: 'Camera Dept Prep Room', status: 'Current', notes: 'Lens package check and church courtyard lighting clearance.' },
      { id: 'en2', milestone: 'Sanctuary Icon Backdrop & Candle Placement', date: '2026-11-22', location: 'FNOT Soundstage A', status: 'Upcoming' },
      { id: 'en3', milestone: 'Principal Mezmur Photography (2 Days)', date: '2026-12-04', location: 'Entoto St. Gabriel & Studio', status: 'Upcoming' }
    ],
    departmentAssignments: [
      { name: 'Camera & Editing', lead: 'Dawit Mengistu', status: 'Ready' },
      { name: 'Art Direction', lead: 'Hanna Solomon', status: 'In Progress' }
    ],
    notes: [
      'Project waiting for camera equipment check-out voucher approval on Pending Site.'
    ]
  },
  {
    id: 'FN-2026-088',
    title: 'Tewahedo Haymanote',
    amharicTitle: 'ተዋሕዶ ሃይማኖቴ (የአባቶቼ ርስት)',
    artist: 'Fnote Tsedik Sunday School Youth Choir',
    creator: 'Dawit Mengistu',
    coverImage: CHOIR_SOUNDSTAGE_IMAGE,
    heroImage: CHOIR_SOUNDSTAGE_IMAGE,
    category: 'Sunday School Choir',
    stage: 'POST-PRODUCTION',
    progress: 85,
    creationDate: '2026-08-25',
    lastUpdated: '2026-11-07',
    description: 'Soul-stirring Sunday school youth choir mezmur celebrating the Orthodox Tewahedo faith, recorded with traditional Woreb steps, liturgical drums, and 120fps slow-motion Tsenatsil swings.',
    assignedDepartments: [
      'Camera & Editing',
      'Editorial & Finishing',
      'Education & Sunday School Training',
      'VFX & Cleanup'
    ],
    director: 'Dn. Binyam Assefa',
    leadCinematographer: 'Dawit Mengistu',
    leadEditor: 'Meron Alemayehu',
    cameraPackage: 'RED V-Raptor 8K (High-Speed 120fps) + Cooke Anamorphic',
    aspectRatio: '2.39:1 CinemaScope',
    resolution: '8192 x 3456 (8K Widescreen)',
    targetReleaseDate: '2026-11-30',
    schedule: [
      { id: 'ye1', milestone: 'Choir Woreb Liturgical Rehearsal', date: '2026-09-02', location: 'Fnote Tsedik Sunday School Hall', status: 'Completed' },
      { id: 'ye2', milestone: 'Principal High-Speed Photography with Kebero', date: '2026-09-18', location: 'Debre Berhan Selassie Cathedral Courtyard', status: 'Completed' },
      { id: 'ye3', milestone: 'Editorial Cut v2.0 (Sunday School Review)', date: '2026-10-24', location: 'FNOT Editing Lab', status: 'Completed' },
      { id: 'ye4', milestone: 'Final Color Pass & Audio Dubbing', date: '2026-11-05', location: 'Grading Suite', status: 'Current' }
    ],
    departmentAssignments: [
      { name: 'Camera & Editing', lead: 'Dawit Mengistu', status: 'Completed' },
      { name: 'Editorial & Finishing', lead: 'Meron Alemayehu', status: 'In Progress' },
      { name: 'Sunday School Training', lead: 'Sara Haile', status: 'Completed' }
    ],
    notes: [
      '120fps slow-motion offload of Tsenatsil brass glistening took 6 hours; all checksums passed.',
      'Editorial version 2.4 in final review for Fnote Tsedik YouTube broadcast.'
    ]
  },
  {
    id: 'FN-2026-077',
    title: 'Egzio Maharene',
    amharicTitle: 'እግዚኦ መሐረነ (የዐቢይ ጾም ዜማ)',
    artist: 'Liqe Mezemiran Yared & St. Yared Choir',
    creator: 'Dawit Mengistu',
    coverImage: BEGENA_STUDIO_IMAGE,
    heroImage: BEGENA_STUDIO_IMAGE,
    category: 'Lent & Repentance',
    stage: 'FINAL ARCHIVE',
    progress: 100,
    creationDate: '2026-05-18',
    lastUpdated: '2026-09-15',
    description: 'Deep liturgical Saint Yared Ge’ez chants and bamboo Washint flute for the Great Lent fasting period (ዐቢይ ጾም). Captured in monochrome and warm gold sepia tones.',
    assignedDepartments: [
      'Camera & Editing',
      'Editorial & Finishing',
      'Liturgical Sound & Chants',
      'Archival & Preservation'
    ],
    director: 'Dn. Nahom Berhanu',
    leadCinematographer: 'Dawit Mengistu',
    leadEditor: 'Abel Tesfaye',
    cameraPackage: 'ARRI Alexa Mini LF + Leica Summilux-C Primes',
    aspectRatio: '1.33:1 Vintage Pillarbox',
    resolution: '4448 x 3336 (Open Gate)',
    targetReleaseDate: '2026-09-10',
    schedule: [
      { id: 'tz1', milestone: 'Live Monastic Ge’ez Deggwa Session', date: '2026-06-04', location: 'FNOT Historic Sanctuary Set', status: 'Completed' },
      { id: 'tz2', milestone: 'Monochrome Candlelight Grading', date: '2026-07-15', location: 'DaVinci Suite', status: 'Completed' },
      { id: 'tz3', milestone: 'Archival Ingestion & Ge’ez Metadata Tagging', date: '2026-09-10', location: 'Cold Vault', status: 'Completed' }
    ],
    departmentAssignments: [
      { name: 'Camera & Editing', lead: 'Dawit Mengistu', status: 'Completed' },
      { name: 'Editorial & Finishing', lead: 'Abel Tesfaye', status: 'Completed' },
      { name: 'Archival & Preservation', lead: 'Tewodros Kassaye', status: 'Completed' }
    ],
    notes: [
      'Complete project files, EDL, XML, audio stems and 12-bit RAW preserved in deep archive.'
    ]
  },
  {
    id: 'FN-2026-095',
    title: 'Mariam Fidel Nat',
    amharicTitle: 'ማርያም ፊደል ናት (የሕይወት መጽሐፍ)',
    artist: 'Zemarit Zerfe Kebede & Zemari Bereket',
    creator: 'Dawit Mengistu',
    coverImage: VOCALIST_MONITOR_IMAGE,
    heroImage: VOCALIST_MONITOR_IMAGE,
    category: 'Saint Mary Hymns',
    stage: 'PRE-PRODUCTION',
    progress: 20,
    creationDate: '2026-11-03',
    lastUpdated: '2026-11-09',
    description: 'Theological Marian mezmur celebrating Saint Mary as the Living Tablet of Life. Scripted for cinematic filming between Axum Tsion sanctuary and Debre Damo cliffs.',
    assignedDepartments: [
      'Camera & Editing',
      'Lighting & Grip',
      'Traditional Netela & Wardrobe'
    ],
    director: 'Dn. Kalkidan Girma',
    leadCinematographer: 'Dawit Mengistu',
    leadEditor: 'Meron Alemayehu',
    cameraPackage: 'ARRI Alexa 35 + Cooke Panchro/i Classic Primes',
    aspectRatio: '2.39:1 CinemaScope',
    resolution: '4608 x 2592 (4.6K ARRIRAW)',
    targetReleaseDate: '2027-02-14',
    schedule: [
      { id: 'fw1', milestone: 'Registered on Pending Site', date: '2026-11-04', location: 'Production Portal', status: 'Completed' },
      { id: 'fw2', milestone: 'Sanctuary Permits & Camera Call Sheet', date: '2026-11-15', location: 'Axum Tsion & Studio', status: 'Current' },
      { id: 'fw3', milestone: 'Mezmur Shoot Days 1 & 2', date: '2026-12-08', location: 'Addis Ababa Cathedral Set', status: 'Upcoming' }
    ],
    departmentAssignments: [
      { name: 'Camera & Editing', lead: 'Dawit Mengistu', status: 'In Progress' },
      { name: 'Lighting & Grip', lead: 'Yared Tadesse', status: 'Standby' }
    ],
    notes: [
      'Director requested 35mm optical filtration (Black Pro-Mist 1/4) for heavenly Orthodox church glow.'
    ]
  }
];

export const INITIAL_MEDIA_ASSETS: MediaAsset[] = [
  {
    id: 'MA-001',
    name: 'NEY_NEY_MARIAM_CHOIR_ROLL_A01_4K_RAW.ari',
    category: 'Raw camera footage',
    projectId: 'FN-2026-089',
    projectTitle: 'Ney Ney Mariam',
    artist: 'Zemarit Martha Hailu & Fnote Tsedik Choir',
    thumbnail: CHOIR_SOUNDSTAGE_IMAGE,
    format: 'ARRIRAW',
    resolution: '4448 x 1856',
    aspectRatio: '2.39:1',
    duration: '00:05:42:14',
    fileSize: '54.2 GB',
    uploadDate: '2026-10-02',
    uploadedBy: 'Dawit Mengistu (Cinematographer)',
    camera: 'ARRI Alexa Mini LF',
    lens: 'Atlas Orion Anamorphic 40mm T2.0',
    lut: 'FNOT_Tsedik_Incense_Gold_V1.cube',
    fps: 24.00,
    iso: 800,
    shutter: '180° (1/48s)',
    timecodeStart: '01:04:22:00',
    timecodeEnd: '01:10:04:14',
    audioTracks: 'Ch 1: Choir Lead (Neumann U87), Ch 2: Kebero Sacred Drum Mic',
    status: 'Verified Checksum xxHash64'
  },
  {
    id: 'MA-002',
    name: 'YE_DAWIT_BEGENA_HARP_MACRO_8K.r3d',
    category: 'Raw camera footage',
    projectId: 'FN-2026-092',
    projectTitle: 'Ye Dawit Begena',
    artist: 'Zemari Yilma Hailu',
    thumbnail: BEGENA_STUDIO_IMAGE,
    format: 'REDCODE RAW (8:1)',
    resolution: '8192 x 4320',
    aspectRatio: '2.00:1',
    duration: '00:04:15:00',
    fileSize: '68.8 GB',
    uploadDate: '2026-11-06',
    uploadedBy: 'Dawit Mengistu',
    camera: 'RED V-Raptor 8K VV',
    lens: 'Canon K35 35mm T1.4 Macro',
    lut: 'Begena_Candlelight_Warmth_LUT',
    fps: 24.00,
    iso: 1280,
    shutter: '180°',
    timecodeStart: '18:14:02:10',
    timecodeEnd: '18:18:17:10',
    audioTracks: 'Ch 1: Begena Acoustic Pickup, Ch 2: Zemari Yilma Sacred Vocal',
    status: 'Verified Checksum xxHash64'
  },
  {
    id: 'MA-003',
    name: 'NEY_NEY_MARIAM_DIRECTOR_CUT_V2_PRORES.mov',
    category: 'Edited music videos',
    projectId: 'FN-2026-089',
    projectTitle: 'Ney Ney Mariam',
    artist: 'Zemarit Martha Hailu & Fnote Tsedik Choir',
    thumbnail: CHOIR_SOUNDSTAGE_IMAGE,
    format: 'ProRes 422 HQ',
    resolution: '3840 x 1608',
    aspectRatio: '2.39:1',
    duration: '00:05:40:00',
    fileSize: '16.4 GB',
    uploadDate: '2026-11-05',
    uploadedBy: 'Abel Tesfaye (Senior Editor)',
    camera: 'ARRI Master Pipeline',
    lut: 'Rec.709 Church Master Output',
    fps: 24.00,
    timecodeStart: '00:00:00:00',
    timecodeEnd: '00:05:40:00',
    audioTracks: 'Stereo Liturgical Mixdown 24-bit 96kHz',
    status: 'In Review'
  },
  {
    id: 'MA-004',
    name: 'MESKELU_SELAM_NAW_LALIBELA_CROSS_4K.mov',
    category: 'Color-graded videos',
    projectId: 'FN-2026-084',
    projectTitle: 'Meskelu Selam Naw',
    artist: 'Kesis Ashenafi & Debre Roha Choir',
    thumbnail: CHURCH_CROSS_IMAGE,
    format: 'ProRes 4444 XQ',
    resolution: '4096 x 2214',
    aspectRatio: '1.85:1',
    duration: '00:06:12:18',
    fileSize: '44.8 GB',
    uploadDate: '2026-09-18',
    uploadedBy: 'Meron Alemayehu (Colorist)',
    camera: 'ARRI Alexa 35',
    lens: 'Cooke S4/i',
    lut: 'FNOT_Lalibela_Processional_Gold',
    fps: 24.00,
    timecodeStart: '01:00:00:00',
    timecodeEnd: '01:06:12:18',
    audioTracks: '5.1 Liturgical Chants + Stereo 24-bit 96kHz',
    status: 'Preserved in Vault'
  },
  {
    id: 'MA-005',
    name: 'NEY_NEY_MARIAM_BTS_KEBERO_RHYTHMS.mp4',
    category: 'Behind-the-scenes footage',
    projectId: 'FN-2026-089',
    projectTitle: 'Ney Ney Mariam',
    artist: 'Zemarit Martha Hailu & Fnote Tsedik Choir',
    thumbnail: CHOIR_SOUNDSTAGE_IMAGE,
    format: 'H.265 / HEVC',
    resolution: '3840 x 2160',
    aspectRatio: '16:9',
    duration: '00:09:15:00',
    fileSize: '4.2 GB',
    uploadDate: '2026-10-04',
    uploadedBy: 'Dn. Kidus Tilahun (BTS Camera Operator)',
    camera: 'Sony FX3 + 24-70mm GM',
    fps: 59.94,
    timecodeStart: '14:20:00:00',
    timecodeEnd: '14:29:15:00',
    status: 'Archived'
  },
  {
    id: 'MA-006',
    name: 'MARIAM_FIDEL_NAT_ICON_STILLS_BATCH.zip',
    category: 'Photography',
    projectId: 'FN-2026-095',
    projectTitle: 'Mariam Fidel Nat',
    artist: 'Zemarit Zerfe Kebede & Zemari Bereket',
    thumbnail: VOCALIST_MONITOR_IMAGE,
    format: 'RAW DNG + TIFF',
    resolution: '9504 x 6336 (61 MP)',
    duration: '52 Sacred Icon Stills',
    fileSize: '9.8 GB',
    uploadDate: '2026-11-08',
    uploadedBy: 'Hanna Solomon (Photographer)',
    camera: 'Sony A7R V + 50mm f/1.2 GM',
    status: 'Ingested & Tagged'
  },
  {
    id: 'MA-007',
    name: 'NEY_NEY_MARIAM_YOUTUBE_4K_BROADCAST.mp4',
    category: 'Final exports',
    projectId: 'FN-2026-089',
    projectTitle: 'Ney Ney Mariam',
    artist: 'Zemarit Martha Hailu & Fnote Tsedik Choir',
    thumbnail: CHOIR_SOUNDSTAGE_IMAGE,
    format: 'MP4 / H.264 (75 Mbps)',
    resolution: '3840 x 1608',
    aspectRatio: '2.39:1',
    duration: '00:05:40:00',
    fileSize: '2.9 GB',
    uploadDate: '2026-11-07',
    uploadedBy: 'Dawit Mengistu',
    status: 'Ready for Fnote Tsedik YouTube'
  },
  {
    id: 'MA-008',
    name: 'TEWAHEDO_HAYMANOTE_WOREB_REELS_9X16.mp4',
    category: 'Teasers and trailers',
    projectId: 'FN-2026-088',
    projectTitle: 'Tewahedo Haymanote',
    artist: 'Fnote Tsedik Sunday School Youth Choir',
    thumbnail: CHOIR_SOUNDSTAGE_IMAGE,
    format: 'ProRes 422 Proxy / MP4',
    resolution: '1080 x 1920',
    aspectRatio: '9:16',
    duration: '00:00:45:00',
    fileSize: '340 MB',
    uploadDate: '2026-11-06',
    uploadedBy: 'Abel Tesfaye',
    status: 'Social Ready'
  },
  {
    id: 'MA-009',
    name: 'NEY_NEY_MARIAM_DAVINCI_PROJECT_ARCHIVE.dra',
    category: 'Project source files',
    projectId: 'FN-2026-089',
    projectTitle: 'Ney Ney Mariam',
    artist: 'Zemarit Martha Hailu & Fnote Tsedik Choir',
    thumbnail: VOCALIST_MONITOR_IMAGE,
    format: 'DaVinci Resolve Project Archive (.DRA)',
    fileSize: '2.1 GB',
    uploadDate: '2026-11-08',
    uploadedBy: 'Meron Alemayehu (Colorist)',
    status: 'Synced with NAS RAID'
  },
  {
    id: 'MA-010',
    name: 'MESKELU_SELAM_NAW_LITURGICAL_CALLSHEET.pdf',
    category: 'Production documents',
    projectId: 'FN-2026-084',
    projectTitle: 'Meskelu Selam Naw',
    artist: 'Kesis Ashenafi & Debre Roha Choir',
    thumbnail: CHURCH_CROSS_IMAGE,
    format: 'PDF',
    fileSize: '16.4 MB',
    uploadDate: '2026-11-06',
    uploadedBy: 'Dawit Mengistu',
    status: 'Ecclesiastical Council Approved'
  }
];

export const INITIAL_REVIEW_ITEMS: ReviewItem[] = [
  {
    id: 'REV-001',
    projectId: 'FN-2026-089',
    projectTitle: 'Ney Ney Mariam',
    artist: 'Zemarit Martha Hailu & Fnote Tsedik Choir',
    videoTitle: 'Ney Ney Mariam — Director’s Cut v2.1 (Candlelight Balanced)',
    videoDuration: '00:05:40:00',
    resolution: '3840 x 1608 (2.39:1)',
    currentVersion: 'v2.1',
    status: 'In Review',
    thumbnail: CHOIR_SOUNDSTAGE_IMAGE,
    director: 'Dn. Nahom Berhanu',
    producer: 'Kesis Solomon & Fnote Tsedik Council',
    leadEditor: 'Abel Tesfaye',
    lastUpdated: '2026-11-08 16:45',
    revisions: [
      { version: 'v1.0', label: 'Assembly Rough Cut with Kebero', uploadDate: '2026-10-22', editor: 'Abel Tesfaye', notes: 'Initial sync of sanctuary and soundstage choir takes.' },
      { version: 'v1.2', label: 'Tsenatsil Rhythm & Pacing Polish', uploadDate: '2026-10-29', editor: 'Abel Tesfaye', notes: 'Tightened cut on Zemarit Martha vocal prayer climax.' },
      { version: 'v2.0', label: 'Director’s Fine Cut with Spiritual Council', uploadDate: '2026-11-04', editor: 'Abel Tesfaye', notes: 'Incorporated liturgical review feedback on sacred reverence.' },
      { version: 'v2.1', label: 'Golden Cross & Film Grain Emulation', uploadDate: '2026-11-08', editor: 'Meron Alemayehu (Colorist)', notes: 'FNOT Tsedik Sacred Gold LUT applied; candlelight warmth balanced on white Netela.' }
    ],
    comments: [
      {
        id: 'c1',
        timestamp: 'Yesterday 17:10',
        timecode: '00:01:14:08',
        author: 'Dn. Nahom Berhanu',
        role: 'Director',
        avatarText: 'NB',
        text: 'The warm champagne candlelight on Zemarit Martha’s white Netela here is deeply moving. Let’s hold on this prayerful close-up for 18 more frames before cutting to the choir wide.',
        status: 'Open'
      },
      {
        id: 'c2',
        timestamp: 'Yesterday 18:22',
        timecode: '00:02:42:18',
        author: 'Dawit Mengistu',
        role: 'Cinematographer (You)',
        avatarText: 'DM',
        text: 'Noticed slight halation on the golden processional cross at frame 02:42. Fine-tuning the anamorphic highlight curve in DaVinci Node 8.',
        status: 'Open'
      },
      {
        id: 'c3',
        timestamp: 'Today 09:15',
        timecode: '00:04:12:04',
        author: 'Kesis Solomon',
        role: 'Spiritual Council Chair',
        avatarText: 'KS',
        text: 'The Kebero drum cadence and choir harmonization in the final verse are spiritually uplifting and strictly align with EOTC liturgical tradition. Approved for release.',
        status: 'Resolved'
      }
    ]
  },
  {
    id: 'REV-002',
    projectId: 'FN-2026-092',
    projectTitle: 'Ye Dawit Begena',
    artist: 'Zemari Yilma Hailu',
    videoTitle: 'Ye Dawit Begena — Candlelight Dailies & String Macro v1.0',
    videoDuration: '00:01:45:12',
    resolution: '8192 x 4320 (8K Univisium)',
    currentVersion: 'v1.0',
    status: 'Pending Review',
    thumbnail: BEGENA_STUDIO_IMAGE,
    director: 'Dn. Kalkidan Girma',
    producer: 'Fnote Tsedik Media Board',
    leadEditor: 'Dawit Mengistu',
    lastUpdated: '2026-11-09 04:30',
    revisions: [
      { version: 'v1.0', label: 'Shoot Day 1 Begena Dailies Selects', uploadDate: '2026-11-08', editor: 'Dawit Mengistu', notes: '4.2TB offloaded, selected 10 most reverent acoustic takes.' }
    ],
    comments: [
      {
        id: 'c4',
        timestamp: 'Today 04:45',
        timecode: '00:00:32:16',
        author: 'Dawit Mengistu',
        role: 'Cinematographer (You)',
        avatarText: 'DM',
        text: 'The close-up on the 10 gut strings and the ancient Ge’ez parchment Birana under candle glow is exquisite. Color grade to keep shadows pure charcoal.',
        status: 'Open'
      }
    ]
  },
  {
    id: 'REV-003',
    projectId: 'FN-2026-088',
    projectTitle: 'Tewahedo Haymanote',
    artist: 'Fnote Tsedik Sunday School Youth Choir',
    videoTitle: 'Tewahedo Haymanote — 120fps Woreb Master Cut v2.4',
    videoDuration: '00:04:18:00',
    resolution: '8192 x 3456 (2.39:1)',
    currentVersion: 'v2.4',
    status: 'Approved',
    thumbnail: CHOIR_SOUNDSTAGE_IMAGE,
    director: 'Dn. Binyam Assefa',
    producer: 'Fnote Tsedik Sunday School Executive',
    leadEditor: 'Meron Alemayehu',
    lastUpdated: '2026-11-07 14:10',
    revisions: [
      { version: 'v2.4', label: 'Final Master Sign-off for Fnote Tsedik YouTube', uploadDate: '2026-11-07', editor: 'Meron Alemayehu', notes: 'All liturgical notes incorporated. Approved for YouTube 4K and ProRes export.' }
    ],
    comments: [
      {
        id: 'c5',
        timestamp: 'Nov 07',
        timecode: '00:03:10:00',
        author: 'Dn. Binyam Assefa',
        role: 'Director',
        avatarText: 'BA',
        text: 'Flawless work. The slow-motion rhythm of the Tsenatsil and the youth choir smiles radiate true Orthodox joy. Approved for final broadcast release.',
        status: 'Resolved'
      }
    ]
  }
];

export const INITIAL_DELIVERABLES: FinalDeliverable[] = [
  {
    id: 'DEL-01',
    projectId: 'FN-2026-084',
    projectTitle: 'Meskelu Selam Naw',
    artist: 'Kesis Ashenafi & Debre Roha Choir',
    title: 'Meskelu Selam Naw — Official Cinema 4K DCI Master',
    type: 'Full music video',
    format: 'ProRes 4444 XQ (.mov)',
    resolution: '4096 x 2214 (DCI 4K)',
    aspectRatio: '1.85:1 Academy',
    duration: '00:06:12:18',
    fileSize: '46.2 GB',
    completionDate: '2026-10-25',
    colorSpace: 'DCI-P3 / Rec.709 Dual Tagged',
    audioSpec: '24-bit 96kHz LPCM Stereo + 5.1 Liturgical Surround',
    thumbnail: CHURCH_CROSS_IMAGE
  },
  {
    id: 'DEL-02',
    projectId: 'FN-2026-084',
    projectTitle: 'Meskelu Selam Naw',
    artist: 'Kesis Ashenafi & Debre Roha Choir',
    title: 'Meskelu Selam Naw — Fnote Tsedik YouTube 4K Broadcast Release',
    type: 'YouTube version',
    format: 'H.264 / MP4 (High Profile 80 Mbps)',
    resolution: '3840 x 2074 (Letterbox 4K)',
    aspectRatio: '1.85:1 in 16:9 Canvas',
    duration: '00:06:12:18',
    fileSize: '3.6 GB',
    completionDate: '2026-10-25',
    colorSpace: 'Rec.709 Gamma 2.4',
    audioSpec: 'AAC 320 kbps 48kHz Stereo (Church Mastered)',
    thumbnail: CHURCH_CROSS_IMAGE
  },
  {
    id: 'DEL-03',
    projectId: 'FN-2026-084',
    projectTitle: 'Meskelu Selam Naw',
    artist: 'Kesis Ashenafi & Debre Roha Choir',
    title: 'Meskelu Selam Naw — Fnote Tsedik Shorts & TikTok Vertical Master',
    type: 'Social media version',
    format: 'H.264 / MP4 (35 Mbps)',
    resolution: '1080 x 1920 (Vertical 9:16)',
    aspectRatio: '9:16',
    duration: '00:00:58:00',
    fileSize: '260 MB',
    completionDate: '2026-10-26',
    colorSpace: 'Rec.709',
    audioSpec: 'AAC 320 kbps Stereo (Normalized -14 LUFS)',
    thumbnail: CHURCH_CROSS_IMAGE
  },
  {
    id: 'DEL-04',
    projectId: 'FN-2026-088',
    projectTitle: 'Tewahedo Haymanote',
    artist: 'Fnote Tsedik Sunday School Youth Choir',
    title: 'Tewahedo Haymanote — 45-Second Liturgical Teaser',
    type: 'Short teaser',
    format: 'ProRes 422 HQ & MP4',
    resolution: '3840 x 1608 (2.39:1)',
    aspectRatio: '2.39:1 CinemaScope',
    duration: '00:00:45:00',
    fileSize: '1.4 GB',
    completionDate: '2026-11-06',
    colorSpace: 'Rec.709',
    audioSpec: 'Stereo 24-bit 48kHz',
    thumbnail: CHOIR_SOUNDSTAGE_IMAGE
  },
  {
    id: 'DEL-05',
    projectId: 'FN-2026-077',
    projectTitle: 'Egzio Maharene',
    artist: 'Liqe Mezemiran Yared & St. Yared Choir',
    title: 'Egzio Maharene — Making-of Sacred Monastic Documentary',
    type: 'Behind-the-scenes',
    format: 'ProRes 422 (.mov)',
    resolution: '3840 x 2160',
    aspectRatio: '16:9',
    duration: '00:16:40:00',
    fileSize: '21.2 GB',
    completionDate: '2026-09-12',
    colorSpace: 'Rec.709',
    audioSpec: 'Stereo 24-bit 48kHz',
    thumbnail: BEGENA_STUDIO_IMAGE
  },
  {
    id: 'DEL-06',
    projectId: 'FN-2026-084',
    projectTitle: 'Meskelu Selam Naw',
    artist: 'Kesis Ashenafi & Debre Roha Choir',
    title: 'Meskelu Selam Naw — YouTube Thumbnail & Mezmur Album Cover Suite',
    type: 'Cover artwork',
    format: 'TIFF + Adobe Photoshop (.PSD) + JPEG',
    resolution: '3000 x 3000 px (300 DPI CMYK / RGB)',
    aspectRatio: '1:1 Square',
    duration: 'Iconography Pack (8 Assets)',
    fileSize: '510 MB',
    completionDate: '2026-10-24',
    colorSpace: 'Adobe RGB 1998 / sRGB',
    audioSpec: 'N/A',
    thumbnail: CHURCH_CROSS_IMAGE
  },
  {
    id: 'DEL-07',
    projectId: 'FN-2026-089',
    projectTitle: 'Ney Ney Mariam',
    artist: 'Zemarit Martha Hailu & Fnote Tsedik Choir',
    title: 'Ney Ney Mariam — Candlelight Sanctuary Editorial Stills',
    type: 'Promotional photography',
    format: 'High-Res TIFF (16-bit) + WebP',
    resolution: '9504 x 6336 px (Full Frame)',
    aspectRatio: '3:2 35mm Standard',
    duration: 'Gallery (36 Sacred Stills)',
    fileSize: '3.6 GB',
    completionDate: '2026-11-04',
    colorSpace: 'sRGB / Display P3',
    audioSpec: 'N/A',
    thumbnail: CHOIR_SOUNDSTAGE_IMAGE
  }
];

export const INITIAL_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: 'ACT-01',
    time: '05:32',
    date: 'Today',
    user: 'Dawit Mengistu',
    role: 'Lead Cinematographer',
    action: 'DIT Offload & xxHash64 Checksum Verification',
    target: 'Ye Dawit Begena — Roll A004 (8K REDCODE 68.8GB)',
    category: 'Offload',
    status: 'Success'
  },
  {
    id: 'ACT-02',
    time: '04:15',
    date: 'Today',
    user: 'Meron Alemayehu',
    role: 'Senior Colorist',
    action: 'LUT Export & Sacred Candlelight Pass Render',
    target: 'Ney Ney Mariam — Node 04 Netela Fabric Highlight Curve',
    category: 'Grade',
    status: 'Success'
  },
  {
    id: 'ACT-03',
    time: 'Yesterday 21:40',
    date: 'Nov 08',
    user: 'Abel Tesfaye',
    role: 'Editor',
    action: 'Timeline Export for Spiritual Council Review',
    target: 'Ney Ney Mariam — Director Cut v2.1 Uploaded',
    category: 'Review',
    status: 'Success'
  },
  {
    id: 'ACT-04',
    time: 'Yesterday 17:20',
    date: 'Nov 08',
    user: 'Dawit Mengistu',
    role: 'Lead Cinematographer',
    action: 'Camera Package Check-Out & Calibration',
    target: 'ARRI Alexa Mini LF + Atlas Orion Primes for Entoto Shoot',
    category: 'Offload',
    status: 'Success'
  },
  {
    id: 'ACT-05',
    time: 'Nov 07 14:10',
    date: 'Nov 07',
    user: 'Dn. Binyam Assefa',
    role: 'Director',
    action: 'Spiritual Council Master Sign-Off',
    target: 'Tewahedo Haymanote — Final 120fps Woreb Approved',
    category: 'Review',
    status: 'Success'
  },
  {
    id: 'ACT-06',
    time: 'Nov 06 18:30',
    date: 'Nov 06',
    user: 'Tewodros Kassaye',
    role: 'Archivist',
    action: 'Dual LTO-9 Tape Dual Mirror Preservation',
    target: 'Meskelu Selam Naw — Project Vault Volume LTO9-FN-084',
    category: 'Archive',
    status: 'Success'
  }
];

export const STORAGE_NODES: StorageNode[] = [
  {
    name: 'FNOT-NVMe-SCRATCH-01',
    type: 'High-Speed Gen5 NVMe Array (Mezmur 4K/8K Grading)',
    usedGB: 18400,
    totalGB: 32000,
    health: '100% Optimal (42°C)',
    mountPoint: '/Volumes/Scratch_RAID_01',
    speed: '7,400 MB/s Read / 6,800 MB/s Write'
  },
  {
    name: 'FNOT-MEZMUR-NAS-02',
    type: '100GbE Shared Studio SAN (Camera Dumps & Dailies)',
    usedGB: 84200,
    totalGB: 128000,
    health: '100% Optimal',
    mountPoint: '/Volumes/Fnote_Tsedik_SAN_Production',
    speed: '3,200 MB/s Sustained 100GbE'
  },
  {
    name: 'FNOT-COLD-VAULT-LTO9',
    type: 'Automated Dual LTO-9 Tape Library (Preservation)',
    usedGB: 342000,
    totalGB: 720000,
    health: 'Online & Read-Verified',
    mountPoint: 'LTO Tape Robot Rack 04',
    speed: '400 MB/s Native Uncompressed'
  },
  {
    name: 'FNOT-CLOUD-OFFSITE-SYNC',
    type: 'Encrypted Sovereign Cloud Master Archive',
    usedGB: 210000,
    totalGB: 500000,
    health: 'Zero Checksum Drift',
    mountPoint: 's3://fnot-tsedik-eotc-masters',
    speed: '1 Gbps Dedicated Fiber Uplink'
  }
];

export const DEPARTMENT_STATS = {
  totalProjects: 28,
  activeProductions: 6,
  pendingProjects: 5,
  editingProjects: 8,
  completedMusicVideos: 42,
  archivedProjects: 86
};
