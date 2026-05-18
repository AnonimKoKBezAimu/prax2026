import { LightningElement } from 'lwc';
import oneill_shopping_bag from '@salesforce/resourceUrl/oneill_shopping_bag';
import oneill_magnifying_glass from '@salesforce/resourceUrl/oneill_magnifying_glass';
import oneill_menu_bars from '@salesforce/resourceUrl/oneill_menu_bars';

export default class OneillNavigationIcons extends LightningElement {
    oneill_shopping_bag = oneill_shopping_bag;
    oneill_magnifying_glass = oneill_magnifying_glass;
    oneill_menu_bars = oneill_menu_bars;
}