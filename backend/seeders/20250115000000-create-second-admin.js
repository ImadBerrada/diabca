'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface, Sequelize) {
    const hashedPassword = await bcrypt.hash('admin456', 10);
    
    await queryInterface.bulkInsert('Admins', [
      {
        nom: 'Manager',
        prenom: 'Operations',
        nomLocation: 'DIabb Car Rental - Branch 2',
        adresse: '456 Avenue Mohammed V, Rabat',
        telephone: '+212 6 87 65 43 21',
        email: 'manager@diabcar.com',
        password: hashedPassword,
        ville: 'Rabat',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Admins', {
      email: 'manager@diabcar.com'
    }, {});
  }
};