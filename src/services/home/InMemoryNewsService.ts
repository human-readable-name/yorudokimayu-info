import { SupportedLocale } from "../../constants/i18n";
import { LinkMaster } from "../common/Link";
import { TranslatableValues } from "../i18n/TranslatableValues";
import { NewsItem, NewsService } from "./NewsService";

export class NewsMaster {
    private text: TranslatableValues;
    private links: LinkMaster[];
    constructor(props: {text: TranslatableValues, links?: LinkMaster[]}) {
        this.text = props.text;
        this.links = props.links || [];
    }
    getNewsItem(locale: SupportedLocale): NewsItem {
        return {
            text: this.text.getLocalizedValue(locale),
            links: this.links.map((linkMaster) => {
                return linkMaster.getLinkItem(locale);
            }),
        };
    }
}

const newsMasterData: NewsMaster[] = [
    new NewsMaster({
        text: TranslatableValues.create([
            ['ja', '2026-12-13 箱乃なかみ×KiMAYU 2MAN LIVE 「CROSS HEAD SHOT」'],
            ['en', '2026-12-13 HakonoNakami and KiMAYU joint concert "CROSS HEAD SHOT"'],
        ]),
        links: [
            new LinkMaster({
                name: TranslatableValues.create([
                    ['ja', '現地 (池袋周辺) チケット'],
                    ['en', 'Venue (around Ikebukuro) ticket'],
                ]),
                url: TranslatableValues.createUnifiedStatement('https://tiget.net/events/521436'),
            }),
            new LinkMaster({
                name: TranslatableValues.create([
                    ['ja', '配信 (Streamticket) チケット'],
                    ['en', 'Streaming (Streamticket) ticket']
                ]),
                url: TranslatableValues.createUnifiedStatement('https://www.stream-ticket.com/events/detail/3002.html'),
            }),
        ],
    }),
    new NewsMaster({
        text: TranslatableValues.create([
            ['ja', '2027-02-07 ぶいかふぇ♪vol.349 『High ResoniX 1st GIG』'],
            ['en', '2027-02-07 Vcafe vol.349 "High ResoniX 1st GIG"'],
        ]),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/25706'),
                name: TranslatableValues.create([
                    ['ja', '現地 (LIVE SPACE Q) / 配信 (bitfan) チケット'],
                    ['en', 'Venue (LIVE SPACE Q) / Streaming (bitfan) ticket'],
                ]),
            })
        ],
    }),
    new NewsMaster({
        text: TranslatableValues.create([
            ['ja', '2027-02-28 ぶいかふぇ♪vol.358'],
            ['en', '2027-02-28 Vcafe vol.358'],
        ]),
        links: [
            new LinkMaster({
                url: TranslatableValues.createUnifiedStatement('https://jcm-event.bitfan.id/events/25537'),
                name: TranslatableValues.create([
                    ['ja', '現地 (LIVE SPACE Q) / 配信 (bitfan) チケット'],
                    ['en', 'Venue (LIVE SPACE Q) / Streaming (bitfan) ticket'],
                ]),
            })
        ],
    }),
];

export class InMemoryNewsService implements NewsService {
    listNews(locale: SupportedLocale): NewsItem[] {
        return newsMasterData.map((master) => {
            return master.getNewsItem(locale);
        })
    }
}