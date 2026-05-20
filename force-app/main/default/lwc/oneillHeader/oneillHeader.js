import { LightningElement , api} from 'lwc';
import oneill_logo from '@salesforce/resourceUrl/oneill_logo'
import isMenuOpen from "./oneillNavigation.js";

export default class OniellHeader extends LightningElement {
    @api
    welcomeMessage = "hello welcome to my website";

    oneill_logo = oneill_logo;
}