export const addressFields = {
  US: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "First Name" },
      { key: "lastName", required: true, en: "Last Name", local: "Last Name" },
      { key: "address1", required: true, en: "Address Line 1", local: "Address Line 1" },
      { key: "address2", required: false, en: "Address Line 2 (Optional)", local: "Address Line 2 (Optional)" },
      { key: "city", required: true, en: "City", local: "City" },
      { key: "state", required: true, en: "State/Province", local: "State/Province" },
      { key: "postalCode", required: true, en: "Postal Code", local: "Postal Code" },
      { key: "phone", required: false, en: "Phone Number", local: "Phone Number" }
    ]
  },
  MX: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "Nombre" },
      { key: "lastName", required: true, en: "Last Name", local: "Apellido" },
      { key: "address1", required: true, en: "Street and Number", local: "Calle y Número" },
      { key: "address2", required: false, en: "Internal Number", local: "Número Interior" },
      { key: "neighborhood", required: true, en: "Neighborhood", local: "Colonia" },
      { key: "city", required: true, en: "City", local: "Ciudad" },
      { key: "state", required: true, en: "State", local: "Estado" },
      { key: "postalCode", required: true, en: "Postal Code", local: "Código Postal" }
    ]
  },
  CA: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "First Name" },
      { key: "lastName", required: true, en: "Last Name", local: "Last Name" },
      { key: "address1", required: true, en: "Address Line 1", local: "Address Line 1" },
      { key: "address2", required: false, en: "Address Line 2", local: "Address Line 2" },
      { key: "city", required: true, en: "City", local: "City" },
      { key: "province", required: true, en: "Province", local: "Province" },
      { key: "postalCode", required: true, en: "Postal Code", local: "Postal Code" }
    ]
  },
  BR: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "Nome" },
      { key: "lastName", required: true, en: "Last Name", local: "Sobrenome" },
      { key: "address1", required: true, en: "Street", local: "Rua" },
      { key: "number", required: true, en: "Number", local: "Número" },
      { key: "complement", required: false, en: "Complement", local: "Complemento" },
      { key: "neighborhood", required: true, en: "Neighborhood", local: "Bairro" },
      { key: "city", required: true, en: "City", local: "Cidade" },
      { key: "state", required: true, en: "State", local: "Estado" },
      { key: "postalCode", required: true, en: "Postal Code", local: "CEP" }
    ]
  },
  GB: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "First Name" },
      { key: "lastName", required: true, en: "Last Name", local: "Last Name" },
      { key: "address1", required: true, en: "Address Line 1", local: "Address Line 1" },
      { key: "address2", required: false, en: "Address Line 2", local: "Address Line 2" },
      { key: "city", required: true, en: "City", local: "City" },
      { key: "county", required: false, en: "County", local: "County" },
      { key: "postalCode", required: true, en: "Postcode", local: "Postcode" }
    ]
  },
  FR: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "Prénom" },
      { key: "lastName", required: true, en: "Last Name", local: "Nom" },
      { key: "address1", required: true, en: "Street and Number", local: "Rue et Numéro" },
      { key: "address2", required: false, en: "Additional Information", local: "Complément d'adresse" },
      { key: "postalCode", required: true, en: "Postal Code", local: "Code Postal" },
      { key: "city", required: true, en: "City", local: "Ville" }
    ]
  },
  IT: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "Nome" },
      { key: "lastName", required: true, en: "Last Name", local: "Cognome" },
      { key: "address1", required: true, en: "Street and Number", local: "Via e Numero" },
      { key: "address2", required: false, en: "Additional Information", local: "Informazioni Aggiuntive" },
      { key: "postalCode", required: true, en: "Postal Code", local: "CAP" },
      { key: "city", required: true, en: "City", local: "Città" },
      { key: "province", required: true, en: "Province", local: "Provincia" }
    ]
  },
  DE: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "Vorname" },
      { key: "lastName", required: true, en: "Last Name", local: "Nachname" },
      { key: "address1", required: true, en: "Street and Number", local: "Straße und Hausnummer" },
      { key: "address2", required: false, en: "Additional Information", local: "Zusatzinformationen" },
      { key: "postalCode", required: true, en: "Postal Code", local: "PLZ" },
      { key: "city", required: true, en: "City", local: "Stadt" }
    ]
  },
  ES: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "Nombre" },
      { key: "lastName", required: true, en: "Last Name", local: "Apellidos" },
      { key: "address1", required: true, en: "Street and Number", local: "Calle y Número" },
      { key: "address2", required: false, en: "Additional Information", local: "Información Adicional" },
      { key: "postalCode", required: true, en: "Postal Code", local: "Código Postal" },
      { key: "city", required: true, en: "City", local: "Ciudad" },
      { key: "province", required: true, en: "Province", local: "Provincia" }
    ]
  },
  NL: {
    fields: [
      { key: "firstName", required: true, en: "First Name", local: "Voornaam" },
      { key: "lastName", required: true, en: "Last Name", local: "Achternaam" },
      { key: "address1", required: true, en: "Street and Number", local: "Straat en Huisnummer" },
      { key: "address2", required: false, en: "Additional Information", local: "Toevoeging" },
      { key: "postalCode", required: true, en: "Postal Code", local: "Postcode" },
      { key: "city", required: true, en: "City", local: "Plaats" }
    ]
  }
};
