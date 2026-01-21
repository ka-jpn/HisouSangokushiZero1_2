'use strict';
namespace MyUtil {
    export type Maybe<T> = T | null | undefined;
    export type MapLike<K, V> = Map<K, V> | ReadonlyMap<K, V>;
    export type SetLike<T> = Set<T> | ReadonlySet<T>;
    export type ElemProperty = { styles?: string, classes?: string[], id?: string, name?: string, textContent?: string, innerText?: string, innerHtml?: string, children?: readonly HTMLElement[], type?: string, checked?: boolean, htmlFor?: string, oninput?: (e: Event) => void, onclick?: (e: Event) => void };
    /**なにもしない関数です*/
    export const nothing = (): void => { };
    /**elemをそのまま返します*/
    export const identity = <T>(elem: T): T => elem;
    /**elemにfuncを適用して返します*/
    export const apply = <T, U>(elem: T, func: (elem: T) => U): U => func(elem);
    /**elemがnullでもundefinedでもない時にだけfuncを適用して返します*/
    export const maybeApply = <T, U>(elem: Maybe<T>, func: (elem: NonNullable<T>) => U): Maybe<U> => MyUtil.isJust(elem) ? MyUtil.apply(elem, func) : null;
    /**valueがnullでもundefinedでもないかを取得します TypeGuardが効きます*/
    export const isJust = <T>(value: T): value is NonNullable<T> => value != null;
    /**range(実数)未満の乱数を生成して返します*/
    export const random = (range: number): number => Math.random() * range;
    /**重複を除きます*/
    export const unique = <T>(array: T[]): T[] => Array.from(new Set(array).values());
    /**指定した要素数を持つ指定したインデックスからの変換関数を適用したarrayを返します*/
    export const rangedArray = <T>(length: number, valueCreator: (index: number) => T): T[] => Array(length).fill(null).map((_, i) => i).map(valueCreator);
    /**arrayLikeの配列表現でのシャローコピーを返します 入力された配列やSetは変更されません*/
    export const toArray = <T>(arrayLike: Iterable<T>): T[] => [...arrayLike];
    /**arrayの先頭からtakeNum長の要素の配列を取得します 入力された配列は変更されません*/
    export const take = <T>(array: readonly T[], takeNum: number): T[] => array.slice(0, takeNum);
    /**arrayの先頭からtakeNum長の要素を除いた要素の配列を取得します 入力された配列は変更されません*/
    export const drop = <T>(array: readonly T[], dropNum: number): T[] => array.slice(dropNum);
    /**arrayの数値合計を返します 入力された配列は変更されません*/
    export const sum = (array: readonly number[]): number => array.reduce((sum, element) => sum + element, 0);
    /**baseArrayのaddPosition番目にaddArrayを挿入して返します 入力された配列は変更されません*/
    export const insertArray = <T>(baseArray: readonly T[], addPosition: number, addArray: T[]): T[] => MyUtil.take(baseArray, addPosition).concat(addArray).concat(MyUtil.drop(baseArray, addPosition));
    /**arrayからnullとundefinedの要素を取り除いて返します 入力された配列は変更されません*/
    export const dropNull = <T>(array: readonly Maybe<T>[]): T[] => array.filter((item): item is T => MyUtil.isJust(item));
    /**mapのシャローコピーを返します 入力されたmapは変更されません*/
    export const copyMap = <T extends MapLike<K, V>, K, V>(map: T): T => <T>new Map(map);
    /**mapの指定したキーに対応する値に変換関数を適用したmapを返します 入力されたmapが変更されます*/
    export const changeMap = <T extends Map<K, V>, K, V>(map: T, key: K, convertFunc: (arg: V) => V): T => MyUtil.maybeApply(map.get(key), elem => map.set(key, convertFunc(elem))) ?? map;
    /**mapの指定したキーに対応する値に変換関数を適用したmapを返します 入力されたmapは変更されません*/
    export const updateMap = <T extends MapLike<K, V>, K, V>(map: T, key: K, convertFunc: (arg: V) => V): T => <T>MyUtil.changeMap(new Map(map), key, convertFunc);
    /**mapの指定したキー配列に対応する値に変換関数を適用したmapを返します 入力されたmapは変更されません*/
    export const updatesMap = <T extends MapLike<K, V>, K, V>(map: T, keys: readonly K[], convertFunc: (arg: V) => V): T => <T>keys.reduce((map, key) => MyUtil.changeMap(map, key, convertFunc), new Map(map));
    /**setの指定した値を取り除いたsetを返します 入力されたsetは変更されません*/
    export const removeSet = <T1 extends IterableIterator<U> | SetLike<U>, T2 extends SetLike<U>, U>(baseSet: T1, removeElemsSet: T2): T2 => <T2>new Set([...baseSet].filter(item => !removeElemsSet.has(item)));
    /**mapの指定したキーを取り除いたmapを返します 入力されたmapは変更されません*/
    export const removeMap = <T extends MapLike<K, V>, K, V>(baseMap: T, removeKeysSet: SetLike<K>): T => <T>new Map([...baseMap].filter(([key]) => !removeKeysSet.has(key)));
    /**指定したset配列を結合したsetを返します 入力されたsetは変更されません*/
    export const unionSet = <T extends SetLike<U>, U>(baseSet: T, ...addSets: readonly T[]): T => <T>new Set([...baseSet].concat(addSets.map(item => [...item]).flat()));
    /**指定したmap配列を結合したmapを返します 入力されたmapは変更されません*/
    export const unionMap = <T extends MapLike<K, V>, K, V>(baseMap: T, ...addMaps: readonly T[]): T => <T>new Map([...baseMap].concat(addMaps.map(item => [...item]).flat()));
    /**mapの指定したポジションに指定したmapを挿入したmapを返します 入力されたmapは変更されません*/
    export const insertMap = <T extends MapLike<K, V>, K, V>(baseMap: T, position: number, addMap: T): T => <T>new Map(MyUtil.insertArray([...baseMap], position, [...addMap]));
    export const ToReadonlyMap = <K, V>(elems: readonly (readonly [K, V])[]): ReadonlyMap<K, V> => new Map(elems);
    export const ToReadonlySet = <V>(elems: readonly V[]): ReadonlySet<V> => new Set(elems);
    /**2つのarrayをzipして返します 入力されたarrayは変更されません*/
    export const zip = <T1, T2>(array1: readonly T1[], array2: readonly T2[]): [T1, T2][] => MyUtil.rangedArray(Math.max(array1.length, array2.length), (index) => [array1[index], array2[index]]);
    /**arrayの先頭を返します 入力されたarrayは変更されません*/
    export const pickHead = <T>(array: readonly T[]): Maybe<T> => array.at(0);
    /**arrayの末尾を返します 入力されたarrayは変更されません*/
    export const pickTail = <T>(array: readonly T[]): Maybe<T> => array.at(-1);
    /**arrayの要素のうちランダムに一つを返します 入力されたarrayは変更されません*/
    export const pickAny = <T>(array: readonly T[]): KeyValuePair<boolean, T> => MyUtil.apply(array.at(Math.floor(MyUtil.random(array.length))), item => item != null ? new KeyValuePair(true, item) : new KeyValuePair(false, null!));
    /**arrayの要素から指定した要素と等価のもの最初の1つを除いたものを返します 入力されたarrayは変更されません*/
    export const removeOne = <T>(array: readonly T[], removeElem: T): T[] => array.toSpliced(array.findIndex(elem => elem == removeElem), 1);
    /**arrayの要素から指定した要素と等価のもの全てを除いたものを返します 入力されたarrayは変更されません*/
    export const removeAll = <T>(array: readonly T[], removeElem: T): T[] => array.filter(elem => elem != removeElem);
    /**オブジェクトのfreezeを内部まで行います*/
    export const deepFreeze = <T>(elem: T): Readonly<T> => ((elem: unknown): elem is object => !Object.isFrozen(elem))(elem) ? (elem => { for (const propName of Reflect.ownKeys(elem) as (keyof typeof elem)[]) { deepFreeze(elem[propName]); } return Object.freeze(elem); })(elem) : elem;
    /**ミリ秒単位で指定した期間プログラム実行を待機します*/
    export const wait = async (waitTimeMillisecond: number): Promise<void> => new Promise(resolve => setTimeout(resolve, waitTimeMillisecond));
    export const fractionTextToNumber = (fractionText: string) => MyUtil.apply(fractionText.split('/'), ([numerator, denominator]) => Number(numerator) / Number(denominator));
    export class CreateElem {
        private static setStyles = <T extends HTMLElement>(elem: T, styles: Maybe<string>): T => { if (styles != null) { elem.style.cssText = styles; } return elem; }
        private static setClasses = <T extends HTMLElement>(elem: T, classes: Maybe<string[]>): T => { if (classes != null) { elem.className = classes.join(' '); } return elem; }
        private static setId = <T extends HTMLElement>(elem: T, id: Maybe<string>): T => { if (id != null) { elem.id = id; } return elem; }
        private static setName = <T extends HTMLElement>(elem: T, name: Maybe<string>): T => { if (name != null && 'name' in elem) { elem.name = name; } return elem; }
        private static setTextcontent = <T extends HTMLElement>(elem: T, text: Maybe<string>): T => { if (text != null) { elem.textContent = text; } return elem; }
        private static setInnertext = <T extends HTMLElement>(elem: T, text: Maybe<string>): T => { if (text != null) { elem.innerText = text; } return elem; }
        private static setInnerHtml = <T extends HTMLElement>(elem: T, text: Maybe<string>): T => { if (text != null) { elem.innerHTML = text; } return elem; }
        private static setChildren = <T extends HTMLElement>(elem: T, items: Maybe<readonly Node[]>): T => { if (items != null) { elem.replaceChildren(...items); } return elem; }
        private static setType = <T extends HTMLElement>(elem: T, type: Maybe<string>): T => { if (type != null && 'type' in elem) { elem.type = type; } return elem; }
        private static setChecked = <T extends HTMLElement>(elem: T, checked: Maybe<boolean>): T => { if (checked != null && 'checked' in elem) { elem.checked = checked; } return elem; }
        private static setHtmlfor = <T extends HTMLElement>(elem: T, htmlfor: Maybe<string>): T => { if (htmlfor != null && 'htmlfor' in elem) { elem.htmlfor = htmlfor; } return elem; }
        private static setOninput = <T extends HTMLElement>(elem: T, oninput: Maybe<(e: Event) => void>): T => { if (oninput != null) { elem.oninput = oninput; } return elem; }
        private static setOnclick = <T extends HTMLElement>(elem: T, onclick: Maybe<(e: Event) => void>): T => { if (onclick != null) { elem.onclick = onclick; } return elem; }
        private static sets = <T extends HTMLElement>(elem: T, prop: ElemProperty) => {
            CreateElem.setStyles(elem, prop.styles), CreateElem.setClasses(elem, prop.classes); CreateElem.setId(elem, prop.id); CreateElem.setName(elem, prop.name); CreateElem.setTextcontent(elem, prop.textContent); CreateElem.setInnertext(elem, prop.innerText); CreateElem.setInnerHtml(elem, prop.innerHtml);
            CreateElem.setChildren(elem, prop.children); CreateElem.setType(elem, prop.type); CreateElem.setChecked(elem, prop.checked); CreateElem.setHtmlfor(elem, prop.htmlFor); CreateElem.setOninput(elem, prop.oninput); CreateElem.setOnclick(elem, prop.onclick); return elem;
        };
        public static label = (elemProperty: ElemProperty): HTMLLabelElement => CreateElem.sets(document.createElement('label'), elemProperty);
        public static panel = (elemProperty: ElemProperty): HTMLDivElement => CreateElem.sets(document.createElement('div'), elemProperty);
        public static button = (elemProperty: ElemProperty): HTMLButtonElement => CreateElem.sets(document.createElement('button'), elemProperty);
        public static input = (elemProperty: ElemProperty): HTMLInputElement => CreateElem.sets(document.createElement('input'), elemProperty);
        public static check = (elemProperty: ElemProperty): HTMLDivElement => CreateElem.panel({ styles: elemProperty.styles, classes: elemProperty.classes, children: [CreateElem.input({ id: elemProperty.id, type: 'checkbox', checked: elemProperty.checked, oninput: elemProperty.oninput, name: elemProperty.name }), CreateElem.label({ textContent: elemProperty.textContent, innerText: elemProperty.innerText, innerHtml: elemProperty.innerHtml, htmlFor: elemProperty.id })] });
        public static radio = (elemProperty: ElemProperty): HTMLDivElement => CreateElem.panel({ styles: elemProperty.styles, classes: elemProperty.classes, children: [CreateElem.input({ id: elemProperty.id, type: 'radio', checked: elemProperty.checked, oninput: elemProperty.oninput, name: elemProperty.name }), CreateElem.label({ textContent: elemProperty.textContent, innerText: elemProperty.innerText, innerHtml: elemProperty.innerHtml, htmlFor: elemProperty.id })] });
        public static slider = (elemProperty: ElemProperty): HTMLInputElement => CreateElem.input({ ...elemProperty, type: 'range' });
        public static select = (elemProperty: ElemProperty): HTMLSelectElement => CreateElem.sets(document.createElement('select'), elemProperty);
        public static selectorOption = (elemProperty: ElemProperty): HTMLOptionElement => CreateElem.sets(document.createElement('option'), elemProperty);
        public static textarea = (elemProperty: ElemProperty) => CreateElem.sets(document.createElement('textarea'), elemProperty);
    }
    export class KeyValuePair<T1, T2> {
        public readonly key: T1;
        public readonly value: T2;
        constructor(key: T1, value: T2) {
            this.key = key;
            this.value = value;
        }
    }
}
class GameInfo {
    public static readonly name = '悲愴三国志Zero バージョン2';
    public static readonly version = '1.0';
}
class WrapText {
    public readonly text: string;
    constructor(text: string) {
        this.text = text;
    }
}
class Cell extends WrapText { }
class Country extends WrapText { }
class AttackJudge extends WrapText { }
class GameParam {
    public cellCountryMap: Map<Cell, Country>=new Map();
    public countryInfoMap: Map<Country, CountryInfo>=new Map();
    public playTurn: number=0;
    public maybePlayCountry: MyUtil.Maybe<Country>=null;
    public playerMaxCellNum: number=0;
    public gameLog: string='';
    constructor() {
        this.init();
    }
    init() {
        this.cellCountryMap = new Map(ConstData.cellCountryMap);
        this.countryInfoMap = new Map(Countrys.list.map(country => [country, new CountryInfo(null, 0)]));
        this.playTurn = 0;
        this.maybePlayCountry = null;
        this.playerMaxCellNum = 0;
        this.gameLog = '';
    }
}
class CountryInfo {
    public readonly attackTarget: MyUtil.Maybe<Cell>;
    public readonly sleepTurnNum: number;
    constructor(attackTarget: Readonly<MyUtil.Maybe<Cell>>, sleepTurnNum: number) {
        this.attackTarget = attackTarget;
        this.sleepTurnNum = sleepTurnNum;
    }
}
class CellInfo {
    public readonly position: CellPosition;
    public readonly roadConnection: RoadConnection;
    constructor(position: Readonly<CellPosition>, roadConnection: Readonly<RoadConnection>) {
        this.position = position;
        this.roadConnection = roadConnection;
    }
}
class CellPosition {
    static readonly xMin = -20;
    static readonly yMin = -20;
    static readonly xMax = 450;
    static readonly yMax = 400;
    static readonly gameElemWidthScale = 100 / (CellPosition.xMax - CellPosition.xMin);
    static readonly gameElemHeightScale = 100 / (CellPosition.yMax - CellPosition.yMin);
    public readonly left: number;
    public readonly top: number;
    public readonly width: number;
    public readonly height: number;
    constructor(left: number, top: number, width: number, height: number) {
        this.left = left;
        this.top = top;
        this.width = width;
        this.height = height;
    }
}
class RoadConnection {
    public readonly values: readonly Cell[];
    constructor(values: readonly Readonly<Cell>[]) {
        this.values = values;
    }
}
class Cells {
    public static readonly yuusyuu = new Cell('幽州');
    public static readonly kihei = new Cell('冀并');
    public static readonly seizyo = new Cell('青徐');
    public static readonly sisyuu = new Cell('司州');
    public static readonly enyo = new Cell('兗豫');
    public static readonly youryou = new Cell('雍涼');
    public static readonly keihoku = new Cell('荊北');
    public static readonly keinan = new Cell('荊南');
    public static readonly youhoku = new Cell('揚北');
    public static readonly younan = new Cell('揚南');
    public static readonly kousyuuhigashi = new Cell('広州');
    public static readonly kousyuunishi = new Cell('交州');
    public static readonly ekihoku = new Cell('益北');
    public static readonly ekityuu = new Cell('益中');
    public static readonly ekinan = new Cell('益南');
    public static readonly nanban = new Cell('南蛮');
    public static readonly isyuu = new Cell('夷州');
    public static readonly kitakyoudo = new Cell('北匈奴');
    public static readonly kyou = new Cell('羌');
    public static readonly tei = new Cell('氐');
    public static readonly minamikyoudo = new Cell('南匈奴');
    public static readonly senpinishi = new Cell('鮮卑西');
    public static readonly senpihigashi = new Cell('鮮卑東');
    public static readonly ugan = new Cell('烏丸');
    public static readonly list = MyUtil.deepFreeze([
        this.yuusyuu, this.kihei, this.seizyo, this.sisyuu, this.enyo, this.youryou, this.keihoku, this.keinan, this.youhoku, this.younan, this.kousyuuhigashi, this.kousyuunishi, this.ekihoku, this.ekityuu, this.ekinan,
        this.nanban, this.isyuu, this.kitakyoudo, this.kyou, this.tei, this.minamikyoudo, this.senpinishi, this.senpihigashi, this.ugan
    ]);
}
class Countrys {
    public static readonly gi = new Country('魏');
    public static readonly go = new Country('呉');
    public static readonly syokukan = new Country('蜀漢');
    public static readonly en = new Country('燕');
    public static readonly si = new Country('士氏');
    public static readonly nanban = new Country('南蛮');
    public static readonly toui = new Country('東夷');
    public static readonly kitakyoudo = new Country('北匈奴');
    public static readonly kyou = new Country('羌');
    public static readonly tei = new Country('氐');
    public static readonly minamikyoudo = new Country('南匈奴');
    public static readonly senpi = new Country('鮮卑');
    public static readonly ugan = new Country('烏丸');
    public static readonly list = MyUtil.deepFreeze([this.gi, this.go, this.syokukan, this.en, this.si, this.nanban, this.toui, this.kitakyoudo, this.kyou, this.tei, this.minamikyoudo, this.senpi, this.ugan]);
}
class AttackJudges {
    public static readonly crushing = new AttackJudge('大勝');
    public static readonly win = new AttackJudge('辛勝');
    public static readonly defeat = new AttackJudge('惜敗');
    public static readonly rout = new AttackJudge('大敗');
    public static readonly list = MyUtil.deepFreeze([this.crushing, this.win, this.defeat, this.rout]);
}
class ConstData {
    public static readonly blockBattleJudges = MyUtil.deepFreeze(MyUtil.zip(AttackJudges.list, [10, 30, 70, 100]).map(([attackRank, threshold]) => new MyUtil.KeyValuePair(attackRank, threshold)));
    public static readonly normalBattleJudges = MyUtil.deepFreeze(MyUtil.zip(AttackJudges.list, [10, 50, 90, 100]).map(([attackRank, threshold]) => new MyUtil.KeyValuePair(attackRank, threshold)));
    public static readonly cellCountryMap = MyUtil.ToReadonlyMap([
        [Cells.yuusyuu, Countrys.en],
        [Cells.kihei, Countrys.gi],
        [Cells.seizyo, Countrys.gi],
        [Cells.sisyuu, Countrys.gi],
        [Cells.enyo, Countrys.gi],
        [Cells.youryou, Countrys.gi],
        [Cells.keihoku, Countrys.gi],
        [Cells.keinan, Countrys.go],
        [Cells.youhoku, Countrys.go],
        [Cells.younan, Countrys.go],
        [Cells.kousyuuhigashi, Countrys.go],
        [Cells.kousyuunishi, Countrys.si],
        [Cells.ekihoku, Countrys.syokukan],
        [Cells.ekityuu, Countrys.syokukan],
        [Cells.ekinan, Countrys.syokukan],
        [Cells.nanban, Countrys.nanban],
        [Cells.isyuu, Countrys.toui],
        [Cells.kitakyoudo, Countrys.kitakyoudo],
        [Cells.kyou, Countrys.kyou],
        [Cells.tei, Countrys.tei],
        [Cells.minamikyoudo, Countrys.minamikyoudo],
        [Cells.senpinishi, Countrys.senpi],
        [Cells.senpihigashi, Countrys.senpi],
        [Cells.ugan, Countrys.ugan],
    ]);
    static readonly cellInfoMap = new Map([
        [Cells.yuusyuu, new CellInfo(new CellPosition(330, 40, 120, 55), new RoadConnection([Cells.kihei, Cells.senpihigashi, Cells.ugan]))],
        [Cells.kihei, new CellInfo(new CellPosition(240, 40, 85, 85), new RoadConnection([Cells.yuusyuu, Cells.seizyo, Cells.sisyuu, Cells.enyo, Cells.minamikyoudo, Cells.senpihigashi]))],
        [Cells.seizyo, new CellInfo(new CellPosition(325, 115, 75, 75), new RoadConnection([Cells.kihei, Cells.enyo, Cells.youhoku]))],
        [Cells.sisyuu, new CellInfo(new CellPosition(135, 110, 105, 65), new RoadConnection([Cells.kihei, Cells.enyo, Cells.keihoku, Cells.youryou, Cells.minamikyoudo]))],
        [Cells.enyo, new CellInfo(new CellPosition(245, 130, 75, 60), new RoadConnection([Cells.kihei, Cells.seizyo, Cells.sisyuu, Cells.youhoku]))],
        [Cells.youryou, new CellInfo(new CellPosition(50, 40, 80, 115), new RoadConnection([Cells.sisyuu, Cells.ekihoku, Cells.kitakyoudo, Cells.kyou, Cells.tei, Cells.minamikyoudo, Cells.senpinishi]))],
        [Cells.keihoku, new CellInfo(new CellPosition(135, 180, 110, 60), new RoadConnection([Cells.sisyuu, Cells.keinan, Cells.youhoku, Cells.ekihoku]))],
        [Cells.keinan, new CellInfo(new CellPosition(135, 245, 120, 70), new RoadConnection([Cells.keihoku, Cells.younan, Cells.kousyuunishi, Cells.ekityuu, Cells.ekinan]))],
        [Cells.youhoku, new CellInfo(new CellPosition(250, 195, 135, 55), new RoadConnection([Cells.seizyo, Cells.enyo, Cells.keihoku, Cells.younan]))],
        [Cells.younan, new CellInfo(new CellPosition(260, 255, 125, 55), new RoadConnection([Cells.keinan, Cells.youhoku, Cells.kousyuuhigashi, Cells.isyuu]))],
        [Cells.kousyuuhigashi, new CellInfo(new CellPosition(245, 315, 105, 55), new RoadConnection([Cells.younan, Cells.kousyuunishi, Cells.isyuu]))],
        [Cells.kousyuunishi, new CellInfo(new CellPosition(135, 320, 105, 70), new RoadConnection([Cells.keinan, Cells.kousyuuhigashi, Cells.ekinan, Cells.nanban]))],
        [Cells.ekihoku, new CellInfo(new CellPosition(50, 160, 80, 60), new RoadConnection([Cells.youryou, Cells.keihoku, Cells.ekityuu, Cells.tei]))],
        [Cells.ekityuu, new CellInfo(new CellPosition(-20, 225, 150, 55), new RoadConnection([Cells.keinan, Cells.ekihoku, Cells.ekinan, Cells.tei]))],
        [Cells.ekinan, new CellInfo(new CellPosition(-20, 285, 150, 55), new RoadConnection([Cells.keinan, Cells.kousyuunishi, Cells.ekityuu, Cells.nanban]))],
        [Cells.nanban, new CellInfo(new CellPosition(-20, 345, 150, 55), new RoadConnection([Cells.kousyuunishi, Cells.ekinan]))],
        [Cells.isyuu, new CellInfo(new CellPosition(385, 325, 65, 75), new RoadConnection([Cells.younan, Cells.kousyuuhigashi]))],
        [Cells.kitakyoudo, new CellInfo(new CellPosition(-20, -20, 100, 55), new RoadConnection([Cells.youryou, Cells.kyou, Cells.senpinishi]))],
        [Cells.kyou, new CellInfo(new CellPosition(-20, 40, 65, 90), new RoadConnection([Cells.youryou, Cells.kitakyoudo, Cells.tei]))],
        [Cells.tei, new CellInfo(new CellPosition(-20, 135, 65, 85), new RoadConnection([Cells.youryou, Cells.ekihoku, Cells.ekityuu, Cells.kyou]))],
        [Cells.minamikyoudo, new CellInfo(new CellPosition(135, 40, 100, 65), new RoadConnection([Cells.kihei, Cells.sisyuu, Cells.youryou, Cells.senpinishi]))],
        [Cells.senpinishi, new CellInfo(new CellPosition(85, -20, 130, 55), new RoadConnection([Cells.youryou, Cells.kitakyoudo, Cells.minamikyoudo, Cells.senpihigashi]))],
        [Cells.senpihigashi, new CellInfo(new CellPosition(220, -20, 130, 55), new RoadConnection([Cells.yuusyuu, Cells.kihei, Cells.senpinishi, Cells.ugan]))],
        [Cells.ugan, new CellInfo(new CellPosition(355, -20, 95, 55), new RoadConnection([Cells.yuusyuu, Cells.senpihigashi]))],
    ]);
}
class UIOperation {
    private static readonly getElementById = (...texts: string[]) => document.getElementById(texts.join(''));
    private static readonly maybeLoadingPanel: MyUtil.Maybe<HTMLElement> = UIOperation.getElementById('loadingPanel');
    private static readonly maybeMapRoadPanel: MyUtil.Maybe<HTMLElement> = UIOperation.getElementById('mapRoadPanel');
    private static readonly maybeMapCellPanel: MyUtil.Maybe<HTMLElement> = UIOperation.getElementById('mapCellPanel');
    private static readonly maybeGameExPanel: MyUtil.Maybe<HTMLElement> = UIOperation.getElementById('gameExPanel');
    private static readonly maybeInitButton: MyUtil.Maybe<HTMLElement> = UIOperation.getElementById('initButton');
    private static readonly maybeLogScrollPanel: MyUtil.Maybe<HTMLElement> = UIOperation.getElementById('logScrollPanel');
    private static readonly maybeMessagePanel: MyUtil.Maybe<HTMLElement> = UIOperation.getElementById('messagePanel');
    private static readonly cellButtonClassName = 'cellButton';
    private static readonly processingCellButtonClassName = 'processingCellButton';
    private static readonly idlingCellButtonClassName = 'idlingCellButton';
    private static readonly hideClassName = 'hide';
    public static readonly loadComplete = () => UIOperation.maybeLoadingPanel?.classList.add(UIOperation.hideClassName);
    public static readonly attachInitButtonAction = (initPressedAction: () => void) => MyUtil.maybeApply(UIOperation.maybeInitButton, initButton => initButton.onclick = initPressedAction);
    public static readonly Message = class Message {
        private static readonly replace = (message: string) => MyUtil.maybeApply(UIOperation.maybeMessagePanel, messagePanel => messagePanel.textContent = message);
        public static readonly init = () => Message.replace('プレイする勢力を選んでゲーム開始');
        public static readonly turn = (playerCountryName: MyUtil.Maybe<string>, playTurn: number, countryCellNum: MyUtil.Maybe<number>) => Message.replace(`ゲーム中 プレイヤー:${playerCountryName} ターン数:${playTurn} 領土:${countryCellNum}/${ConstData.cellCountryMap.size}`);
        public static readonly win = (playerCountryName: MyUtil.Maybe<string>) => Message.replace(`ゲーム終了 勝利:プレイヤー勢力${playerCountryName}による統一`);
        public static readonly lose = (playerCountryName: MyUtil.Maybe<string>) => Message.replace(`ゲーム終了 敗北:プレイヤー勢力${playerCountryName}の滅亡`);
    }
    public static readonly Log = class Log {
        private static readonly append = (message: string) => {
            const isAlreadyScrollBottom = MyUtil.maybeApply(UIOperation.maybeLogScrollPanel, logScrollPanel => logScrollPanel.scrollTop == logScrollPanel.scrollHeight - logScrollPanel.clientHeight) ?? false;
            UIOperation.maybeLogScrollPanel?.appendChild(MyUtil.CreateElem.panel({ textContent: message }));
            isAlreadyScrollBottom ? MyUtil.maybeApply(UIOperation.maybeLogScrollPanel, logScrollPanel => logScrollPanel.scrollTop = logScrollPanel.scrollHeight - logScrollPanel.clientHeight) : MyUtil.nothing();
        }
        public static readonly init = () => { UIOperation.maybeLogScrollPanel?.replaceChildren(); Log.append(`${GameInfo.name} ver.${GameInfo.version}`); };
        public static readonly start = (playerCountryName: MyUtil.Maybe<string>) => Log.append(`${playerCountryName}でプレイ開始`);
        public static readonly turn = (playTurn: number) => Log.append(`--------第${playTurn}ターン--------`);
        public static readonly thinkPhase = () => Log.append(`----戦略フェイズ----`);
        public static readonly sleepCountry = (countryName: string, sleepTurnNum: number) => Log.append(`${countryName}は国力回復中(残り${sleepTurnNum}ターン)`);
        public static readonly attackCountry = (countryName: string, maybeTarget: MyUtil.Maybe<Cell>) => Log.append(maybeTarget == null ? `${countryName}は防衛に専念(大勝率+20%,惜敗率-20%)` : `${countryName}は${maybeTarget.text}へ侵攻`);
        public static readonly executePhase = () => Log.append(`----行動フェイズ----`);
        public static readonly failAttack = (countryName: string) => Log.append(`${countryName}の軍事行動は${countryName}滅亡により実行されませんでした`);
        public static readonly attack = (countryName: string, targetCountryName: string, targetCellName: string, targetIsDefence: boolean, battleJudgeName: MyUtil.Maybe<string>, battleRandomValue: number) => Log.append(`${countryName}による${targetCountryName}の${targetCellName}${targetIsDefence ? '(防)' : ''}侵攻戦：${countryName}の${battleJudgeName} 乱数${battleRandomValue}`);
        public static readonly get = (countryName: string, targetCellName: string) => Log.append(`${targetCellName}は${countryName}領となりました`);
        public static readonly perish = (countryName: string, fromCountryName: string) => Log.append(`${countryName}は${fromCountryName}により滅亡しました`);
        public static readonly win = (playerCountryName: MyUtil.Maybe<string>) => Log.append(`--------${playerCountryName}統一：勝利--------`);
        public static readonly lose = (playerCountryName: MyUtil.Maybe<string>) => Log.append(`--------${playerCountryName}滅亡：敗北--------`);
    }
    public static readonly GameLog = class GameLog {
        private static readonly append = (gameParam: GameParam, appendLogLine: string) => gameParam.gameLog += `${appendLogLine}\n`;
        public static readonly start = (gameParam: GameParam, playerCountryName: string,) => GameLog.append(gameParam, `${playerCountryName}でプレイ開始`);
        public static readonly get = (gameParam: GameParam, targetCountryName: string, targetCellName: string, playerCellNum: number) => GameLog.append(gameParam, `第${gameParam.playTurn}ターン：${targetCountryName}の${targetCellName}を攻略して最大領土数を${playerCellNum}に更新`);
        public static readonly perish = (gameParam: GameParam, countryName: string, fromCountryName: string) => GameLog.append(gameParam, `第${gameParam.playTurn}ターン：${countryName}が${fromCountryName}により滅亡`);
        public static readonly win = (gameParam: GameParam) => GameLog.append(gameParam, `第${gameParam.playTurn}ターン：統一勝利`);
        public static readonly lose = (gameParam: GameParam) => GameLog.append(gameParam, `第${gameParam.playTurn}ターン：敗北`);

    }
    public static readonly Map = class Map {
        private static cellCountryNameLabelMap: ReadonlyMap<Cell, HTMLDivElement>;
        private static cellDefenceLabelMap: ReadonlyMap<Cell, HTMLDivElement>;
        private static cellSleepLabelMap: ReadonlyMap<Cell, HTMLDivElement>;
        private static cellButtonMap: ReadonlyMap<Cell, HTMLButtonElement>;
        private static cellRoadSet: ReadonlySet<HTMLDivElement>
        private static readonly enableButton = (filter: (elem: [Cell, HTMLButtonElement]) => boolean) => Array.from(Map.cellButtonMap).filter(filter).forEach(([, button]) => { button.disabled = false; button.classList.replace(UIOperation.processingCellButtonClassName, UIOperation.idlingCellButtonClassName); });
        public static readonly attachGameCellButtonAction = (cellPressedAction: (arg: Cell) => void) => Map.cellButtonMap.forEach((cellButton, cell) => cellButton.onclick = () => cellPressedAction(cell));
        public static readonly disableAllButton = () => Map.cellButtonMap.forEach(button => { button.disabled = true; button.classList.replace(UIOperation.idlingCellButtonClassName, UIOperation.processingCellButtonClassName); });
        public static readonly enableAllButton = () => Map.enableButton(() => true);
        public static readonly enableTargetButton = (targetCells: Cell[]) => Map.enableButton(([cell,]) => targetCells.includes(cell));
        public static readonly initCell = () => Map.cellCountryNameLabelMap.forEach((countryNameLabel, cell) => {
            MyUtil.maybeApply(ConstData.cellCountryMap.get(cell), country => {
                countryNameLabel.textContent = country.text;
                countryNameLabel.classList.add(country.text);
                MyUtil.maybeApply(Map.cellButtonMap.get(cell), cellButton => cellButton.className = [UIOperation.cellButtonClassName, UIOperation.idlingCellButtonClassName, country.text].join(' '));
            });
            MyUtil.maybeApply(Map.cellDefenceLabelMap.get(cell), defenceLabel => defenceLabel.textContent = '');
            MyUtil.maybeApply(Map.cellSleepLabelMap.get(cell), sleepLabel => sleepLabel.textContent = '');
        });
        public static readonly changeCellCountryLabel = (targetCell: Cell, prevCountry: Country, setCountry: Country) => {
            MyUtil.maybeApply(Map.cellCountryNameLabelMap.get(targetCell), targetNameLabel => { targetNameLabel.textContent = setCountry.text; targetNameLabel.classList?.replace(prevCountry.text, setCountry.text); });
            Map.cellButtonMap.get(targetCell)?.classList?.replace(prevCountry.text, setCountry.text);
        }
        public static readonly refreshCellStateText = (gameParam: GameParam, isInTurn: boolean) => {
            gameParam.cellCountryMap.forEach((country, cell) => {
                const maybeSeepTurnNum = gameParam.countryInfoMap.get(country)?.sleepTurnNum;
                const isDefence = gameParam.countryInfoMap.get(country)?.attackTarget == null;
                MyUtil.maybeApply(Map.cellDefenceLabelMap.get(cell), defenceLabel => defenceLabel.textContent = isInTurn && (maybeSeepTurnNum == 0) && isDefence ? '(防)' : '');
                if (!isInTurn) {
                    MyUtil.maybeApply(Map.cellSleepLabelMap.get(cell), sleepLabel => MyUtil.maybeApply(maybeSeepTurnNum, seepTurnNum => sleepLabel.textContent = seepTurnNum > 0 ? `休み${seepTurnNum}` : ''));
                }
            });
        }
        static {
            const createButtonHtml = (cell: Cell, cellPos: CellPosition, countryNameLabel: MyUtil.Maybe<HTMLDivElement>, defenceLabel: MyUtil.Maybe<HTMLDivElement>, sleepLabel: MyUtil.Maybe<HTMLDivElement>) => {
                const [left, top, width, height] = [(cellPos.left - CellPosition.xMin) * CellPosition.gameElemWidthScale, (cellPos.top - CellPosition.yMin) * CellPosition.gameElemHeightScale, cellPos.width * CellPosition.gameElemWidthScale, cellPos.height * CellPosition.gameElemHeightScale];
                return MyUtil.CreateElem.button({ styles: `position:absolute;left:${left}%;top:${top}%;width:${width}%;height:${height}%;`, children: [MyUtil.CreateElem.panel({ textContent: cell.text, classes: [`cellPlace`] }), countryNameLabel, defenceLabel, sleepLabel].filter(elem => elem != null) });
            }
            const createRoadHtmls = (cellInfo: CellInfo): HTMLDivElement[] => {
                const aspectRatio = MyUtil.maybeApply(UIOperation.getElementById('mapPanel'), mapPanel => MyUtil.fractionTextToNumber(getComputedStyle(mapPanel).aspectRatio)) ?? 1;
                return cellInfo.roadConnection.values.map(roadConnectionTo => ConstData.cellInfoMap.get(roadConnectionTo)).filter(cellInfo => cellInfo != null).map(toRoadCellInfo => {
                    const left = (cellInfo.position.left + cellInfo.position.width / 2 - CellPosition.xMin) * CellPosition.gameElemWidthScale;
                    const top = (cellInfo.position.top + cellInfo.position.height / 2 - CellPosition.yMin) * CellPosition.gameElemHeightScale;
                    const rotate = Math.atan2(((toRoadCellInfo.position.top + toRoadCellInfo.position.height / 2) - (cellInfo.position.top + cellInfo.position.height / 2)) * CellPosition.gameElemHeightScale / aspectRatio, ((toRoadCellInfo.position.left + toRoadCellInfo.position.width / 2) - (cellInfo.position.left + cellInfo.position.width / 2)) * CellPosition.gameElemWidthScale);
                    const length = Math.sqrt(Math.pow(((cellInfo.position.left + cellInfo.position.width / 2) - (toRoadCellInfo.position.left + toRoadCellInfo.position.width / 2)) * CellPosition.gameElemWidthScale, 2) + Math.pow((((cellInfo.position.top + cellInfo.position.height / 2) - (toRoadCellInfo.position.top + toRoadCellInfo.position.height / 2))) * CellPosition.gameElemHeightScale / aspectRatio, 2));
                    return MyUtil.CreateElem.panel({ classes: ['road'], styles: `position:absolute;left:${left}%;top:${top}%;width:${length}%;transform:rotate(${rotate}rad);transform-origin:left;` });
                });
            }
            Map.cellCountryNameLabelMap = MyUtil.ToReadonlyMap(Array.from(ConstData.cellInfoMap).map(([cell]) => [cell, MyUtil.CreateElem.panel({ id: `${cell.text}CountryNameLabel`, classes: ['countryNameLabel'] })]));
            Map.cellDefenceLabelMap = MyUtil.ToReadonlyMap(Array.from(ConstData.cellInfoMap).map(([cell]) => [cell, MyUtil.CreateElem.panel({ id: `${cell.text}DefenceLabel` })]));
            Map.cellSleepLabelMap = MyUtil.ToReadonlyMap(Array.from(ConstData.cellInfoMap).map(([cell]) => [cell, MyUtil.CreateElem.panel({ id: `${cell.text}SleepLabel` })]));
            Map.cellButtonMap = MyUtil.ToReadonlyMap(Array.from(ConstData.cellInfoMap).map(([cell, cellInfo]) => [cell, createButtonHtml(cell, cellInfo.position, Map.cellCountryNameLabelMap.get(cell), Map.cellDefenceLabelMap.get(cell), Map.cellSleepLabelMap.get(cell))]));
            Map.cellRoadSet = MyUtil.ToReadonlySet(Array.from(ConstData.cellInfoMap).map(([, value]) => createRoadHtmls(value)).flat());
            MyUtil.maybeApply(UIOperation.maybeMapRoadPanel, mapRoadPanel => mapRoadPanel.replaceChildren(...Map.cellRoadSet));
            MyUtil.maybeApply(UIOperation.maybeMapCellPanel, mapCellPanel => mapCellPanel.replaceChildren(...Map.cellButtonMap.values()));
        };
    }
    public static readonly GameComment = class GameComment {
        private static readonly gameCommentSendBackPanelId = 'gameCommentSendBackPanel';
        private static readonly gameCommentSendPanelId = 'gameCommentSendPanel';
        private static readonly gameCommentSendTitleId = 'gameCommentSendTitle';
        private static readonly gameCommentSendLogId = 'gameCommentSendLog';
        private static readonly gameCommentButtonClassName = 'gameCommentButton';
        public static readonly show = (gameLogText: string, sendButtonAction: (gameLog: string) => void) => UIOperation.maybeGameExPanel?.appendChild(MyUtil.CreateElem.panel({
            id: GameComment.gameCommentSendBackPanelId, children: [
                MyUtil.CreateElem.panel({
                    id: GameComment.gameCommentSendPanelId, children: [
                        MyUtil.CreateElem.panel({ id: GameComment.gameCommentSendTitleId, textContent: 'ゲームログ' }),
                        MyUtil.CreateElem.panel({ innerText: gameLogText, id: GameComment.gameCommentSendLogId }),
                        MyUtil.CreateElem.panel({
                            classes: ['flex-row w-100'], children: [
                                MyUtil.CreateElem.button({ textContent: 'ゲームログとコメントを投稿', classes: [GameComment.gameCommentButtonClassName], onclick: () => sendButtonAction(gameLogText) }),
                                MyUtil.CreateElem.panel({ classes: ['m-2'] }),
                                MyUtil.CreateElem.button({ textContent: '投稿しないで閉じる', classes: [GameComment.gameCommentButtonClassName], onclick: () => UIOperation.maybeGameExPanel?.replaceChildren() })
                            ]
                        })
                    ],
                })]
        }));
    }
}
function game():void {
    const gameParam = new GameParam();
    attachEvent();
    initGameData();
    UIOperation.loadComplete();
    function attachEvent():void {
        UIOperation.attachInitButtonAction(initGameData);
        UIOperation.Map.attachGameCellButtonAction(cellPressed);
        async function cellPressed(pressedCell: Readonly<Cell>): Promise<void> {
            UIOperation.Map.disableAllButton();
            if (gameParam.playTurn == 0) {
                start(pressedCell);
                nextTurn();
            } else {
                thinkTurnCommand(pressedCell);
                await executeTurnCommand();
                if (MyUtil.maybeApply(gameParam.maybePlayCountry, getCountryCellNum) == Cells.list.length) {
                    UIOperation.Log.win(gameParam.maybePlayCountry?.text);
                    UIOperation.Message.win(gameParam.maybePlayCountry?.text);
                    UIOperation.GameLog.win(gameParam);
                    UIOperation.GameComment.show(gameParam.gameLog, sendButtonAction);
                    return;
                } else if (MyUtil.maybeApply(gameParam.maybePlayCountry, getCountryCellNum) == 0) {
                    UIOperation.Log.lose(gameParam.maybePlayCountry?.text);
                    UIOperation.Message.lose(gameParam.maybePlayCountry?.text);
                    UIOperation.GameLog.lose(gameParam);
                    UIOperation.GameComment.show(gameParam.gameLog, sendButtonAction);
                    return;
                } else {
                    nextTurn();
                }
            }
            MyUtil.maybeApply(gameParam.maybePlayCountry, playCountry => UIOperation.Map.enableTargetButton(getAdjacentCells(playCountry)));
            function start(pushCell: Readonly<Cell>): void {
                const pushCountry = gameParam.cellCountryMap.get(pushCell);
                if (pushCountry != null) {
                    gameParam.maybePlayCountry = pushCountry;
                    UIOperation.Log.start(gameParam.maybePlayCountry.text);
                    UIOperation.GameLog.start(gameParam, pushCountry.text);
                }
            }
            function thinkTurnCommand(pushCell: Readonly<Cell>): void {
                UIOperation.Log.thinkPhase();
                gameParam.countryInfoMap.forEach((_, thinkCountry) => instructionTurnCommand(thinkCountry, (gameParam.maybePlayCountry != thinkCountry) ? thinkNPC(thinkCountry) : pushCell));
                function thinkNPC(thinkCountry: Country):Cell {
                    return MyUtil.pickAny(getAdjacentCells(thinkCountry)).value;
                }
                function instructionTurnCommand(srcCountry: Country, selectedTarget: Cell): void {
                    const maybeTarget = gameParam.cellCountryMap.get(selectedTarget) != srcCountry ? selectedTarget : null;
                    const countryInfo = gameParam.countryInfoMap.get(srcCountry);
                    if (countryInfo != null) {
                        if (countryInfo.sleepTurnNum > 0) {
                            UIOperation.Log.sleepCountry(srcCountry.text, countryInfo.sleepTurnNum);
                        } else {
                            UIOperation.Log.attackCountry(srcCountry.text, maybeTarget);
                            gameParam.countryInfoMap.set(srcCountry, new CountryInfo(maybeTarget, countryInfo.sleepTurnNum));
                        }
                    }
                }
            }
            async function executeTurnCommand(): Promise<void> {
                const reduceInitialValue: [Country, CountryInfo][] = [];
                UIOperation.Map.refreshCellStateText(gameParam, true);
                await MyUtil.wait(200);
                UIOperation.Log.executePhase();
                gameParam.countryInfoMap = new Map(Array.from(gameParam.countryInfoMap).reduce((foldCountryInfoMap, [srcCountry, countryInfo]) => {
                    const maybeTargetCell = countryInfo.attackTarget;
                    const maybeTargetCountry = MyUtil.maybeApply(maybeTargetCell, targetCell => gameParam.cellCountryMap.get(targetCell));
                    if (countryInfo.sleepTurnNum > 0) {
                        return foldCountryInfoMap.concat([[srcCountry, new CountryInfo(null, countryInfo.sleepTurnNum - 1)]]);
                    } else if (maybeTargetCountry != null && maybeTargetCell != null) {
                        if (getCountryCellNum(srcCountry) == 0) {
                            UIOperation.Log.failAttack(srcCountry.text);
                        } else {
                            const maybeTargetCountryInfo = gameParam.countryInfoMap.get(maybeTargetCountry);
                            const targetIsDefence = maybeTargetCountryInfo?.sleepTurnNum == 0 && maybeTargetCountryInfo.attackTarget == null;
                            const attackRandomValue = Math.floor(Math.random() * 100);
                            const maybeAttackJudge = getAttackJudge(attackRandomValue, targetIsDefence);
                            UIOperation.Log.attack(srcCountry.text, maybeTargetCountry.text, maybeTargetCell.text, targetIsDefence, maybeAttackJudge?.text, attackRandomValue);
                            if (maybeAttackJudge == AttackJudges.crushing || maybeAttackJudge == AttackJudges.win) {
                                UIOperation.Map.changeCellCountryLabel(maybeTargetCell, maybeTargetCountry, srcCountry);
                                UIOperation.Log.get(srcCountry.text, maybeTargetCell.text);
                                if (srcCountry == gameParam.maybePlayCountry) {
                                    const playerCellNum = getCountryCellNum(gameParam.maybePlayCountry);
                                    if (gameParam.playerMaxCellNum < playerCellNum) {
                                        gameParam.playerMaxCellNum = playerCellNum;
                                        UIOperation.GameLog.get(gameParam, maybeTargetCountry.text, maybeTargetCell.text, playerCellNum);
                                    }
                                }
                                gameParam.cellCountryMap.set(maybeTargetCell, srcCountry);
                                if (getCountryCellNum(maybeTargetCountry) == 0) {
                                    UIOperation.Log.perish(maybeTargetCountry.text, srcCountry.text);
                                    UIOperation.GameLog.perish(gameParam, maybeTargetCountry.text, srcCountry.text);
                                }
                            }
                            return foldCountryInfoMap.concat([[srcCountry, new CountryInfo(null, (maybeAttackJudge == AttackJudges.win || maybeAttackJudge == AttackJudges.defeat) ? 1 : (maybeAttackJudge == AttackJudges.rout) ? 3 : 0)]]);
                        }
                    }
                    return foldCountryInfoMap.concat([[srcCountry, new CountryInfo(null, 0)]]);
                }, reduceInitialValue).filter(([country]) => getCountryCellNum(country) != 0));
                UIOperation.Map.refreshCellStateText(gameParam, false);
                function getAttackJudge(battleRandomValue: number, targetIsDefence: boolean): MyUtil.Maybe<AttackJudge> {
                    const attackJudges = targetIsDefence ? ConstData.blockBattleJudges : ConstData.normalBattleJudges;
                    const maybeAttackJudge = attackJudges.find(attackJudge => attackJudge.value > battleRandomValue);
                    return maybeAttackJudge?.key;
                }
            }
            function nextTurn():void {
                gameParam.playTurn++;
                UIOperation.Log.turn(gameParam.playTurn);
                UIOperation.Message.turn(gameParam.maybePlayCountry?.text, gameParam.playTurn, MyUtil.maybeApply(gameParam.maybePlayCountry, getCountryCellNum));
            }
            function getCountryCellNum(targetCountry: Readonly<Country>): number {
                return Array.from(gameParam.cellCountryMap.values()).filter(country => country == targetCountry).length;
            }
            function getAdjacentCells(serachCountry: Country):Cell[] {
                return MyUtil.unique(Array.from(gameParam.cellCountryMap).filter(([, country]) => country == serachCountry).map(([cell]) => ConstData.cellInfoMap.get(cell)?.roadConnection.values.concat(cell) ?? []).flat());
            }
            function sendButtonAction(gameLog:string): void {
                MyUtil.maybeApply(top, window => window.location.href = `/siteContents/gameComment.php?caption=${GameInfo.name} ver.${GameInfo.version}&comment=${encodeURI(gameLog)}`);
            }
        }
    }
    function initGameData(): void {
        gameParam.init();
        UIOperation.Log.init();
        UIOperation.Message.init();
        UIOperation.Map.initCell();
        UIOperation.Map.enableAllButton();
    }
}
game();