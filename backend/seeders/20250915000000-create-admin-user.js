'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface, Sequelize) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    await queryInterface.bulkInsert('Admins', [
      {
        nom: 'Admin',
        prenom: 'System',
        nomLocation: 'DIabb Car Rental',
        adresse: '123 Main Street, Casablanca',
        telephone: '+212 6 12 34 56 78',
        email: 'admin@diabcar.com',
        password: hashedPassword,
        ville: 'Casablanca',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Admins', {
      email: 'admin@diabcar.com'
    }, {});
  }
};