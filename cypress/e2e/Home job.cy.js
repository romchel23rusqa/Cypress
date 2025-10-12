describe('Авторизация сайта', function () {

    it('позитивный кейс авторизации', function () {
         cy.visit('https://login.qa.studio');
         cy.get('#mail').type("german@dolnikov.ru");
         cy.get('#pass').type("qa_one_love1");
         cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // Проверка цвета кнопки забыли пароль
         cy.get('#loginButton').click();
         cy.wait(5000)


         cy.get('#messageHeader').contains('Авторизация прошла успешно');
         cy.get('#messageHeader').should('be.visible');
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');
     })
 }) 

  describe('логика восстановления пароля', function () {

    it('Зайти на сайт', function () {
         cy.visit('https://login.qa.studio');
         cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // Проверка цвета кнопки забыли пароль
         cy.get('#forgotEmailButton').click();
         cy.get('#mailForgot').type("german@dolnikov.ru");
         cy.get('#restoreEmailButton').click();

         cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail');
         cy.get('#messageHeader').should('be.visible');
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');
     })
 }) 
describe('негативный кейс авторизации Неверный пароль', function () {

    it('Зайти на сайт', function () {
         cy.visit('https://login.qa.studio');
         cy.get('#mail').type("german@dolnikov.ru");
         cy.get('#pass').type("1qa_one_love1");
         cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // Проверка цвета кнопки забыли пароль
         cy.get('#loginButton').click();
         cy.get('#messageHeader').contains('Такого логина или пароля нет');
         cy.get('#messageHeader').should('be.visible');
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');
     })
 }) 

describe('негативный кейс авторизации Неверный логин', function () {

    it('Зайти на сайт', function () {
         cy.visit('https://login.qa.studio');
         cy.get('#mail').type("erman@dolnikov.ru");
         cy.get('#pass').type("qa_one_love1");
         cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // Проверка цвета кнопки забыли пароль
         cy.get('#loginButton').click();
         cy.get('#messageHeader').contains('Такого логина или пароля нет');
         cy.get('#messageHeader').should('be.visible');
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');
     })
 }) 


 describe('негативный кейс валидации', function () {

    it('Зайти на сайт', function () {
         cy.visit('https://login.qa.studio');
         cy.get('#mail').type("germandolnikov.ru");
         cy.get('#pass').type("qa_one_love1");
         cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // Проверка цвета кнопки забыли пароль
         cy.get('#loginButton').click();
         cy.get('#messageHeader').contains('Нужно исправить проблему валидации');
         cy.get('#messageHeader').should('be.visible');
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');
     })
 }) 

 describe('проверку на приведение к строчным буквам в логине Баг разраба', function () {

    it('Зайти на сайт', function () {
         cy.visit('https://login.qa.studio');
         cy.get('#mail').type("GerMan@dolnikov.ru");
         cy.get('#pass').type("qa_one_love1");
         cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // Проверка цвета кнопки забыли пароль
         cy.get('#loginButton').click();
         cy.get('#messageHeader').contains('Авторизация прошла успешно');
         cy.get('#messageHeader').should('be.visible');
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');
     })
 }) 

