import { format } from "date-fns";
import { SUPPORTED_LOCALES, SupportedLocale } from "../../constants/i18n";
import { LinkMaster } from "../common/Link";
import { createBoothUrl } from "../i18n/Booth";
import { TranslatableValues } from "../i18n/TranslatableValues";
import { BiographyService, Profile, EventHistory, Collaboration } from "./BiographyService";


export class CollaborationMaster {
    private date: Date;
    private productName: TranslatableValues;
    private productArtist?: TranslatableValues;
    private partOfTheWork: TranslatableValues;
    private links: LinkMaster[];
    constructor(props: {
        date: Date,
        productName: TranslatableValues,
        productArtist?: TranslatableValues,
        partOfTheWork: TranslatableValues,
        links?: LinkMaster[],
    }) {
        this.date = props.date;
        this.productName = props.productName;
        this.productArtist = props.productArtist;
        this.partOfTheWork = props.partOfTheWork;
        this.links = props.links || [];
    }
    getCollaboration(locale: SupportedLocale): Collaboration {
        return {
            date: format(this.date, 'yyyy-MM-dd'),
            product: {
                name: this.productName.getLocalizedValue(locale),
                artist: this.productArtist?.getLocalizedValue(locale) || "",
            },
            partOfTheWork: this.partOfTheWork.getLocalizedValue(locale),
            links: this.links.map((linkMaster) => {
                return linkMaster.getLinkItem(locale);
            }),
        }
    }
}

const collaborationMasterData: CollaborationMaster[] = [
    new CollaborationMaster({
        date: new Date("2021-04-01"),
        productName: TranslatableValues.createUnifiedStatement("Bloomer"),
        productArtist: TranslatableValues.create([
            ["ja", "#ぶいっと"],
            ["en", "#Vtuber_Motto"]
        ]),
        partOfTheWork: TranslatableValues.create([
            ["ja", "歌唱"],
            ["en", "Vocal"],
        ]),
        links: [
            LinkMaster.createMusicVideoOnYouTube({id: 'ZVsIPmfkWAg'}),
            LinkMaster.createForTuneCore({id: '7BmE5qH1'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date("2021-05-21"),
        productName: TranslatableValues.create([
            ["ja", "#ぶいっとコンピ"],
            ["en", "#buittocompi"],
        ]),
        productArtist: TranslatableValues.create([
            ["ja", ""],
            ["en", "Various Artists"],
        ]),
        partOfTheWork: TranslatableValues.create([
            ["ja", "Tr11 セイメイトリガー 歌唱"],
            ["en", "Vocal Tr11 Seimei Triger"],
        ]),
        links: [
            LinkMaster.createMusicVideoOnYouTube({id: 'CcvQX-tCBco'}),
            LinkMaster.createForTuneCore({id: 'y1ghFgts'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date("2021-06-08"),
        productName: TranslatableValues.create([
            ["ja", "ワンダーラスト・アルカディア"],
            ["en", "wonderlast arcadia"],
        ]),
        productArtist: TranslatableValues.create([
            ["ja", "朝比奈 こん"],
            ["en", "Asahina Kon"]
        ]),
        partOfTheWork: TranslatableValues.create([
            ["ja", "MV制作・ハンドライティング"],
            ["en", "Music video production and hand writing"],
        ]),
        links: [
            LinkMaster.createMusicVideoOnYouTube({id: 'C0SHjl6xZLw'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date("2021-07-25"),
        productName: TranslatableValues.createUnifiedStatement("VirtuaROCK FEST. vol.1"),
        productArtist: TranslatableValues.create([
            ["ja", ""],
            ["en", "Various Artists"],
        ]),
        partOfTheWork: TranslatableValues.create([
            ["ja", "Tr1 Visibility 歌唱"],
            ["en", "Vocal Tr1 Visibility"],
        ]),
        links: [
            LinkMaster.createForTuneCore({id: 'ZyAZsbNt'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date("2021-11-08"),
        productName: TranslatableValues.createUnifiedStatement("Rainy"),
        productArtist: TranslatableValues.create([
            ["ja", "竜乃エナジー"],
            ["en", "Draconic Energy"],
        ]),
        partOfTheWork: TranslatableValues.create([
            ["ja", "MVハンドライティング "],
            ["en", "Hand writing"],
        ]),
        links: [
            LinkMaster.createMusicVideoOnYouTube({id: 'ZZ548wxw_e4'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date("2021-12-05"),
        productName: TranslatableValues.createUnifiedStatement("ATTRACTORS"),
        productArtist: TranslatableValues.create([
            ["ja", "カクレゴ"],
            ["en", "KAKULEGO"],
        ]),
        partOfTheWork: TranslatableValues.create([
            ["ja", "歌唱"],
            ["en", "Vocal"],
        ]),
        links: [
            LinkMaster.createMusicVideoOnYouTube({id: 'YePQNFVRHFk'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date("2022-06-18"),
        productName: TranslatableValues.create([
            ["ja", "寿司ラ〜メン、そしてとんかつ2〜イカれたパーティーふたたび〜"],
            ["en", "Sushi Ramen , and Tonkatsu Party2 ~Crazy Party Again~"],
        ]),
        productArtist: TranslatableValues.create([
            ["ja", ""],
            ["en", "Various Artists"],
        ]),
        partOfTheWork: TranslatableValues.create([
            ["ja", "Tr3 寿司ラ〜メン、そしてとんかつ 歌唱"],
            ["en", "Vocal Tr3 Sushi Ramen , and Tonkatsu"],
        ]),
        links: [
            LinkMaster.createForTuneCore({id: 'PSSeRxzR'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date("2022-07-23"),
        productName: TranslatableValues.createUnifiedStatement("VirtuaROCK FEST. vol.2"),
        productArtist: TranslatableValues.create([
            ["ja", ""],
            ["en", "Various Artists"],
        ]),
        partOfTheWork: TranslatableValues.create([
            ["ja", "Tr2 Twinkle Gift 歌唱"],
            ["en", "Vocal Tr2 Twinkle Gift"],
        ]),
        links: [
            LinkMaster.createMusicVideoOnYouTube({id: 'LBGGQ5bwf6k'}),
            LinkMaster.createForTuneCore({id: 'R9gNmV5p'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date("2022-08-14"),
        productName: TranslatableValues.createUnifiedStatement("Myosotis"),
        partOfTheWork: TranslatableValues.create([
            ["ja", "歌唱・作詞 (座敷乃てまり[カクレゴ]と共作)"],
            ["en", "Vocal/Lyrics (co-written with TemariZashikino [KAKULEGO])"],
        ]),
        links: [
            LinkMaster.createMusicVideoOnYouTube({id: 'vKp6LdALi0k'}),
            LinkMaster.createForTuneCore({id: 'mTXg3aM2'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date("2022-10-30"),
        productName: TranslatableValues.create([
            ["ja", "パンケーキキャッツ ノンストップエモーション！"],
            ["en", "PancakeCats Non-Stop Emotion!"],
        ]),
        partOfTheWork: TranslatableValues.create([
            ["ja", "Tr2 ライトコンパス (feat. 拠鳥きまゆ) 歌唱"],
            ["en", "Vocal Tr2 Light Compass (feat. Yorudo Kimayu)"],
        ]),
        links: [
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "特設サイト"],
                    ["en", "Web site"],
                ]), 
                url: TranslatableValues.createUnifiedStatement("https://pccs-vtuber.studio.site/"),
            }),
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "クロスフェードデモ"],
                    ["en", "Crossfade Demo"],
                ]), 
                url: TranslatableValues.createUnifiedStatement("https://youtu.be/stfsWwIFDtE"),
            }),
            LinkMaster.createForTuneCore({id: 'px6PvpE4'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date("2023-01-13"),
        productName: TranslatableValues.create([
            ["ja", "凪の来るまで feat.拠鳥きまゆ"],
            ["en", "凪の来るまで feat.拠鳥きまゆ (English translation is not available)"],
        ]),
        productArtist: TranslatableValues.createUnifiedStatement("esora uma"),
        partOfTheWork: TranslatableValues.create([
            ["ja", "歌唱"],
            ["en", "Vocal"],
        ]),
        links: [
            new LinkMaster({
                name: TranslatableValues.createUnifiedStatement("Download for free"),
                url: TranslatableValues.create(
                    SUPPORTED_LOCALES.map((locale) => {
                        return [locale, createBoothUrl({id: '4473357', locale})];
                    })
                ),
            })
        ],
    }),
    new CollaborationMaster({
        date: new Date("2023-04-30"),
        productName: TranslatableValues.create([
            ["ja", "パンケーキキャッツ サニーソング"],
            ["en", "PancakeCats Sunny Song"]
        ]),
        partOfTheWork: TranslatableValues.create([
            ["ja", "Tr1 サニーソング (feat.拠鳥きまゆ) 歌唱"],
            ["en", "Vocal Tr1 Sunny Song (feat. Yorudo Kimayu)"],
        ]),
        links: [
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "特設サイト"],
                    ["en", "Web site"],
                ]),
                url: TranslatableValues.createUnifiedStatement("https://sunnysong.studio.site/"),
            }),
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "クロスフェードデモ"],
                    ["en", "Crossfade Demo"],
                ]),
                url: TranslatableValues.createUnifiedStatement("https://youtu.be/H5zN6zqcPKE"),
            }),
            LinkMaster.createForTuneCore({id: "SMzvnrya"}),
        ],
    }),
    new CollaborationMaster({
        date: new Date('2023-07-31'),
        productName: TranslatableValues.create([
            ["ja", "サーチライト"],
            ["en", "SearchLight"],
        ]),
        partOfTheWork: TranslatableValues.create([
            ["ja", "歌唱・ロゴデザイン"],
            ["en", "Vocal/Logo design"],
        ]),
        links: [
            LinkMaster.createForTuneCore({id: '66EeHazf'}),
            LinkMaster.createMusicVideoOnYouTube({id: 'NrdD9jrN1Jg'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date('2023-10-30'),
        productName: TranslatableValues.create([
            ["ja", "パンケーキキャッツ Re:collection"],
            ["en", "PancakeCats Re:collection"]
        ]),
        partOfTheWork: TranslatableValues.create([
            ["ja", "Tr6 シゲキ的ドラスティックチューン(feat.拠鳥きまゆ) 歌唱"],
            ["en", "Vocal Tr6 Shigeki-like drastic tune (feat. Yorudo Kimayu)"],
        ]),
        links: [
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "特設サイト"],
                    ["en", "Web site"],
                ]),
                url: TranslatableValues.createUnifiedStatement("https://re-collection.studio.site/"),
            }),
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "クロスフェードデモ"],
                    ["en", "Crossfade Demo"],
                ]),
                url: TranslatableValues.createUnifiedStatement("https://youtu.be/yUUtXN25b9Q"),
            }),
            LinkMaster.createForTuneCore({id: "ye8Hb3C0"}),
        ],
    }),
    new CollaborationMaster({
        date: new Date('2024-10-04'),
        productName: TranslatableValues.createUnifiedStatement('ラブラビリンス'),
        productArtist: TranslatableValues.create([
            ['ja', '魔ノ姫こあく'],
            ['en', 'KoakuManohime'],
        ]),
        partOfTheWork: TranslatableValues.create([
            ['ja', 'ロゴデザイン'],
            ['en', 'Logo design'],
        ]),
        links: [
            LinkMaster.createMusicVideoOnYouTube({id: '-ioV8oxaiTs'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date('2025-03-28'),
        productName: TranslatableValues.createUnifiedStatement('Broaden My World'),
        partOfTheWork: TranslatableValues.create([
            ["ja", "歌唱・作詞 (魔ノ姫こあくと共作)"],
            ["en", "Vocal/Lyric (co-written with KoakuManohime)"],
        ]),
        links: [
            LinkMaster.createMusicVideoOnYouTube({id: 'L_QOpKQ5FeE'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date('2025-04-27'),
        productName: TranslatableValues.createUnifiedStatement('パンケーキキャッツ マッチ・アップ・マーチ！'),
        partOfTheWork: TranslatableValues.create([
            ["ja", 'Tr2 rolling, shoelace, 歌唱'],
            ["en", 'Vocal Tr2 rolling, shoelace,'],
        ]),
        links: [
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "特設サイト"],
                    ["en", "Web site"],
                ]),
                url: TranslatableValues.createUnifiedStatement("https://pancakecats2025.studio.site/"),
            }),
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "クロスフェードデモ"],
                    ["en", "Crossfade Demo"],
                ]),
                url: TranslatableValues.createUnifiedStatement("https://youtu.be/cgAylXphnls"),
            }),
            LinkMaster.createForTuneCore({id: 'UsTuyRCx'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date("2025-05-30"),
        productName: TranslatableValues.createUnifiedStatement("Showtime Syndrome"),
        productArtist: TranslatableValues.create([
            ["ja", "魔ノ姫こあく"],
            ["en", "KoakuManohime"]
        ]),
        partOfTheWork: TranslatableValues.create([
            ["ja", "MV制作"],
            ["en", "Music video production"],
        ]),
        links: [
            LinkMaster.createMusicVideoOnYouTube({id: 'hZCoaVrcudY'}),
        ],
    }),
    new CollaborationMaster({
        date: new Date('2025-10-26'),
        productName: TranslatableValues.createUnifiedStatement('Bitter Sweet Symphony'),
        productArtist: TranslatableValues.create([
            ['ja', 'アタリメ × Atelier LadyBird'],
            ['en', 'Atelier LadyBird & atarime'],
        ]),
        partOfTheWork: TranslatableValues.create([
            ['ja', 'Tr3 未来 歌唱'],
            ['en', 'Vocal Tr3 Future'],
        ]),
        links: [
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "特設サイト"],
                    ["en", "Web site"],
                ]),
                url: TranslatableValues.createUnifiedStatement('https://atarime7.github.io/bitter-sweet-symphony/')
            }),
            LinkMaster.createForTuneCore({id: 'c0NpC6hG'}),
        ],
    }),
];

export class EventHistoryMaster {
    private date: Date;
    private name: TranslatableValues;
    private links: LinkMaster[];
    constructor(props: {
        name: TranslatableValues,
        date: Date,
        links?: LinkMaster[],
    }) {
        this.name = props.name;
        this.date = props.date;
        this.links = props.links || [];
    }
    getEventHistory(locale: SupportedLocale): EventHistory {
        return {
            date: format(this.date, 'yyyy-MM-dd'),
            name: this.name.getLocalizedValue(locale),
            links: this.links.map((linkMaster) => {
                return linkMaster.getLinkItem(locale)    
            }),
        }
    }
}

const eventHistoryMasterData: EventHistoryMaster[] = [
    new EventHistoryMaster({
        date: new Date("2020-11-02"),
        name: TranslatableValues.create([
            ["ja", "#ぶいっと"],
            ["en", "#Vtuber_Motto"]
        ]),
    }),
    new EventHistoryMaster({
        date: new Date("2020-12-04"),
        name: TranslatableValues.create([
            ["ja",  "エンタス忘年会"],
            ["en", "Akihabara ENTAS year-end party"],
        ]),
    }),
    new EventHistoryMaster({
        date: new Date("2020-12-11"),
        name: TranslatableValues.create([
            ["ja", "#ぶいっと"],
            ["en", "#Vtuber_Motto"],
        ]),
    }),
    new EventHistoryMaster({
        date: new Date("2021-07-31"),
        name: TranslatableValues.createUnifiedStatement("VirtuaROCK FEST.vol.1"),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement("https://youtu.be/Kve3pP-KSek"),
                name: TranslatableValues.create([
                    ["ja", "アーカイブ"],
                    ["en", "Live streaming archive"],
                ]),
            }),
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement("https://youtu.be/VH0s6ngrVR4"),
                name: TranslatableValues.create([
                    ["ja", "拠鳥きまゆ出演ダイジェスト"],
                    ["en", "Digest"],
                ]),
            }),
        ],
    }),
    new EventHistoryMaster({
        date: new Date("2021-08-07"),
        name: TranslatableValues.createUnifiedStatement("VirtuaDive"),
    }),
    new EventHistoryMaster({
        date: new Date("2021-11-20"),
        name: TranslatableValues.create([
            ["ja", "#ぶいじゃむ vol.1"],
            ["en", "#V-jam vol.1 (Copy band sessions of major artists)"],
        ]),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement("https://youtu.be/57bW0nKoOOo"),
                name: TranslatableValues.create([
                    ["ja", "アーカイブ"],
                    ["en", "Live streaming archive"],
                ]),
            })
        ],
    }),
    new EventHistoryMaster({
        date: new Date("2021-12-31"),
        name: TranslatableValues.create([
            ["ja", "エンタス大晦日"],
            ["en", "Akihabara ENTAS new year's eve party"],
        ]),
        links: [
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "アーカイブ"],
                    ["en", "Live streaming archive"],
                ]),
                url: TranslatableValues.createUnifiedStatement("https://www.twitch.tv/videos/1250667831"),
            }),
        ]
    }),
    new EventHistoryMaster({
        date: new Date("2022-07-16"),
        name: TranslatableValues.create([
            ["ja", "エンタス夏祭り DAY1"],
            ["en", "Akihabara ENTAS summer festival DAY1"],
        ]),
        links: [
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "アーカイブ"],
                    ["en", "Live streaming archive"],
                ]),
                url: TranslatableValues.createUnifiedStatement("https://www.twitch.tv/videos/1535339421"),
            }),
        ]
    }),
    new EventHistoryMaster({
        date: new Date("2022-07-31"),
        name: TranslatableValues.createUnifiedStatement("VirtuaROCK FEST. vol.2 DAY2"),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement("https://youtu.be/b17k1Gppzzk"),
                name: TranslatableValues.create([
                    ["ja", "アーカイブ"],
                    ["en", "Live streaming archive"]
                ]),
            })
        ],
    }),
    new EventHistoryMaster({
        date: new Date("2022-11-26"),
        name: TranslatableValues.create([
            ["ja", "柚子花主催LIVE -Planet Station- STAGE.5"],
            ["en", "Planet Station STAGE.5 Virtual Artist Music Live Hosted by YUZUHA"],
        ]),
        links: [
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "Z-aN"],
                    ["en", "Z-aN"],
                ]), 
                url: TranslatableValues.createUnifiedStatement("https://www.zan-live.com/live/detail/10251"),
            }),
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "レオニズの降る夜に [Live ver. from #プラステ5 ]"],
                    ["en", "Leonids Reminds Me of the Starry Night (Live ver.)"],
                ]), 
                url: TranslatableValues.createUnifiedStatement("https://youtu.be/Vroy6pW-oBI"),
            }),
        ]
    }),
    new EventHistoryMaster({
        date: new Date("2022-12-17"),
        name: TranslatableValues.create([
            ["ja", "エンタス忘年会"],
            ["en", "Akihabara ENTAS year-end party"],
        ]),
        links: [
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "アーカイブ"],
                    ["en", "Live streaming archive"],
                ]),
                url: TranslatableValues.createUnifiedStatement("https://www.twitch.tv/videos/1681281496"),
            }),
        ]
    }),
    new EventHistoryMaster({
        date: new Date("2023-05-28"),
        name: TranslatableValues.create([
            ["ja", "vortex主催『V³: Virtual Vortex Voyage』"],
            ["en", "V³: Virtual Vortex Voyage hosted by vortex"],
        ]),
        links: [
            new LinkMaster({
                name: TranslatableValues.create([
                    ["ja", "アーカイブ"],
                    ["en", "Live streaming archive"],
                ]),
                url: TranslatableValues.createUnifiedStatement("https://pjblue.zaiko.io/item/356598"),
            }),
        ]
    }),
    new EventHistoryMaster({
        date: new Date("2023-09-17"),
        name: TranslatableValues.createUnifiedStatement("TRIATHLON ~presents by V³~ Day2"),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement("https://pjblue.zaiko.io/item/358789"),
                name: TranslatableValues.create([
                    ["ja", "アーカイブ"],
                    ["en", "Live streaming archive"]
                ]),
            }),
        ]
    }),
    new EventHistoryMaster({
        date: new Date("2023-09-30"),
        name: TranslatableValues.createUnifiedStatement("Virtual Artist Fes VRide! Vol.2"),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement("https://www.real-virtual-live.com/vol2"),
                name: TranslatableValues.create([
                    ["ja", "公式サイト"],
                    ["en", "Official web site"],
                ]),
            }),
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement("https://www.youtube.com/live/C-uYMHzzXDo"),
                name: TranslatableValues.create([
                    ["ja", "アーカイブ"],
                    ["en", "Live streaming archive"],
                ]),
            }),
        ],
    }),
    new EventHistoryMaster({
        date: new Date("2023-10-07"),
        name: TranslatableValues.create([
            ["ja", "拠鳥きまゆ 1st Oneman Live「PENGUIN A LIVE」"],
            ["en", 'Kimayu Yorudo 1st solo concert "PENGUIN A LIVE"'],
        ]),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://passmarket.yahoo.co.jp/event/show/detail/026vu3ycss431.html'),
                name: TranslatableValues.create([
                    ['ja', '現地 赤坂navey floor'],
                    ['en', 'Venue Akasaka navey floor'],
                ]),
            }),
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://www.zan-live.com/live/detail/10311'),
                name: TranslatableValues.create([
                    ['ja', '配信 Z-aN'],
                    ['en', 'Streaming Z-aN'],
                ]),
            }),
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://panora.tokyo/archives/73141'),
                name: TranslatableValues.create([
                    ['ja', 'ライブレポート'],
                    ['en', 'Report on PANORA'],
                ])
            }),
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://youtu.be/hBUybF1HIF4'),
                name: TranslatableValues.createUnifiedStatement('Digest movie'),
            }),
        ],
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', 'わくわく！VTuberひろば Vol.35 ミュージックLIVE'],
            ['en', 'WAKUWAKU VTuber HIROBA Vol.35 music live'],
        ]),
        date: new Date('2023-10-21'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://www.youtube.com/live/QsQogxbnXUQ'),
                name: TranslatableValues.create([
                    ['ja', 'アーカイブ'],
                    ['en', 'Live streaming archive'],
                ]),
            })
        ]
    }),
    new EventHistoryMaster({
        name: TranslatableValues.createUnifiedStatement("Vack-ON!! vol.2"),
        date: new Date('2023-12-29'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement("https://zaiko.io/event/360813"), 
                name: TranslatableValues.create([
                    ['ja', 'アーカイブ'],
                    ['en', 'Live streaming archive'],
                ]),
            })
        ]
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ["ja", "V³アワード"],
            ["en", "V³ AWARD"],
        ]),
        date: new Date('2024-02-04'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement("https://zaiko.io/event/360532"), 
                name: TranslatableValues.create([
                    ['ja', 'アーカイブ'],
                    ['en', 'Live streaming archive'],
                ]),
            })
        ]
    }),
    new EventHistoryMaster({
        name: TranslatableValues.createUnifiedStatement('COLOR UP! Vol.2'),
        date: new Date('2024-02-18'),
        links: []
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪ vol.36'],
            ['en', 'Vcafe vol.36'],
        ]),
        date: new Date('2024-05-17'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/6753'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            })
        ]
    }),
    new EventHistoryMaster({
        name: TranslatableValues.createUnifiedStatement('Virtual Artist Fes VRide! Vol.10'),
        date: new Date('2024-06-01'),
        links: [
            new LinkMaster({
                name: TranslatableValues.create([
                    ['ja', '公式サイト'],
                    ['en', 'Official web site'],
                ]),
                url: TranslatableValues.createUnifiedStatement('https://www.real-virtual-live.com/vol10'),
            }),
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement("https://www.youtube.com/live/eYcNbmfMtM4"),
                name: TranslatableValues.create([
                    ["ja", "アーカイブ"],
                    ["en", "Live streaming archive"],
                ]),
            }),
        ]
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', 'vortex主催『#今日だけ最強ユニットLIVE』'],
            ['en', 'LIVE "The most powerful music unit for one day only" hosted by vortex'],
        ]),
        date: new Date('2024-06-09'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://pjblue.zaiko.io/item/364621'),
                name: TranslatableValues.create([
                    ['ja', 'アーカイブ'],
                    ['en', 'Live streaming archive'],
                ])
            })
        ]
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪ vol.47'],
            ['en', 'Vcafe vol.47'],
        ]),
        date: new Date('2024-07-27'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/7550'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            }) 
        ],
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪ vol.57'],
            ['en', 'Vcafe vol.57'],
        ]),
        date: new Date('2024-09-14'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/7974'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            })
        ],
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', '魔ノ姫こあく生誕3Dライブ～Showtime Syndrome～'],
            ['en', 'Koaku Manohime Birthday 3D Live ~ Showtime Syndrome ~'],
        ]),
        date: new Date('2024-10-19'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://pjblue.zaiko.io/item/366852'),
                name: TranslatableValues.create([
                    ['ja', 'アーカイブ'],
                    ['en', 'Live streaming archive'],
                ])
            }),
        ],
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', 'らいVおん vol.7'],
            ['en', 'らいVおん (LIVE&1on1) vol.7'],
        ]),
        date: new Date('2024-10-26'),
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪ vol.74'],
            ['en', 'Vcafe vol.74'],
        ]),
        date: new Date('2024-12-20'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/9179'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            })
        ],
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', '恋せよ男子2025 Virtual Sounds Borderlessコラボステージ'],
            ['en', 'Collaboration stage of "恋せよ男子2025" and "Virtual Sounds Borderless"']
        ]),
        date: new Date('2025-01-19'),
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪ vol.85'],
            ['en', 'Vcafe vol.85'],
        ]),
        date: new Date('2025-01-26'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/9731'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            }),
        ],
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪ vol.95'],
            ['en', 'Vcafe vol.95'],
        ]),
        date: new Date('2025-03-08'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/10071'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            }),
        ],
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
                ['ja', 'ぶいかふぇ♪ vol.112'],
                ['en', 'Vcafe vol.112'],
            ]),
        date: new Date('2025-05-02'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/10721'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            }),
        ],
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', '革命ロジック2025 Virtual Sounds Borderlessコラボステージ'],
            ['en', 'Collaboration stage of "革命ロジック2025" and "Virtual Sounds Borderless"']
        ]),
        date: new Date('2025-05-04'),
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', '魔ノ姫こあく×拠鳥きまゆ 2man Live「Broaden My World」'],
            ['en', 'Koaku Manohime and Kimayu Yorudo joint concert "Broaden My World"'],
        ]),
        date: new Date('2025-05-17'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/9958'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            }),
        ],
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', '魔ノ姫こあく×拠鳥きまゆ 2man Live 振替公演「(RE:)Broaden My World」'],
            ['en', 'Koaku Manohime and Kimayu Yorudo joint concert "(RE:)Broaden My World"'],
        ]),
        date: new Date('2025-05-28'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://youtu.be/txbCKRzZr-o'),
                name: TranslatableValues.createUnifiedStatement('Digest movie'),
            }),
        ],
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪ vol.127'],
            ['en', 'Vcafe vol.127'],
        ]),
        date: new Date('2025-06-14'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/11370'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            }),
        ],
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', 'ねくすてーじ vol.6'],
            ['en', 'nextage vol.6'],
        ]),
        date: new Date('2025-08-16'),
    }),
    new EventHistoryMaster({
        date: new Date("2025-10-04"),
        name: TranslatableValues.create([
            ["ja", "拠鳥きまゆ 2nd Oneman Live「人鳥は雷震を運んで」"],
            ["en", 'Kimayu Yorudo 2nd solo concert "Penguin carries the thunder shock."'],
        ]),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://www.zan-live.com/ja/live/detail/10603'),
                name: TranslatableValues.create([
                    ['ja', '現地 (下北沢レッグ) / 配信 (Z-aN) '],
                    ['en', 'Venue (Shimokitazawa ReG) / Streaming (Z-aN)'],
                ]),
            }),
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://v-meguri.com/event/yorudokimayu-2nd-onemanlive/'),
                name: TranslatableValues.create([
                    ['ja', 'ライブレポート'],
                    ['en', 'Report on V-meguri'],
                ])
            }),
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://youtu.be/Mgo37QMTsWY'),
                name: TranslatableValues.createUnifiedStatement('Digest movie'),
            }),
        ],
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', '#ぶいちゅっ vol.4'],
            ['en', 'Virtual Tuesday vol.4']
        ]),
        date: new Date('2025-10-21'),
    }),
    new EventHistoryMaster({
        name: TranslatableValues.createUnifiedStatement('​Virtual Artist Fes VRide! Vol.18'),
        date: new Date('2025-10-26'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://www.real-virtual-live.com/vol18'),
                name: TranslatableValues.create([
                    ['ja', '公式サイト'],
                    ['en', 'Official web site']
                ]),
            }),
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement("https://youtu.be/vQGOoGp2y50"),
                name: TranslatableValues.create([
                    ["ja", "アーカイブ"],
                    ["en", "Live streaming archive"],
                ]),
            }),
        ],
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪ vol.174'],
            ['en', 'Vcafe vol.174'],
        ]),
        date: new Date('2025-11-08'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/13656'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            }),
        ],
    }),
    new EventHistoryMaster({
        name: TranslatableValues.createUnifiedStatement('あるこーる・すぷらっしゅ vol.2'),
        date: new Date('2025-11-22'),
    }),
    new EventHistoryMaster({
        name: TranslatableValues.createUnifiedStatement('NaNa Fes ROOTS Winter'),
        date: new Date('2025-12-13'),
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪vol.191'],
            ['en', 'Vcafe vol.191'],
        ]),
        date: new Date('2025-12-27'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/13933'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            })
        ]
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', '#ぶいちゅっ presents ENTAS 7th Anniversary'],
            ['en', 'Virtual Tuesday presents ENTAS 7th Anniversary'],
        ]),
        date: new Date('2025-12-27'),
    }),
    new EventHistoryMaster({
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪vol.206'],
            ['en', 'Vcafe vol.206'],
        ]),
        date: new Date('2026-02-08 '),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/15087'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            }),
        ]
    }),
    new EventHistoryMaster({
        name: TranslatableValues.createUnifiedStatement('ProLight & ProVisual 2026'),
        date: new Date('2026-02-19'),
    }),
    new EventHistoryMaster({
        name: TranslatableValues.createUnifiedStatement('UMA Chaos Fes. vol.3'),
        date: new Date('2026-03-20'),
    }),
    new EventHistoryMaster({
        name: TranslatableValues.createUnifiedStatement('VIRTUAL IMPACT'),
        date: new Date('2025-04-05'),
    }),
    new EventHistoryMaster({
        date: new Date('2026-04-12'),
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪vol.234'],
            ['en', 'Vcafe vol.234'],
        ]),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/16913'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            }),
        ]
    }),
    new EventHistoryMaster({
        date: new Date('2026-05-09'),
        name: TranslatableValues.createUnifiedStatement('Under the Moon / Log_01 – Acoustic Live –'),
    }),
    new EventHistoryMaster({
        date: new Date('2026-05-17'),
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪vol.249'],
            ['en', 'Vcafe vol.249'],
        ]),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/17481'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            }),
        ],
    }),
    new EventHistoryMaster({
        date: new Date('2026-06-06'),
        name: TranslatableValues.createUnifiedStatement('RUMBLE LIVE'),
    }),
    new EventHistoryMaster({
        date: new Date('2026-06-28'),
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪vol.264'],
            ['en', 'Vcafe vol.264'],
        ]),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/18963'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            }),
        ],
    }),
    new EventHistoryMaster({
        date: new Date('2026-07-12'),
        name: TranslatableValues.createUnifiedStatement('AERU-LIVE Vol.5 DAY2'),
    }),
    new EventHistoryMaster({
        date: new Date('2026-07-23'),
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪ 路上ライブ'],
            ['en', 'Vcafe street live'],
        ]),
    }),
    new EventHistoryMaster({
        date: new Date('2026-08-08'),
        name: TranslatableValues.createUnifiedStatement('Vack-ON!! × SHUFFLE -CROSS REALITY- vol.9'),
        links: [
            new LinkMaster({
                name: TranslatableValues.createUnifiedStatement('Z-aN'),
                url: TranslatableValues.create([
                    ['ja', 'https://www.zan-live.com/ja/live/detail/10876'],
                    ['en', 'https://www.zan-live.com/en/live/detail/10876'],
                ]),
            }),
        ],
    }),
    new EventHistoryMaster({
        date: new Date('2026-08-14'),
        name: TranslatableValues.createUnifiedStatement('りあぷろサマーライブ Day.1'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://www.youtube.com/live/UsHcsWHwvO4'),
                name: TranslatableValues.create([
                    ['ja', 'アーカイブ'],
                    ['en', 'Live streaming archive'],
                ]),
            })
        ],
    }),
    new EventHistoryMaster({
        date: new Date('2026-09-04'),
        name: TranslatableValues.createUnifiedStatement(' バーチャルユニット戦V時代 ～第8回戦～'),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/21596'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            }),
        ],
    }),
    new EventHistoryMaster({
        date: new Date('2026-09-13'),
        name: TranslatableValues.create([
            ['ja', 'ぶいかふぇ♪vol.298'],
            ['en', 'Vcafe vol.298'],
        ]),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/20834'),
                name: TranslatableValues.createUnifiedStatement('bitfan'),
            }),
        ]
    }),
    new EventHistoryMaster({
        date: new Date('2026-10-10'),
        name: TranslatableValues.create([
            ['ja', '拠鳥きまゆ 3rd Oneman Live「存在唱命 -Project:Nov4-」'],
            ['en', 'Kimayu Yorudo 3rd solo concert "Sonz4ishoumei -Project:Nov4-"'],
        ]),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://www.echoline.online/kimayu-3rd-oneman-live-report/'),
                name: TranslatableValues.create([
                    ['ja', 'ライブレポート'],
                    ['en', 'Report on Echo Line'],
                ])
            }),
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://youtu.be/j6Dc8T6gJHU'),
                name: TranslatableValues.createUnifiedStatement('Digest movie'),
            }),
        ],
    }),
    new EventHistoryMaster({
        date: new Date('2026-10-18'),
        name: TranslatableValues.createUnifiedStatement('深海フェス2026「超・深海」 Day.2'),
        links: [
            new LinkMaster({
                name: TranslatableValues.create([
                    ['ja', 'アーカイブ'],
                    ['en', 'Live streaming archive'],
                ]),
                url: TranslatableValues.createUnifiedStatement('https://pjblue.zaiko.io/ja/item/383839'),
            }),
        ],
    }),
    new EventHistoryMaster({
        date: new Date('2026-10-24'),
        name: TranslatableValues.createUnifiedStatement('りあぷろ学園祭2026 Day1 2部公演'),
        links: [
            new LinkMaster({
                name: TranslatableValues.createUnifiedStatement('Blu-ray disc'),
                url: TranslatableValues.createUnifiedStatement('https://realizeproduction.stores.jp/items/6aae7f1968a1bed2d8c6ac68'),
            }),
        ],
    }),
    new EventHistoryMaster({
        date: new Date('2026-11-08'),
        name: TranslatableValues.createUnifiedStatement('ぶいかふぇ♪文化祭ライブ2026 DAY.2 第一部'),
        links: [
            new LinkMaster({
                name: TranslatableValues.createUnifiedStatement('bitfan'),
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/22326'),
            })
        ],
    }),
    new EventHistoryMaster({
        date: new Date('2026-11-29'),
        name: TranslatableValues.create([
            ['ja', 'ぶいかるライブ！'],
            ['en', 'BUIKARU Live!'],
        ]),
    }),
    new EventHistoryMaster({
        date: new Date('2026-12-13'),
        name: TranslatableValues.create([
            ['ja', '箱乃なかみ×KiMAYU 2MAN LIVE 「CROSS HEAD SHOT」'],
            ['en', 'HakonoNakami and KiMAYU joint concert "CROSS HEAD SHOT"'],
        ]),
    }),
];

export const japaneseProfile: Profile = {
    name: "KiMAYU",
    introductions: [
        "オリジナル曲はRock中心に活動するVsinger。",
        "「夢はPENGUIN RESEARCHと対バン&楽曲提供」を公言しており、自身のYouTubeチャネルにはPENGUIN RESEARCHおよびkemuの楽曲のカバーを投稿している。",
        "2021年には9か月連続リリース企画#nova_nextを実施し、期間中13曲をリリース。",
        "歌唱のほかに動画・ハンドライティング・作詞・VTuberロゴデザインなど活動は多岐にわたる。",
        "2025年にはPENGUIN RESEARCHの神田ジョンから楽曲提供を受け、夢の1つを実現。",
        "2020年に拠鳥(よるど) きまゆとして活動開始し、2026年秋からは活動名義をKiMAYUに改めた。"
    ],
    activities: [
        "2020-10-10 1st Single Penguin Novaリリースと同時に活動開始",
        "2021-04-10 9か月連続リリース企画 #nova_next 開始",
        "2021-10-24 3D お披露目",
        "2021-12-28 #nova_next 完結",
        "2022-04-24 初のM3 参加、1st EP sparklerをリリース",
        "2023-04-30 1st Album Say,をリリース",
        "2023-10-07 1st Oneman Live「PENGUIN A LIVE」を開催",
        "2025-04-27 2nd EP For,をリリース",
        "2025-05-17 魔ノ姫こあく×拠鳥きまゆ 2man Live「Broaden My World」を開催",
        "2025-05-28 魔ノ姫こあく×拠鳥きまゆ 2man Live 振替公演「(RE:)Broaden My World」を開催",
        "2025-07-31 4か月連続リリース企画 #FOR_RISING 開始",
        "2025-10-04 2nd Oneman Live「人鳥は雷震を運んで」を開催",
        "2025-10-30 #FOR_RISING 完結",
        "2026-04-26 3rd EP 身分証明唱をリリース",
        "2026-10-10 3rd Oneman Live「存在唱命 -Project:Nov4-」を開催",
    ],
};

export const englishProfile: Profile = {
    name: "KiMAYU",
    introductions: [
        "She is a virtual artist who focus on rock music.",
        "She respects PENGUIN RESEARCH and posts covers of PENGUIN RESEARCH and kemu songs on her YouTube channel.",
        "In 2021 she released over 13 songs as a deliverable of #nova_next (original music release project for 9 consecutive months).",
        "She is also a multi-creator of videos, hand writing, lyrics, VTuber logo design, etc.",
        "In 2025 one of her dreams came true when John Kanda (from PENGUIN RESEARCH) provided her with a song.",
        "She began her career in 2020 under the name Yorudo Kimayu, and changed her stage name to KiMAYU in the fall of 2026.",
    ],
    activities: [
        "2020-10-10 Started activities with the release of Penguin Nova",
        "2021-04-10 Started #nova_next project",
        "2021-10-24 Unveiled 3D model",
        "2021-12-28 Completed #nova_next project",
        "2022-04-24 Released 1st EP sparkler",
        "2023-04-30 Released 1st Album Say,",
        '2023-10-07 1st solo concert "PENGUIN A LIVE"',
        "2025-04-27 Released 2nd EP For,",
        '2025-05-17 Koaku Manohime and Kimayu Yorudo joint concert "Broaden My World"',
        '2025-05-28 Koaku Manohime and Kimayu Yorudo joint concert "(RE:)Broaden My World"',
        "2025-07-31 Started #FOR_RISING project",
        '2025-10-04 2nd solo concert "Penguin carries the thunder shock."',
        "2025-10-30 Completed #FOR_RISING project",
        "2026-04-26 Released 3rd EP 身分証明唱",
        '2026-10-10 3rd solo concert "Sonz4ishoumei -Project:Nov4-"',
    ],
}

export class InMemoryBiographyService implements BiographyService {
    getProfile(locale: SupportedLocale): Profile {
        switch(locale) {
            case "en":
                return englishProfile;
            default:
                return japaneseProfile;
        }
    }
    listCollaborations(locale: SupportedLocale): Collaboration[] {
        return collaborationMasterData.map((master) => {
            return master.getCollaboration(locale);
        })
    }
    listEventHistories(locale: SupportedLocale): EventHistory[] {
        return eventHistoryMasterData.map((master) => {
            return master.getEventHistory(locale);
        });
    }
};