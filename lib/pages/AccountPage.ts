import { expect, type Locator, Page } from '@playwright/test';
import { users } from "@datafactory/users";
import { LoginPage } from './LoginPage';


export class AccountPage extends LoginPage{

    readonly page: Page;

    // Locators for user profile card
    readonly fullName: Locator;
    readonly email: Locator;
    readonly navigationMenuItem: Locator

    // Locators for My Profile personal info
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly contactInput: Locator;

    //Locators for Addresses
    readonly addYourFirstAddressButton: Locator;
    readonly addYourFirstAddressFormField: Locator;
    readonly saveAddressButton: Locator;
    readonly addressName: Locator;
    readonly addressDetails: Locator;
    readonly deleteAddressButton: Locator;
    readonly confirmDeleteButton: Locator;


    constructor(page: Page) {
        super(page);
        this.page = page;
        this.fullName = page.getByTestId('user-profile-name');
        this.email = page.getByTestId('user-profile-email-value');
        this.navigationMenuItem = page.getByTestId('menu-item-label');
        this.firstNameInput = page.getByRole('textbox', { name: 'Your First Name' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Your Last Name' });
        this.emailInput = page.getByTestId('my-profile-email-input');
        this.contactInput = page.getByRole('textbox', { name: 'Your 10-digit phone number' });
        this.addYourFirstAddressButton = page.getByRole('button', { name: 'Add Your First Address' });
        this.addYourFirstAddressFormField = page.getByRole('textbox');  
        this.saveAddressButton = page.getByRole('button', { name: 'Save Address' });
        this.addressName = page.getByTestId('address-name');
        this.addressDetails = page.getByTestId('address-details');
        this.deleteAddressButton = page.getByTestId('delete-address-button');
        this.confirmDeleteButton = page.getByRole('button', { name: 'delete Delete' });
        

    }

    async verifyUserFullName(){    
        await expect(this.fullName).toHaveText(users.credentials.userFullName);
    }

    async verifyUserEmail(){    
        await expect(this.email).toHaveText(users.credentials.validEmail);
    }

    async verifyPersonalInfo(){
        await expect(this.firstNameInput).toHaveValue(users.credentials.userFirstName);
        await expect(this.lastNameInput).toHaveValue(users.credentials.userLastName);
        await expect(this.emailInput).toHaveValue(users.credentials.validEmail);
        await expect(this.contactInput).toHaveValue(users.credentials.userContact);
    }
    
    async clickAccountNavigation(navOption: string){      
        await this.navigationMenuItem.getByText(navOption).click();
    }

    async verifyAddYourFirstAddressButton(){    
        await expect(this.addYourFirstAddressButton).toBeVisible();
        await expect(this.addYourFirstAddressButton).toBeEnabled();
    }

    async verifyAddNewAddressForm() {    
        const addressForm = [
            { label: 'First Name', placeholder: 'Enter your first name' },
            { label: 'Email', placeholder: 'Enter your email address' },
            { label: 'Street Address', placeholder: 'Enter your street address' },
            { label: 'City', placeholder: 'Enter your city' },
            { label: 'State', placeholder: 'Enter your state' },
            { label: 'Country', placeholder: 'Enter your country' },
            { label: 'Zip Code', placeholder: 'Enter your zip code' },
        ];

        await this.addYourFirstAddressButton.click();

        for (const field of addressForm) {
            await expect(this.page.getByText(field.label)).toBeVisible()

            const input = this.page.getByPlaceholder(field.placeholder);
            await expect(input).toBeVisible();
            await expect(input).toBeEnabled();
        }     
    }

    async fillAddNewAddressForm(addressData: { firstName: string; email: string; street: string; city: string; state: string; country: string; zipCode: string }) {  
        const field = [
            { label: 'First Name', input: addressData.firstName },
            { label: 'Email', input: addressData.email },
            { label: 'Street Address', input: addressData.street },
            { label: 'City', input: addressData.city },
            { label: 'State', input: addressData.state },
            { label: 'Country', input: addressData.country },       
            { label: 'Zip Code', input: addressData.zipCode },
        ]
        
        for (const { label, input } of field) {
            await this.page.getByRole('textbox', { name: label }).fill(input);
        }
    }

    async clickSaveAddressButton(){  
        await this.saveAddressButton.isVisible();
        await this.saveAddressButton.isEnabled();  
        await this.saveAddressButton.click();
        await this.page.waitForLoadState('networkidle'); 
    }

    async verifyAddressRecord(addressData: { firstName: string; email: string; street: string; city: string; state: string; country: string; zipCode: string }) {    
        await expect(this.addressName).toHaveText(addressData.firstName);
        
        const fullAddress = addressData.street + ', ' + addressData.city + ', ' + addressData.state + ',' + addressData.country + ' - ' + addressData.zipCode;
        await expect(this.addressDetails).toHaveText(fullAddress);
    }

    async deleteAddressRecord(){
        await this.deleteAddressButton.click();
        await this.confirmDeleteButton.click();
    }

    async verifyDeletedAllAddresses(addressData: { firstName: string; email: string; street: string; city: string; state: string; country: string; zipCode: string }){
       await this.addressName.isHidden();
       await this.addressDetails.isHidden();
    }
}