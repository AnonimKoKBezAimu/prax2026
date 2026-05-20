import { LightningElement, track } from 'lwc';

export default class OneillNavigation extends LightningElement {
    @track isMenuOpen = false;

    
    toggleMenu() {
        console.log("toggle menu is called from toggle menu func")
        this.isMenuOpen = !this.isMenuOpen;
    }
}