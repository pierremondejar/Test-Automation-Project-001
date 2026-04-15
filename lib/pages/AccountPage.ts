import { expect, type Locator, Page } from '@playwright/test';
import { users } from "@datafactory/users";
import { LoginPage } from './LoginPage';
import { TIMEOUT } from 'node:dns';
import { time } from 'node:console';
import { addressData } from '@datafactory/addresses';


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
    readonly editAddressButton: Locator;  
    readonly confirmDeleteButton: Locator;
    readonly updateAddressButton: Locator;
    readonly logoutConfirmation: Locator;
    readonly addNewAddressButton: Locator;
    // readonly addressCard: Locator;
    // readonly addressCardName: Locator;
    // readonly addressCardFullAddress: Locator;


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
        this.deleteAddressButton = page.getByRole('button', { name: 'delete' });
        this.confirmDeleteButton = page.getByTestId('delete-address-delete-button')
        this.editAddressButton = page.getByRole('button', { name: 'edit' });    
        this.updateAddressButton = page.getByRole('button', { name: 'Update Address' });
        this.logoutConfirmation = page.getByRole('status'); 
        this.addNewAddressButton = page.getByRole('button', { name: 'Add New Address' }); 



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

    async addNewAddressRecord(addressData: { firstName: string; email: string; street: string; city: string; state: string; country: string; zipCode: string }, id: any){
        await this.page.reload();
        await this.clickAccountNavigation("Addresses");
        await this.addNewAddressButton.click();
        await this.verifyAddNewAddressForm();
        await this.fillAddNewAddressForm(addressData, id);
        await this.clickSaveAddressButton();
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

        for (const field of addressForm) {
            await expect(this.page.getByText(field.label)).toBeVisible()
            
            const input = this.page.getByPlaceholder(field.placeholder);
            await expect(input).toBeVisible();
            await expect(input).toBeEnabled();
        }     
    }

    async fillAddNewAddressForm(addressData: { firstName: string; email: string; street: string; city: string; state: string; country: string; zipCode: string }, id: number) {  
        const field = [
            { label: 'First Name', input: addressData.firstName + id },
            { label: 'Email', input: addressData.email + id },
            { label: 'Street Address', input: addressData.street + id},
            { label: 'City', input: addressData.city + id},
            { label: 'State', input: addressData.state + id},
            { label: 'Country', input: addressData.country},       
            { label: 'Zip Code', input: addressData.zipCode},
        ]
        
        for (const { label, input } of field) {
            await this.page.getByRole('textbox', { name: label }).fill(input);
        }
    }

    async clickSaveAddressButton(){  
        await this.saveAddressButton.isVisible();
        await this.saveAddressButton.isEnabled();  
        await this.saveAddressButton.click();
    }

    async verifyAddressRecord(addressData: { firstName: string; email: string; street: string; city: string; state: string; country: string; zipCode: string }, id: any) {        
        this.page.waitForLoadState('networkidle');
        const addressNameID = addressData.firstName + id;
        const fullAddress = addressData.street+ id + ', ' + addressData.city+ id + ', ' + addressData.state+ id + ',' + addressData.country + ' - ' + addressData.zipCode;

        const addressCard = this.page.locator('.border .rounded-lg').filter({hasText: addressNameID})
        const addressCardName =  addressCard.getByTestId('address-name');
        const addressCardFullAddress =  addressCard.locator('span').filter({hasText: addressData.country});
        
        //const test = this.page.locator('.border .rounded-lg').filter({hasText: 'John 1776188673696'}).getByTestId('address-name')//locator('span').filter({hasText: 'USA'});
        await expect(this.addNewAddressButton).toBeVisible({timeout: 30000});
        await expect(addressCardName).toBeVisible({timeout: 30000});
        await expect(addressCardName).toHaveText(addressNameID);
        await expect(addressCardFullAddress).toBeVisible({timeout: 30000});
        await expect(addressCardFullAddress).toHaveText(fullAddress);
  
    }

    async deleteAddressRecord(updatedAddressData: any, id: any){
        this.page.waitForLoadState('networkidle');
        const deleteAddressButton = this.page.locator('.border .rounded-lg').filter({hasText: updatedAddressData.firstName+id}).getByTestId('delete-address-button')
        await expect(this.addNewAddressButton).toBeVisible({timeout: 30000});
        await expect(deleteAddressButton).toBeVisible({timeout: 30000});
        await deleteAddressButton.click({timeout: 30000});
        await expect(this.confirmDeleteButton).toBeVisible({timeout: 30000});
        await this.confirmDeleteButton.click({timeout: 30000})
        await expect(this.confirmDeleteButton).toBeHidden({timeout: 30000});
    }

    async verifyDeletedAllAddresses(updatedAddressData: any, id: any){
        const addressName = this.page.locator('.border .rounded-lg').filter({hasText: updatedAddressData.firstName+id}).getByTestId('address-name')
        await addressName.isHidden();
    }

    async clickEditAddressButton(firstName: string, id: any){
        const editAddressButton = this.page.locator('.border .rounded-lg').filter({hasText: firstName+id}).getByTestId('edit-address-button')
        await expect(editAddressButton).toBeVisible();
        await editAddressButton.click();
    }

    async clickUpdateAddressButton(){
        await this.updateAddressButton.isVisible();
        await this.updateAddressButton.isEnabled();
        await this.updateAddressButton.click();
    }

    async editAddressRecord(addressData: any, updatedAddressData: any, id: any){
        await this.clickEditAddressButton(addressData.firstName, id);
        await this.fillAddNewAddressForm(updatedAddressData, id);
        await this.clickUpdateAddressButton();
    }

    async logOutAccount(){
        await this.loginConfirmation.isVisible();
        await expect(this.loginConfirmation).toHaveText('Logged out successfully');
    }

    async ensureNoAddresses(){
        let addressButtonsCount = await this.getAddressButtonsCount();
        while(addressButtonsCount == false){
           // await this.deleteAddressRecord();
            await this.page.reload();
            await this.clickAccountNavigation("Addresses");  
            addressButtonsCount = await this.getAddressButtonsCount();
        }
        this.page.reload();
        await this.clickAccountNavigation("Addresses"); 
    }          

   async getAddressButtonsCount(){
        return await this.addYourFirstAddressButton.waitFor({ state: 'attached', timeout: 3000 })
            .then(() => true)
            .catch(() => false)

    }
}

