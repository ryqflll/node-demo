const biodata = require('./data');

function tampilProfile() {
  return `Nama: ${biodata.nama}, Umur: ${biodata.umur}`;
}

module.exports = tampilProfile;