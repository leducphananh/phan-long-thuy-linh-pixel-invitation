import { LocalizedText } from '../i18n/types';

export interface EventLocation {
  title: LocalizedText;
  date: LocalizedText;
  time: LocalizedText;
  venue: LocalizedText;
  address: string;
  mapUrl: string;
  note?: LocalizedText;
}

export interface GalleryMemory {
  id: string;
  title: LocalizedText;
  date: LocalizedText;
  chapter: LocalizedText;
  caption: LocalizedText;
  imageUrl: string;
  fallbackGradient: string;
}

export interface BankAccountInfo {
  roleLabel: LocalizedText;
  personName: string;
  bankName: string;
  accountHolder: string;
  accountNumber: string;
  qrCodeUrl: string;
  qrLabel: LocalizedText;
}

export interface WeddingConfig {
  couple: {
    brideName: string;
    brideShort: string;
    brideFather: string;
    brideMother: string;
    brideAddress: string;
    bridePhone: string;
    groomName: string;
    groomShort: string;
    groomFather: string;
    groomMother: string;
    groomAddress: string;
    groomPhone: string;
    displayNames: string;
    initials: string;
  };
  dates: {
    weddingDateISO: string;
    weddingDateDisplay: LocalizedText;
    lunarDateDisplay: LocalizedText;
    weddingTimeDisplay: LocalizedText;
    meetingDate: LocalizedText;
    firstDate: LocalizedText;
    proposalDate: LocalizedText;
  };
  venueSummary: {
    venue: LocalizedText;
    address: string;
  };
  ceremony: EventLocation;
  reception: EventLocation;
  backgrounds: {
    level0: string;
    level1: string;
    level2: string;
    level3: string;
    level4: string;
    finalScene: string;
  };
  gallery: GalleryMemory[];
  audio: {
    bgmUrl: string;
    sfx: {
      clickUrl: string;
      heartUrl: string;
      levelCompleteUrl: string;
    };
  };
  gift: {
    thankYouMessage: LocalizedText;
    transferSyntax: string;
    note: LocalizedText;
    groom: BankAccountInfo;
    bride: BankAccountInfo;
  };
  rsvp: {
    supabaseUrl: string;
    supabaseAnonKey: string;
    tableName: string;
    maxGuestsPerParty: number;
    rsvpDeadline: LocalizedText;
  };
}

export const weddingConfig: WeddingConfig = {
  couple: {
    brideName: 'Nguyễn Thị Thuỳ Linh',
    brideShort: 'Thuỳ Linh',
    brideFather: 'Nguyễn Sỹ Luật',
    brideMother: 'Nguyễn Thị Nhu',
    brideAddress: 'Nhà số 11, ngách 71/11 đường Kim Hoàng, Vân Canh, Sơn Đồng, Hà Nội',
    bridePhone: '0333314201',
    groomName: 'Lê Đức Phan Long',
    groomShort: 'Phan Long',
    groomFather: 'Lê Danh Tuyên',
    groomMother: 'Nguyễn Thị Oanh',
    groomAddress: 'Số 283 đường 422b, xã Sơn Đồng, Hà Nội',
    groomPhone: '0377489636',
    displayNames: 'Phan Long & Thuỳ Linh',
    initials: 'PL & TL',
  },
  dates: {
    weddingDateISO: '2026-12-24T11:00:00+07:00',
    weddingDateDisplay: {
      vi: '24 Tháng 12, 2026',
      en: 'December 24, 2026',
    },
    lunarDateDisplay: {
      vi: 'Ngày 16 tháng 11 năm Bính Ngọ',
      en: '16th day of 11th Lunar Month (Year of the Horse)',
    },
    weddingTimeDisplay: {
      vi: '11:00 · Lễ Thành Hôn (Tiệc mừng 17:00 ngày 23/12)',
      en: '11:00 AM · Wedding Ceremony (Receptions Dec 23, 5:00 PM)',
    },
    meetingDate: {
      vi: 'Một Buổi Chiều Thu',
      en: 'One Autumn Afternoon',
    },
    firstDate: {
      vi: 'Những Chuyến Đi Đầu Tiên',
      en: 'Our First Journeys Together',
    },
    proposalDate: {
      vi: 'Hoàng Hôn Bên Bờ Biển',
      en: 'Golden Sunset by the Sea',
    },
  },
  venueSummary: {
    venue: {
      vi: 'Sơn Đồng & Kim Hoàng, Hà Nội',
      en: 'Son Dong & Kim Hoang, Hanoi',
    },
    address: 'Số 283 đường 422b, xã Sơn Đồng & Thôn Kim Hoàng, Vân Canh, Hà Nội',
  },
  ceremony: {
    title: {
      vi: 'TIỆC NHÀ TRAI',
      en: "GROOM'S RECEPTION",
    },
    date: {
      vi: 'Thứ Tư, 23 Tháng 12, 2026',
      en: 'Wednesday, December 23, 2026',
    },
    time: {
      vi: '17h00 ngày 23/12/2026',
      en: '5:00 PM · December 23, 2026',
    },
    venue: {
      vi: 'Tư Gia Nhà Trai',
      en: "Groom's Family Residence",
    },
    address: 'Số 283 đường 422b, xã Sơn Đồng, Hà Nội',
    mapUrl: 'https://maps.app.goo.gl/XjHZcF3isM4oQwmK8?g_st=ac',
    note: {
      vi: 'Nhằm ngày 15 tháng 11 năm Bính Ngọ (Rằm tháng 11)',
      en: 'Lunar Date: 15th day of 11th month (Year of the Horse)',
    },
  },
  reception: {
    title: {
      vi: 'TIỆC NHÀ GÁI',
      en: "BRIDE'S RECEPTION",
    },
    date: {
      vi: 'Thứ Tư, 23 Tháng 12, 2026',
      en: 'Wednesday, December 23, 2026',
    },
    time: {
      vi: '17h00 ngày 23/12/2026',
      en: '5:00 PM · December 23, 2026',
    },
    venue: {
      vi: 'Nhà văn hoá thôn Kim Hoàng',
      en: 'Kim Hoang Village Cultural House',
    },
    address: 'Thôn Kim Hoàng, Vân Canh, Sơn Đồng, Hà Nội',
    mapUrl: 'https://maps.app.goo.gl/YKVVZ6qHZGEb2cxe6?g_st=ic',
    note: {
      vi: 'Nhằm ngày 15 tháng 11 năm Bính Ngọ (Rằm tháng 11)',
      en: 'Lunar Date: 15th day of 11th month (Year of the Horse)',
    },
  },
  backgrounds: {
    level0: '/assets/images/level0_sunset_lake_1795918706497.jpg',
    level1: '/assets/images/level1_spring_park_1795918710972.jpg',
    level2: '/assets/images/level2_golden_town_1795918710150.jpg',
    level3: '/assets/images/level3_starlit_garden_1795918711818.jpg',
    level4: '/assets/images/level4_wedding_venue_1795918711458.jpg',
    finalScene: '/assets/images/final_horizon_sunset_1795918711581.jpg',
  },
  gallery: [
    {
      id: 'photo-1',
      title: {
        vi: 'Ngày Chung Đôi',
        en: 'Two Hearts as One',
      },
      date: {
        vi: 'Khoảnh khắc thiêng liêng',
        en: 'Sacred Moment',
      },
      chapter: {
        vi: 'Ảnh Cưới 01',
        en: 'Portrait 01',
      },
      caption: {
        vi: 'Khởi đầu cho một tổ ấm ngập tràn tiếng cười và yêu thương trọn đời.',
        en: 'The beginning of a warm home filled with laughter and lifelong love.',
      },
      imageUrl: '/images/wedding/_DSC3182.jpg',
      fallbackGradient: 'linear-gradient(135deg, #F7B2C4 0%, #FFF8EE 55%, #9DC09A 100%)',
    },
    {
      id: 'photo-2',
      title: {
        vi: 'Khung Trời Hạnh Phúc',
        en: 'Sky of Happiness',
      },
      date: {
        vi: 'Bên nhau bình yên',
        en: 'Peaceful Together',
      },
      chapter: {
        vi: 'Ảnh Cưới 02',
        en: 'Portrait 02',
      },
      caption: {
        vi: 'Không gian ngập tràn sắc hoa và tình yêu bền chặt qua năm tháng.',
        en: 'Surrounded by blossoms and quiet devotion that grows deeper every day.',
      },
      imageUrl: '/images/wedding/_DSC2387.jpg',
      fallbackGradient: 'linear-gradient(135deg, #9ECAE8 0%, #F7B2C4 60%, #9DC09A 100%)',
    },
    {
      id: 'photo-3',
      title: {
        vi: 'Lời Hẹn Ước Trăm Năm',
        en: 'Promise of a Lifetime',
      },
      date: {
        vi: 'Hạnh phúc trọn vẹn',
        en: 'Complete Joy',
      },
      chapter: {
        vi: 'Ảnh Cưới 03',
        en: 'Portrait 03',
      },
      caption: {
        vi: 'Ánh mắt trao nhau niềm tin vẹn nguyên và nụ cười rạng rỡ ngày chung đôi.',
        en: 'Eyes filled with quiet trust and bright smiles on the threshold of forever.',
      },
      imageUrl: '/images/wedding/_DSC2007.jpg',
      fallbackGradient: 'linear-gradient(135deg, #F6A97A 0%, #C8B6E2 55%, #3D2B24 100%)',
    },
    {
      id: 'photo-4',
      title: {
        vi: 'Hoàng Hôn Tình Yêu',
        en: 'Golden Hour Love',
      },
      date: {
        vi: 'Ánh chiều bên người thương',
        en: 'Evening Glow',
      },
      chapter: {
        vi: 'Ảnh Cưới 04',
        en: 'Portrait 04',
      },
      caption: {
        vi: 'Dưới ánh chiều tà ấm áp, tay trong tay viết tiếp lời hứa mãi mãi.',
        en: 'Hand in hand beneath the golden evening sky, writing our forever.',
      },
      imageUrl: '/images/wedding/_DSC3447.jpg',
      fallbackGradient: 'linear-gradient(135deg, #F7B2C4 0%, #F6A97A 50%, #C8B6E2 100%)',
    },
    {
      id: 'photo-5',
      title: {
        vi: 'Thanh Xuân Có Nhau',
        en: 'Youth Spent Together',
      },
      date: {
        vi: '24 Tháng 12, 2026',
        en: 'December 24, 2026',
      },
      chapter: {
        vi: 'Ảnh Cưới 05',
        en: 'Portrait 05',
      },
      caption: {
        vi: 'Cùng nhau đi khắp những nẻo đường yêu dấu, sẻ chia từng buồn vui.',
        en: 'Walking every beloved road together, sharing every joy and quiet evening.',
      },
      imageUrl: '/images/wedding/_DSC3216.jpg',
      fallbackGradient: 'linear-gradient(135deg, #9ECAE8 0%, #C8B6E2 55%, #3D2B24 100%)',
    },
    {
      id: 'photo-6',
      title: {
        vi: 'Nguyện Ước Trọn Đời',
        en: 'Forever Vows',
      },
      date: {
        vi: 'Mãi Mãi Về Sau',
        en: 'Always & Ever',
      },
      chapter: {
        vi: 'Ảnh Cưới 06',
        en: 'Portrait 06',
      },
      caption: {
        vi: 'Gặp gỡ là duyên phận, nắm tay là định mệnh, và cùng nhau già đi là lời hứa trọn đời.',
        en: 'Meeting by fate, holding hands by destiny, and growing old together by promise.',
      },
      imageUrl: '/images/wedding/_DSC3261.jpg',
      fallbackGradient: 'linear-gradient(135deg, #F6A97A 0%, #F7B2C4 55%, #C8B6E2 100%)',
    },
  ],
  audio: {
    bgmUrl: '/audio/mot-doi.mp3',
    sfx: {
      clickUrl: '',
      heartUrl: '',
      levelCompleteUrl: '',
    },
  },
  gift: {
    thankYouMessage: {
      vi: 'Sự hiện diện và lời chúc phúc của Quý khách là món quà trân quý nhất với chúng mình. Với người thân và bạn bè ở xa muốn gửi quà mừng hạnh phúc, xin vui lòng xem thông tin bên dưới.',
      en: 'Your presence and warm blessings are truly the most precious gift to us. For loved ones celebrating from afar who wish to send a wedding gift, our details are shared below.',
    },
    transferSyntax: 'Mung cuoi Phan Long Thuy Linh',
    note: {
      vi: 'Mở ứng dụng ngân hàng bất kỳ để quét mã VietQR hoặc sao chép số tài khoản kèm lời chúc nhé!',
      en: 'Scan the VietQR code with any banking app or copy the account number below!',
    },
    groom: {
      roleLabel: {
        vi: 'Mừng Chú Rể',
        en: 'For the Groom',
      },
      personName: 'Phan Long',
      bankName: 'Techcombank',
      accountHolder: 'LE DUC PHAN LONG',
      accountNumber: '3774896366',
      qrCodeUrl: '/images/qr-groom-square.jpg',
      qrLabel: {
        vi: 'VIETQR · LÊ ĐỨC PHAN LONG',
        en: 'VIETQR · LE DUC PHAN LONG',
      },
    },
    bride: {
      roleLabel: {
        vi: 'Mừng Cô Dâu',
        en: 'For the Bride',
      },
      personName: 'Thuỳ Linh',
      bankName: 'BIDV (CN Sở Giao dịch 1)',
      accountHolder: 'NGUYEN THI THUY LINH',
      accountNumber: '1207008276',
      qrCodeUrl: '/images/qr-bride.jpg',
      qrLabel: {
        vi: 'VIETQR · NGUYỄN THỊ THUỲ LINH',
        en: 'VIETQR · NGUYEN THI THUY LINH',
      },
    },
  },
  rsvp: {
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
    tableName: 'rsvp',
    maxGuestsPerParty: 6,
    rsvpDeadline: {
      vi: '20 Tháng 12, 2026',
      en: 'December 20, 2026',
    },
  },
};
